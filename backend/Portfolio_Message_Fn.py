import json
import re
import uuid
import boto3
from datetime import datetime
from boto3.dynamodb.conditions import Attr
from decimal import Decimal

dynamodb = boto3.resource('dynamodb')
contact_table = dynamodb.Table('Portfolio_Message')
jrf_table = dynamodb.Table('JRF_Experience')
content_table = dynamodb.Table('Portfolio_Content')     # editable site content
drop_table = dynamodb.Table('Portfolio_Drop')           # private Drop: personal transfers between devices
s3 = boto3.client('s3', region_name='ap-south-1')

SNS_TOPIC_ARN = "arn:aws:sns:ap-south-1:433448338709:PortfolioMessageNotification"
MEDIA_BUCKET = "get-and-grow-startup-webapp-bucket"
MEDIA_PREFIX = "portfolio/"
MEDIA_BASE_URL = f"https://{MEDIA_BUCKET}.s3.ap-south-1.amazonaws.com/"
MAX_UPLOAD_BYTES = 50 * 1024 * 1024
DROP_PREFIX = "private/drop/"          # never public: only reachable through signed links
DROP_MAX_BYTES = 2 * 1024 * 1024 * 1024
ALLOWED_TYPES = ('image/', 'video/', 'application/pdf')
SECTION_RE = re.compile(r'^[a-z0-9-]{1,40}$')   # e.g. profile, research, projects, awsjourney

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
        if not section or not SECTION_RE.match(section):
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

    # ── Private Drop (passkey only; files under private/drop/, links expire) ──
    if action.startswith('drop_'):
        if not passkey_ok(event):
            return respond(403, {'error': 'Invalid passkey'})

        def signed(key, name, download):
            params = {'Bucket': MEDIA_BUCKET, 'Key': key}
            if download:
                safe = re.sub(r'[^\w.\- ]', '_', name or 'file')
                params['ResponseContentDisposition'] = f'attachment; filename="{safe}"'
            return s3.generate_presigned_url('get_object', Params=params, ExpiresIn=3600)

        def clean_item(it):
            it = {k: (int(v) if isinstance(v, Decimal) else v) for k, v in it.items()}
            files = []
            for f in it.get('files', []):
                f = {k: (int(v) if isinstance(v, Decimal) else v) for k, v in f.items()}
                f['viewUrl'] = signed(f['key'], f.get('name'), False)
                f['downloadUrl'] = signed(f['key'], f.get('name'), True)
                files.append(f)
            it['files'] = files
            return it

        if action == 'drop_list':
            items, kwargs = [], {}
            while True:
                page = drop_table.scan(**kwargs)
                items += page.get('Items', [])
                if 'LastEvaluatedKey' not in page:
                    break
                kwargs['ExclusiveStartKey'] = page['LastEvaluatedKey']
            items.sort(key=lambda x: (bool(x.get('pinned')), x.get('createdAt', '')), reverse=True)
            return respond(200, {'items': [clean_item(i) for i in items]})

        if action == 'drop_upload_url':
            name = re.sub(r'[^\w.\- ()]', '-', event.get('filename', 'file'))[-120:] or 'file'
            ctype = event.get('contentType') or 'application/octet-stream'
            key = f"{DROP_PREFIX}{datetime.now():%Y%m}/{uuid.uuid4().hex[:12]}-{name}"
            post = s3.generate_presigned_post(
                Bucket=MEDIA_BUCKET, Key=key, Fields={'Content-Type': ctype},
                Conditions=[{'Content-Type': ctype}, ['content-length-range', 0, DROP_MAX_BYTES]], ExpiresIn=3600)
            return respond(200, {'upload': post, 'key': key})

        if action == 'drop_add':
            files = [{'key': f['key'], 'name': f.get('name', ''), 'size': int(f.get('size', 0)), 'type': f.get('type', ''),
                      'path': f.get('path', '')} for f in event.get('files', []) if str(f.get('key', '')).startswith(DROP_PREFIX)]
            item = {'id': uuid.uuid4().hex, 'kind': event.get('kind', 'text'), 'title': event.get('title', '')[:300],
                    'text': event.get('text', '')[:300000], 'url': event.get('url', '')[:2000], 'files': files,
                    'device': event.get('device', '')[:80], 'pinned': False,
                    'createdAt': datetime.utcnow().isoformat() + 'Z', 'updatedAt': datetime.utcnow().isoformat() + 'Z'}
            drop_table.put_item(Item=item)
            return respond(200, {'item': clean_item(item)})

        if action == 'drop_update':
            item_id = event.get('id')
            if not item_id:
                return respond(400, {'error': 'id required'})
            sets, vals = ['updatedAt = :u'], {':u': datetime.utcnow().isoformat() + 'Z'}
            for f in ['title', 'text', 'url', 'pinned']:
                if f in event:
                    sets.append(f'{f} = :{f}'); vals[f':{f}'] = event[f]
            res = drop_table.update_item(Key={'id': item_id}, UpdateExpression='SET ' + ', '.join(sets),
                                         ExpressionAttributeValues=vals, ReturnValues='ALL_NEW')
            return respond(200, {'item': clean_item(res['Attributes'])})

        if action == 'drop_delete':
            ids = event.get('ids') or ([event['id']] if event.get('id') else [])
            for item_id in ids:
                it = drop_table.get_item(Key={'id': item_id}).get('Item')
                if not it:
                    continue
                keys = [{'Key': f['key']} for f in it.get('files', []) if f.get('key', '').startswith(DROP_PREFIX)]
                for i in range(0, len(keys), 1000):
                    s3.delete_objects(Bucket=MEDIA_BUCKET, Delete={'Objects': keys[i:i + 1000], 'Quiet': True})
                drop_table.delete_item(Key={'id': item_id})
            return respond(200, {'success': True, 'deleted': len(ids)})

    return respond(400, {'error': 'Unknown action'})
