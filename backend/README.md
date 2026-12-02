# Signup backend (Google Sheets)

Free and needs no server or domain. Each signup becomes a row in a Google Sheet: name, email, website, choice, project details, language, UTM fields, referrer and landing page.

1. Create a Google Sheet (e.g. "St Laurent AI — founding list").
2. **Extensions → Apps Script**, replace the code with `apps-script.gs`, save.
3. **Deploy → New deployment → Web app**: execute as *Me*, access *Anyone*. Authorize.
4. Copy the web app URL (`https://script.google.com/macros/s/…/exec`) into `CONFIG.endpoint` in `index.html`.

The response is `{ok, spot}` for the first 30 unique emails, `{ok, full: true}` after that. The page shows "Spot #X of 30" or the "founding spots are taken" message accordingly. Signing up twice with the same email returns the same spot.

When you change the script, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## UTM links

Tag every link you share, e.g.:

    https://<site>/?utm_source=reddit&utm_medium=post&utm_campaign=founding30
    https://<site>/?utm_source=linkedin&utm_medium=dm&utm_campaign=healthtech&lang=fr

The page keeps the last UTM-tagged visit in the browser, so a visitor who comes back later without tags is still credited.
