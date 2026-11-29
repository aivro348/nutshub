#!/bin/bash
set -e

URL_BASE="https://srv1329-files.hstgr.io/rest/86dac3824bbe56f7/api/tus/public_html"
AUTH="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoxLCJsb2NhbGUiOiJlbl9VUyIsInZpZXdNb2RlIjoibGlzdCIsInNpbmdsZUNsaWNrIjpmYWxzZSwicmVkaXJlY3RBZnRlckNvcHlNb3ZlIjpmYWxzZSwicGVybSI6eyJhZG1pbiI6ZmFsc2UsImV4ZWN1dGUiOmZhbHNlLCJjcmVhdGUiOnRydWUsInJlbmFtZSI6dHJ1ZSwibW9kaWZ5Ijp0cnVlLCJkZWxldGUiOnRydWUsInNoYXJlIjpmYWxzZSwiZG93bmxvYWQiOnRydWV9LCJjb21tYW5kcyI6W10sImxvY2tQYXNzd29yZCI6dHJ1ZSwiaGlkZURvdGZpbGVzIjpmYWxzZSwiZGF0ZUZvcm1hdCI6ZmFsc2UsInVzZXJuYW1lIjoidTExMDQxNTY1MyIsImFjZUVkaXRvclRoZW1lIjoiIn0sImlzcyI6IkZpbGUgQnJvd3NlciIsImV4cCI6MTc4ODk5MzI0NiwiaWF0IjoxNzg4OTcxNjQ2fQ.R2a-YnR-PNrzScQmV0LKlQUVR8DEqTIcmrpEg5iYPmw"
REST_AUTH="87feb1f4c0858fab260c8f640dce62f5dd189ca7883a2f0cbdcefd78ee574e82-86dac3824bbe56f7"
FILE="/Users/hrishi/Desktop/nutshub/nutshub_release.zip"
FILE_SIZE=$(stat -f%z "$FILE")

echo "=== Step 1: TUS POST (create upload) ==="
HTTP_CODE=$(curl --http1.1 -s -o /dev/null -w "%{http_code}" \
  -X POST "${URL_BASE}/nutshub_release.zip?override=true" \
  -H "X-Auth: ${AUTH}" \
  -H "X-Auth-Rest: ${REST_AUTH}" \
  -H "Tus-Resumable: 1.0.0" \
  -H "Upload-Length: ${FILE_SIZE}" \
  -H "Upload-Offset: 0")

echo "POST response: $HTTP_CODE"
if [ "$HTTP_CODE" != "201" ]; then
  echo "ERROR: POST failed with $HTTP_CODE"
  exit 1
fi

echo "=== Step 2: TUS PATCH (upload ${FILE_SIZE} bytes) ==="
curl --http1.1 -v \
  -X PATCH "${URL_BASE}/nutshub_release.zip?override=true" \
  -H "X-Auth: ${AUTH}" \
  -H "X-Auth-Rest: ${REST_AUTH}" \
  -H "Tus-Resumable: 1.0.0" \
  -H "Content-Type: application/offset+octet-stream" \
  -H "Upload-Offset: 0" \
  --data-binary "@${FILE}" 2>&1

echo ""
echo "=== Upload complete ==="
