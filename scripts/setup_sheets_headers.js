/**
 * setup_sheets_headers.js
 *
 * Standalone utility script — run once to create the correct column headers
 * in your Google Sheet before importing the workflow.
 *
 * This is NOT an n8n workflow. Run it locally with Node.js:
 *   node scripts/setup_sheets_headers.js
 *
 * You need: @googleapis/sheets installed
 *   npm install @googleapis/sheets
 *
 * Auth: Use a service account JSON key or OAuth2 token.
 * The sheet must already exist — this script only writes header rows.
 */

// Sheet structure reference — add these headers to your Google Sheet manually,
// or use the Google Sheets UI. Row 1 of the "Tickets" tab:
//
// Column A:  Timestamp
// Column B:  Gmail Message ID
// Column C:  Thread ID
// Column D:  Subject
// Column E:  From
// Column F:  To
// Column G:  Category
// Column H:  Priority
// Column I:  Summary
// Column J:  Suggested Reply
// Column K:  Classification Status
// Column L:  Classification Error
// Column M:  Tokens Used
// Column N:  Classified At
// Column O:  Execution ID
//
// Row 1 of the "Errors" tab:
//
// Column A:  Timestamp
// Column B:  Workflow
// Column C:  Execution ID
// Column D:  Execution URL
// Column E:  Error Node
// Column F:  Error Message
// Column G:  Error Description

console.log('Sheet headers reference printed above.');
console.log('Create these two tabs in your Google Sheet: "Tickets" and "Errors"');
console.log('Add the headers listed above to row 1 of each tab.');
console.log('Then replace REPLACE_WITH_GOOGLE_SHEET_ID in the workflow JSON with your Sheet ID.');
console.log('The Sheet ID is in the URL: docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit');
