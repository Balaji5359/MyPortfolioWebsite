#!/usr/bin/env bash
# Change the admin passkey (stored in the JRF_Experience table). Use 8+ characters.
set -euo pipefail
read -r -s -p "New admin passkey (8+ characters): " P; echo
[ ${#P} -ge 8 ] || { echo "Too short."; exit 1; }
aws dynamodb update-item --region ap-south-1 --table-name JRF_Experience \
  --key '{"monthId":{"S":"__config__"}}' \
  --update-expression "SET passkey = :p" --expression-attribute-values "{\":p\":{\"S\":\"$P\"}}"
echo "Passkey updated."
