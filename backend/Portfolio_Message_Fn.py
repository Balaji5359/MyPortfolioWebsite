import json
import boto3
from datetime import datetime

dynamodb = boto3.resource('dynamodb')
contact_table = dynamodb.Table('Portfolio_Message')
jrf_table = dynamodb.Table('JRF_Experience')

SNS_TOPIC_ARN = "arn:aws:sns:ap-south-1:433448338709:PortfolioMessageNotification"

CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
}

def respond(status, body):
    return {
        'statusCode': status,
        'headers': CORS_HEADERS,
        'body': json.dumps(body)
    }

def lambda_handler(event, context):
    # Handle CORS preflight
    if event.get('httpMethod') == 'OPTIONS':
        return respond(200, 'ok')

    action = event.get('action', 'contact')

    # ── EXISTING: Contact form ──────────────────────────────────────────────
    if action == 'contact':
        name    = event['name']
        email   = event['email']
        message = event['message']

        contact_table.put_item(Item={
            'name':    name,
            'email':   email,
            'message': message,
            'date':    datetime.now().strftime("%d-%m-%Y"),
            'time':    datetime.now().strftime("%H:%M:%S")
        })

        sns = boto3.client('sns')
        sns.publish(
            TopicArn=SNS_TOPIC_ARN,
            Subject=f"📩 New Portfolio Message from {name}",
            Message=(
                f"You have received a new message from your portfolio contact form:\n\n"
                f"Name: {name}\nEmail: {email}\nMessage:\n{message}"
            )
        )
        return respond(200, 'Hello from Balaji! Your message has been received!')

    # ── NEW: Verify passkey ─────────────────────────────────────────────────
    if action == 'verify_passkey':
        entered = event.get('passkey', '')
        config  = jrf_table.get_item(Key={'monthId': '__config__'}).get('Item', {})
        if config.get('passkey') == entered:
            return respond(200, {'valid': True})
        return respond(200, {'valid': False})

    # ── NEW: Add JRF month card ─────────────────────────────────────────────
    if action == 'jrf_add':
        passkey = event.get('passkey', '')
        config  = jrf_table.get_item(Key={'monthId': '__config__'}).get('Item', {})
        if config.get('passkey') != passkey:
            return respond(403, {'error': 'Invalid passkey'})

        month_id = event.get('monthId')          # e.g. "2026-09"
        if not month_id:
            return respond(400, {'error': 'monthId required'})

        item = {
            'monthId':     month_id,
            'type':        'month_card',
            'title':       event.get('title', ''),
            'period':      event.get('period', ''),
            'summary':     event.get('summary', ''),
            'tasks':       event.get('tasks', []),       # list of {task, subtasks:[]}
            'highlights':  event.get('highlights', []),  # list of strings
            'resources':   event.get('resources', []),   # list of {label, url, type}
            'images':      event.get('images', []),      # list of {url, caption}
            'createdAt':   datetime.now().strftime("%d-%m-%Y %H:%M:%S"),
            'updatedAt':   datetime.now().strftime("%d-%m-%Y %H:%M:%S"),
        }
        jrf_table.put_item(Item=item)
        return respond(200, {'success': True, 'monthId': month_id})

    # ── NEW: Update JRF month card ──────────────────────────────────────────
    if action == 'jrf_update':
        passkey = event.get('passkey', '')
        config  = jrf_table.get_item(Key={'monthId': '__config__'}).get('Item', {})
        if config.get('passkey') != passkey:
            return respond(403, {'error': 'Invalid passkey'})

        month_id = event.get('monthId')
        if not month_id:
            return respond(400, {'error': 'monthId required'})

        update_expr = []
        expr_values = {}
        allowed = ['title','period','summary','tasks','highlights','resources','images']
        for field in allowed:
            if field in event:
                update_expr.append(f"{field} = :{field}")
                expr_values[f":{field}"] = event[field]

        update_expr.append("updatedAt = :updatedAt")
        expr_values[":updatedAt"] = datetime.now().strftime("%d-%m-%Y %H:%M:%S")

        jrf_table.update_item(
            Key={'monthId': month_id},
            UpdateExpression="SET " + ", ".join(update_expr),
            ExpressionAttributeValues=expr_values
        )
        return respond(200, {'success': True, 'monthId': month_id})

    # ── NEW: Get all JRF cards (public) ─────────────────────────────────────
    if action == 'jrf_get_all':
        result = jrf_table.scan(
            FilterExpression=boto3.dynamodb.conditions.Attr('type').eq('month_card')
        )
        items = sorted(result.get('Items', []), key=lambda x: x.get('monthId', ''))
        return respond(200, {'cards': items})

    # ── NEW: Delete JRF month card ──────────────────────────────────────────
    if action == 'jrf_delete':
        passkey = event.get('passkey', '')
        config  = jrf_table.get_item(Key={'monthId': '__config__'}).get('Item', {})
        if config.get('passkey') != passkey:
            return respond(403, {'error': 'Invalid passkey'})

        month_id = event.get('monthId')
        if not month_id:
            return respond(400, {'error': 'monthId required'})

        jrf_table.delete_item(Key={'monthId': month_id})
        return respond(200, {'success': True})

    return respond(400, {'error': 'Unknown action'})
