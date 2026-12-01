// Founding-list backend: appends each signup to a Google Sheet and returns the spot number.
// Setup: backend/README.md

const SHEET_NAME = "Signups";
const FOUNDING_SPOTS = 30;
const COLUMNS = [
  "timestamp", "name", "email", "website", "building", "details", "lang",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "referrer", "landing"
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LEN = { details: 2000, referrer: 500, landing: 500 };

function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: "bad_json" }); }

  // honeypot filled = bot; pretend it worked
  if (data.company) return json({ ok: true });

  const email = String(data.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || !String(data.name || "").trim()) return json({ ok: false, error: "invalid" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);

    const rows = sheet.getLastRow() - 1;
    const emailCol = COLUMNS.indexOf("email") + 1;
    const emails = rows > 0 ? sheet.getRange(2, emailCol, rows, 1).getValues().map(r => String(r[0])) : [];
    const existing = emails.indexOf(email);

    let spot;
    if (existing >= 0) {
      spot = existing + 1; // same person signing up twice keeps their spot
    } else {
      const row = COLUMNS.map(c => {
        if (c === "timestamp") return new Date();
        if (c === "email") return email;
        // leading "=" would turn user input into a formula
        return String(data[c] || "").trim().slice(0, MAX_LEN[c] || 300).replace(/^[=+\-@]/, "'$&");
      });
      sheet.appendRow(row);
      spot = emails.length + 1;
    }
    return json(spot <= FOUNDING_SPOTS ? { ok: true, spot } : { ok: true, full: true });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
