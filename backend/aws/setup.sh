#!/usr/bin/env bash
# One-time AWS setup for the portfolio. Run on your own machine with AWS CLI v2 signed in.
#   bash backend/aws/setup.sh
# Safe to re-run: every step checks what already exists.
set -euo pipefail

REGION="${REGION:-ap-south-1}"
BUCKET="${BUCKET:-get-and-grow-startup-webapp-bucket}"
FUNCTION="${FUNCTION:-Portfolio_Message_Fn}"
TABLE="Portfolio_Content"
DROP_TABLE="Portfolio_Drop"
ORIGINS='["https://balaji.skillrouteai.com","http://localhost:8080","http://localhost:5173"]'
HERE="$(cd "$(dirname "$0")" && pwd)"
export AWS_DEFAULT_REGION="$REGION"

say(){ printf '\n\033[1;32m▶ %s\033[0m\n' "$*"; }
ask(){ read -r -p "$1 [y/N] " a; [[ "$a" =~ ^[Yy]$ ]]; }

say "Checking AWS login"
aws sts get-caller-identity --query '{Account:Account,User:Arn}' --output table

say "Checking Lambda function '$FUNCTION'"
if ! aws lambda get-function-configuration --function-name "$FUNCTION" >/dev/null 2>&1; then
  echo "Function '$FUNCTION' not found. Lambda functions in $REGION:"
  aws lambda list-functions --query 'Functions[].FunctionName' --output text | tr '\t' '\n'
  echo "Re-run with: FUNCTION=<name> bash backend/aws/setup.sh"; exit 1
fi
HANDLER=$(aws lambda get-function-configuration --function-name "$FUNCTION" --query Handler --output text)
ROLE_ARN=$(aws lambda get-function-configuration --function-name "$FUNCTION" --query Role --output text)
ROLE_NAME="${ROLE_ARN##*/}"
echo "Handler: $HANDLER   Role: $ROLE_NAME"

say "1/5  DynamoDB table '$TABLE'"
if aws dynamodb describe-table --table-name "$TABLE" >/dev/null 2>&1; then echo "Already exists."
else
  aws dynamodb create-table --table-name "$TABLE" \
    --attribute-definitions AttributeName=section,AttributeType=S \
    --key-schema AttributeName=section,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST >/dev/null
  aws dynamodb wait table-exists --table-name "$TABLE"; echo "Created."
fi

say "1b/5 DynamoDB table '$DROP_TABLE' (private Drop)"
if aws dynamodb describe-table --table-name "$DROP_TABLE" >/dev/null 2>&1; then echo "Already exists."
else
  aws dynamodb create-table --table-name "$DROP_TABLE" \
    --attribute-definitions AttributeName=id,AttributeType=S \
    --key-schema AttributeName=id,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST >/dev/null
  aws dynamodb wait table-exists --table-name "$DROP_TABLE"; echo "Created."
fi

say "2/5  Permissions for the Lambda role (content table + uploads to $BUCKET/portfolio/)"
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
aws iam put-role-policy --role-name "$ROLE_NAME" --policy-name PortfolioContentAndMedia --policy-document "{
  \"Version\": \"2012-10-17\",
  \"Statement\": [
    {\"Effect\": \"Allow\", \"Action\": [\"dynamodb:GetItem\",\"dynamodb:PutItem\",\"dynamodb:DeleteItem\",\"dynamodb:Scan\"],
     \"Resource\": \"arn:aws:dynamodb:$REGION:$ACCOUNT:table/$TABLE\"},
    {\"Effect\": \"Allow\", \"Action\": [\"dynamodb:GetItem\",\"dynamodb:PutItem\",\"dynamodb:UpdateItem\",\"dynamodb:DeleteItem\",\"dynamodb:Scan\"],
     \"Resource\": \"arn:aws:dynamodb:$REGION:$ACCOUNT:table/$DROP_TABLE\"},
    {\"Effect\": \"Allow\", \"Action\": [\"s3:PutObject\"], \"Resource\": \"arn:aws:s3:::$BUCKET/portfolio/*\"},
    {\"Effect\": \"Allow\", \"Action\": [\"s3:PutObject\",\"s3:GetObject\",\"s3:DeleteObject\"], \"Resource\": \"arn:aws:s3:::$BUCKET/private/drop/*\"}
  ]}"
echo "Done."

say "3/5  Public read for $BUCKET/portfolio/* only (the rest of the bucket stays private)"
echo "Current Block Public Access settings for this bucket:"
aws s3api get-public-access-block --bucket "$BUCKET" --query PublicAccessBlockConfiguration --output table 2>/dev/null || echo "(none set)"
if ask "Allow public READ of the portfolio/ folder only? (needed for the website to show images)"; then
  aws s3api put-public-access-block --bucket "$BUCKET" --public-access-block-configuration \
    BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=false,RestrictPublicBuckets=false
  CUR=$(aws s3api get-bucket-policy --bucket "$BUCKET" --query Policy --output text 2>/dev/null || echo '')
  NEW=$(CUR="$CUR" BUCKET="$BUCKET" python3 - <<'PY'
import json, os
cur = os.environ.get('CUR') or ''
pol = json.loads(cur) if cur.strip() else {"Version": "2012-10-17", "Statement": []}
pol["Statement"] = [s for s in pol["Statement"] if s.get("Sid") != "PortfolioPublicRead"]
pol["Statement"].append({"Sid": "PortfolioPublicRead", "Effect": "Allow", "Principal": "*",
  "Action": "s3:GetObject", "Resource": f"arn:aws:s3:::{os.environ['BUCKET']}/portfolio/*"})
print(json.dumps(pol))
PY
)
  aws s3api put-bucket-policy --bucket "$BUCKET" --policy "$NEW" && echo "Bucket policy updated (your existing statements were kept)."
else echo "Skipped. Images will not load on the site until this is allowed."; fi

say "4/5  CORS so the admin panel can upload from your website"
CUR=$(aws s3api get-bucket-cors --bucket "$BUCKET" 2>/dev/null || echo '')
NEW=$(CUR="$CUR" ORIGINS="$ORIGINS" python3 - <<'PY'
import json, os
cur = os.environ.get('CUR') or ''
cfg = json.loads(cur) if cur.strip() else {"CORSRules": []}
cfg["CORSRules"] = [r for r in cfg["CORSRules"] if r.get("ID") != "portfolio-uploads"]
cfg["CORSRules"].append({"ID": "portfolio-uploads", "AllowedOrigins": json.loads(os.environ["ORIGINS"]),
  "AllowedMethods": ["GET", "HEAD", "POST", "PUT"], "AllowedHeaders": ["*"], "MaxAgeSeconds": 3000})
print(json.dumps(cfg))
PY
)
aws s3api put-bucket-cors --bucket "$BUCKET" --cors-configuration "$NEW" && echo "CORS updated (existing rules kept)."

say "5/5  Deploying the updated Lambda code"
MODULE="${HANDLER%%.*}"
TMP=$(mktemp -d); cp "$HERE/../Portfolio_Message_Fn.py" "$TMP/$MODULE.py"
(cd "$TMP" && zip -q function.zip "$MODULE.py")
aws lambda update-function-code --function-name "$FUNCTION" --zip-file "fileb://$TMP/function.zip" --query LastModified --output text
rm -rf "$TMP"

say "All done. Next: upload the media with  bash backend/aws/upload-media.sh <folder-with-portfolio>"
