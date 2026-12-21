#!/usr/bin/env bash
# Upload the optimized media folder to S3.
#   bash backend/aws/upload-media.sh ~/Downloads/portfolio-media
# The folder must contain the "portfolio" directory from portfolio-media.zip.
set -euo pipefail
BUCKET="${BUCKET:-get-and-grow-startup-webapp-bucket}"
SRC="${1:?Give the folder that contains portfolio/}"
[ -d "$SRC/portfolio" ] || { echo "No portfolio/ folder inside $SRC"; exit 1; }
aws s3 sync "$SRC/portfolio" "s3://$BUCKET/portfolio" --region ap-south-1 \
  --cache-control "public,max-age=31536000,immutable" --exclude ".*"
echo
echo "Uploaded. Test one file in your browser:"
echo "https://$BUCKET.s3.ap-south-1.amazonaws.com/portfolio/images/site/my-image.webp"
