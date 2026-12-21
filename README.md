# R Balaji — Research Portfolio

Live site: https://balaji.skillrouteai.com

Personal research portfolio of R Balaji, Junior Research Fellow on the BREATHE project at BITS Pilani, Hyderabad Campus.

## Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Backend:** one AWS Lambda (`backend/Portfolio_Message_Fn.py`) behind API Gateway
- **Data:** DynamoDB tables `Portfolio_Content` (site sections), `JRF_Experience` (monthly log + admin passkey), `Portfolio_Message` (contact form)
- **Media:** S3 bucket `get-and-grow-startup-webapp-bucket`, folder `portfolio/` (`images/`, `videos/`, `docs/`)

## How content works
- Built-in content lives in `src/data/defaults.ts`.
- In **Admin** mode (footer → Admin, enter passkey) every section has an **Edit** button. Saving stores that section in DynamoDB, which then overrides the built-in content.
- Photos and videos uploaded from the editor go straight to S3 (`portfolio/images/<section>/…`) using signed uploads from the Lambda.
- Media fields accept an S3 key (`images/site/my-image.webp`), a full URL, or a Google Drive share link.

## Run locally
```sh
npm install
npm run dev        # http://localhost:8080
npm run build
```

## AWS
- `backend/aws/setup.sh` — one-time setup (table, permissions, public read for `portfolio/*`, CORS, deploy Lambda)
- `backend/aws/upload-media.sh` — sync a media folder to S3
- `backend/aws/set-passkey.sh` — change the admin passkey
