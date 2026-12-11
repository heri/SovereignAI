# Signup backend (Google Sheets)

Free and needs no server or domain. Each signup becomes a row in a Google Sheet: name, email, website, choice, project details, language, UTM fields, referrer and landing page.

1. Create a Google Sheet (e.g. "StLaurentAI — founding list").
2. **Extensions → Apps Script**, replace the code with `apps-script.gs`, save.
3. **Deploy → New deployment → Web app**: execute as *Me*, access *Anyone*. Authorize.
4. Copy the web app URL (`https://script.google.com/macros/s/…/exec`) into `CONFIG.endpoint` in `index.html`.

Nobody is turned away. The first 30 unique emails get `{ok, spot}` and the status `founding`. Everyone after that is still saved, with the status `waitlist`, and gets `{ok, full: true, waitlist: N}` (their place on the waiting list). The page shows "Spot #X of 30" or "You're #N on the waiting list, we'll contact you". Signing up twice with the same email returns the same place.

The `status` column is added as the sheet's last column; an existing sheet gets the header on the next signup (older rows stay blank there: the first 30 rows are the founding list).

The `interests` column comes after it: `speech_to_text` when someone ticks “Want speech-to-text?” on the form. Someone already on the list who signs up again with the box ticked keeps their spot and gets the interest added to their row.

When you change the script, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## UTM links

Tag every link you share, e.g.:

    https://<site>/?utm_source=reddit&utm_medium=post&utm_campaign=founding30
    https://<site>/?utm_source=linkedin&utm_medium=dm&utm_campaign=healthtech&lang=fr

The page keeps the last UTM-tagged visit in the browser, so a visitor who comes back later without tags is still credited.
