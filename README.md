# AI-Powered Support Ticket Router

Classifies incoming support emails and routes them by category/priority using AI, then logs outcomes to Google Sheets.

## What this project includes

- Main workflow: `workflows/AI-Powered Support Ticket Router.json`
- Error workflow: `workflows/error_handler_workflow.json`
- Test utility workflow: `workflows/dummy_email_generator.json`
- Prompt template: `prompts/classify_ticket.txt`
- Sheet header helper: `scripts/setup_sheets_headers.js`

## Architecture summary

1. Read incoming support emails from Gmail.
2. Filter newsletter-like messages using headers.
3. Classify ticket category and priority with AI.
4. Parse and validate AI output.
5. Log result to Google Sheets first.
6. Route to Gmail labels by category.
7. Send failures to dedicated error workflow.

## Prerequisites

- Docker Desktop (or Docker Engine)
- n8n (runs via Docker Compose)
- Gmail OAuth2 credentials in n8n
- Google Sheets OAuth2 credentials in n8n
- AI provider credentials in n8n (as used by your workflow nodes)

## Security before GitHub push

- Do not commit real `.env` values.
- Do not commit local `compose.yml` with real credentials.
- Use `.env.example` and `compose.yml.example` as templates.
- Keep credentials inside n8n credentials store, not in workflow JSON.

A real Sheet ID was detected in local `.env` during setup prep. Keep `.env` local only and rotate values if that file was ever shared.

## Local setup

1. Copy templates:
   - `copy .env.example .env`
   - `copy compose.yml.example compose.yml`
2. Edit `.env` and set:
   - `GOOGLE_SHEET_ID`
   - `N8N_BASIC_AUTH_PASSWORD`
   - `N8N_ENCRYPTION_KEY` (32+ chars)
3. Start n8n:
   - `docker compose -f compose.yml up -d`
4. Open n8n:
   - `http://localhost:5678`

## n8n workflow import order

1. Import `workflows/error_handler_workflow.json`
2. Import `workflows/AI-Powered Support Ticket Router.json`
3. (Optional) Import `workflows/dummy_email_generator.json` for test emails

After import:
- Reconnect credentials for Gmail, Google Sheets, and AI nodes.
- Verify env references resolve correctly.
- Set the main workflow to use the error workflow.

## Google Sheets setup

Create a Google Sheet with two tabs:
- `Tickets`
- `Errors`

Use the column list in `scripts/setup_sheets_headers.js` to create header rows.

## Quick test flow

1. Run `Dummy Email Sender — Test Utility` to generate sample support emails.
2. Execute `AI-Powered Support Ticket Router` manually first.
3. Confirm:
   - Classification fields are populated.
   - Rows are appended in `Tickets` tab.
   - Gmail labels are applied per category.
4. Trigger an intentional failure and confirm logs appear in `Errors` tab.

## Repository structure

- `workflows/` exported n8n workflows
- `prompts/` AI prompt templates
- `scripts/` local utility scripts
- `docs/` project documentation

## Recommended first Git commands

Run these from this project folder:

```bash
git init
git add .
git status
```

Verify that `.env` and `compose.yml` are not listed in staged files.

## Troubleshooting

- If labels are not applied, verify Gmail OAuth scope and label names in `.env`.
- If logging fails, verify `GOOGLE_SHEET_ID` and Google Sheets OAuth permission.
- If AI parsing fails, inspect the parse node output and fallback path.
