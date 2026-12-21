import json
import re
import uuid
import boto3
from datetime import datetime
from boto3.dynamodb.conditions import Attr

dynamodb = boto3.resource('dynamodb')
contact_table = dynamodb.Table('Portfolio_Message')
jrf_table = dynamodb.Table('JRF_Experience')
content_table = dynamodb.Table('Portfolio_Content')     # NEW: editable site content
s3 = boto3.client('s3', region_name='ap-south-1')

SNS_TOPIC_ARN = "arn:aws:sns:ap-south-1:433448338709:PortfolioMessageNotification"
MEDIA_BUCKET = "get-and-grow-startup-webapp-bucket"
MEDIA_PREFIX = "portfolio/"
MEDIA_BASE_URL = f"https://{MEDIA_BUCKET}.s3.ap-south-1.amazonaws.com/"
MAX_UPLOAD_BYTES = 50 * 1024 * 1024
ALLOWED_TYPES = ('image/', 'video/', 'application/pdf')
SECTIONS = {
    'profile', 'research', 'phd', 'publications', 'experience', 'projects',
    'skills', 'education', 'certifications', 'talks', 'events', 'hackathons',
    'activities', 'blog', 'contact',
}

CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
}


def respond(status, body):
    return {'statusCode': status, 'headers': CORS_HEADERS, 'body': json.dumps(body)}


def now():
    return datetime.now().strftime("%d-%m-%Y %H:%M:%S")


def passkey_ok(event):
    config = jrf_table.get_item(Key={'monthId': '__config__'}).get('Item', {})
    return bool(config.get('passkey')) and config.get('passkey') == event.get('passkey', '')


def lambda_handler(event, context):
    if event.get('httpMethod') == 'OPTIONS':
        return respond(200, 'ok')

    action = event.get('action', 'contact')

    # ── Contact form ────────────────────────────────────────────────────────
    if action == 'contact':
        name = event['name']
        email = event['email']
        message = event['message']
        contact_table.put_item(Item={
            'name': name, 'email': email, 'message': message,
            'date': datetime.now().strftime("%d-%m-%Y"),
            'time': datetime.now().strftime("%H:%M:%S"),
        })
        boto3.client('sns').publish(
            TopicArn=SNS_TOPIC_ARN,
            Subject=f"📩 New Portfolio Message from {name}",
            Message=(f"You have received a new message from your portfolio contact form:\n\n"
                     f"Name: {name}\nEmail: {email}\nMessage:\n{message}"),
        )
        return respond(200, 'Hello from Balaji! Your message has been received!')

    # ── Admin passkey ───────────────────────────────────────────────────────
    if action == 'verify_passkey':
        return respond(200, {'valid': passkey_ok(event)})

    # ── JRF Journey month cards ─────────────────────────────────────────────
    if action == 'jrf_add':
        if not passkey_ok(event):
            return respond(403, {'error': 'Invalid passkey'})
        month_id = event.get('monthId')
        if not month_id:
            return respond(400, {'error': 'monthId required'})
        jrf_table.put_item(Item={
            'monthId': month_id, 'type': 'month_card',
            'title': event.get('title', ''), 'period': event.get('period', ''),
            'summary': event.get('summary', ''), 'tasks': event.get('tasks', []),
            'highlights': event.get('highlights', []), 'resources': event.get('resources', []),
            'images': event.get('images', []), 'createdAt': now(), 'updatedAt': now(),
        })
        return respond(200, {'success': True, 'monthId': month_id})

    if action == 'jrf_update':
        if not passkey_ok(event):
            return respond(403, {'error': 'Invalid passkey'})
        month_id = event.get('monthId')
        if not month_id:
            return respond(400, {'error': 'monthId required'})
        update_expr, expr_values = [], {}
        for field in ['title', 'period', 'summary', 'tasks', 'highlights', 'resources', 'images']:
            if field in event:
                update_expr.append(f"{field} = :{field}")
                expr_values[f":{field}"] = event[field]
        update_expr.append("updatedAt = :updatedAt")
        expr_values[":updatedAt"] = now()
        jrf_table.update_item(Key={'monthId': month_id},
                              UpdateExpression="SET " + ", ".join(update_expr),
                              ExpressionAttributeValues=expr_values)
        return respond(200, {'success': True, 'monthId': month_id})

    if action == 'jrf_get_all':
        result = jrf_table.scan(FilterExpression=Attr('type').eq('month_card'))
        items = sorted(result.get('Items', []), key=lambda x: x.get('monthId', ''))
        return respond(200, {'cards': items})

    if action == 'jrf_delete':
        if not passkey_ok(event):
            return respond(403, {'error': 'Invalid passkey'})
        month_id = event.get('monthId')
        if not month_id:
            return respond(400, {'error': 'monthId required'})
        jrf_table.delete_item(Key={'monthId': month_id})
        return respond(200, {'success': True})

    # ── NEW: editable site content (one item per section, stored as JSON) ───
    if action == 'content_get_all':
        items = content_table.scan().get('Items', [])
        sections = {}
        for it in items:
            try:
                sections[it['section']] = json.loads(it.get('data', 'null'))
            except (ValueError, KeyError):
                continue
        return respond(200, {'sections': sections})

    if action == 'content_update':
        if not passkey_ok(event):
            return respond(403, {'error': 'Invalid passkey'})
        section = event.get('section')
        if section not in SECTIONS:
            return respond(400, {'error': 'Unknown section'})
        data = json.dumps(event.get('data'))
        if len(data.encode()) > 350_000:
            return respond(400, {'error': 'Section too large. Upload photos instead of pasting them.'})
        content_table.put_item(Item={'section': section, 'data': data, 'updatedAt': now()})
        return respond(200, {'success': True, 'section': section})

    if action == 'content_reset':
        if not passkey_ok(event):
            return respond(403, {'error': 'Invalid passkey'})
        content_table.delete_item(Key={'section': event.get('section', '')})
        return respond(200, {'success': True})

    # ── NEW: signed upload to S3 (photos, videos, PDFs) ─────────────────────
    if action == 'upload_url':
        if not passkey_ok(event):
            return respond(403, {'error': 'Invalid passkey'})
        content_type = event.get('contentType', '')
        if not content_type.startswith(ALLOWED_TYPES):
            return respond(400, {'error': 'Only images, videos and PDFs can be uploaded'})
        folder = re.sub(r'[^a-z0-9-]', '', event.get('folder', 'uploads').lower()) or 'uploads'
        kind = 'images' if content_type.startswith('image/') else 'videos' if content_type.startswith('video/') else 'docs'
        name = re.sub(r'[^a-zA-Z0-9._-]', '-', event.get('filename', 'file'))[-80:]
        key = f"{MEDIA_PREFIX}{kind}/{folder}/{datetime.now():%Y%m}-{uuid.uuid4().hex[:8]}-{name}"
        post = s3.generate_presigned_post(
            Bucket=MEDIA_BUCKET, Key=key,
            Fields={'Content-Type': content_type},
            Conditions=[{'Content-Type': content_type}, ['content-length-range', 1, MAX_UPLOAD_BYTES]],
            ExpiresIn=600,
        )
        return respond(200, {'upload': post, 'publicUrl': MEDIA_BASE_URL + key, 'key': key})

    return respond(400, {'error': 'Unknown action'})
