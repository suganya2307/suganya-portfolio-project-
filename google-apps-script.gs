/**
 * Google Apps Script Web App for Suganya M's Portfolio Contact Form.
 *
 * Setup Steps:
 * 1. Create a new Google Sheet.
 * 2. Add these exact column headers in Row 1 (A1:E1):
 *    Timestamp | Name | Email | Subject | Message
 * 3. Go to Extensions -> Apps Script, delete existing code, paste this file, and Save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorize when prompted, copy the Web App URL (ends with /exec),
 *    and paste it into GOOGLE_SCRIPT_URL in script.js.
 */

const SHEET_NAME = 'Sheet1'; // Rename if your tab name is different.

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    const params = (e && e.parameter) ? e.parameter : {};

    // Honeypot spam check
    if (params.website && params.website.trim() !== '') {
      return createJsonResponse({ result: 'success', message: 'Ignored spam.' });
    }

    const name = (params.Name || '').trim();
    const email = (params.Email || '').trim();
    const subject = (params.Subject || '').trim();
    const message = (params.Message || '').trim();

    if (!name || !email || !subject || !message) {
      return createJsonResponse({
        result: 'error',
        error: 'All fields are required.'
      });
    }

    // Create header row automatically if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Subject', 'Message']);
    }

    sheet.appendRow([new Date(), name, email, subject, message]);

    return createJsonResponse({
      result: 'success',
      row: sheet.getLastRow()
    });
  } catch (err) {
    return createJsonResponse({
      result: 'error',
      error: err.toString()
    });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return createJsonResponse({
    status: 'ok',
    service: 'Suganya M Portfolio Contact Form API'
  });
}

function createJsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
