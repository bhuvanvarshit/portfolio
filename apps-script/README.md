# Contact-number request service (Google Apps Script)

This small script runs in **your own Google account** and does the emailing for the portfolio's
"Request contact number" pop-up. It is free and needs no server.

## What happens

There are two modes, chosen by `AUTO_SEND_NUMBER` at the top of the script.

**Automatic (`AUTO_SEND_NUMBER: true`) - what `Code.local.gs` uses**
1. A recruiter enters their email in the pop-up and clicks **Send request**.
2. **The recruiter** immediately gets a professional "Thank you for contacting me" email with your number
   (Call and WhatsApp buttons, your signature).
3. **You** get a short "Contact number sent to …" email. Nothing for you to do.

**Approval (`AUTO_SEND_NUMBER: false`) - the default in `Code.gs`**
1. A recruiter enters their email and clicks **Send request**.
2. **You** get an email with a **Review request** button. **The recruiter** gets a "request received"
   email without the number.
3. You open the review page and click **Approve**. Your number is then emailed to that recruiter.
   **Decline** sends nothing.

In automatic mode anyone who enters a working email address receives your number. If you would rather
screen requests first, set `AUTO_SEND_NUMBER: false`, then deploy a new version (see "Changing things later").

Your number is stored only in the script (a private file in your Google account). It is not in the
website, the built files or GitHub.

Built-in protection: one request per email address per day, a cap of 30 requests a day, requests that
expire after 14 days, one approval per request, and the review link only shows buttons (opening it,
for example by an email scanner, sends nothing).

## One-time setup (about 5 minutes)

1. Go to <https://script.google.com> signed in as **bhuvanvarshit2001@gmail.com**, then **New project**.
2. Delete the sample code and paste in everything from **`Code.local.gs`** (your copy, with your number
   already filled in). It is ignored by git, so it never reaches GitHub. Do not paste `Code.gs` for your own
   use: its `PHONE` is a placeholder and the script refuses to send until a real number is set.
3. Check the name, role and links at the top. To change your number later, edit the `PHONE` line.
4. Click **Save**, choose the function **`authorizeOnce`** in the toolbar and click **Run**.
   Google asks for permission to send email as you. If you see "Google hasn't verified this app",
   that is normal for your own script: click **Advanced**, then **Go to … (unsafe)**, then **Allow**.
5. Click **Deploy → New deployment**. Next to "Select type" click the gear and choose **Web app**.
   - **Execute as:** Me
   - **Who has access:** Anyone
   Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
6. In the portfolio, open `src/config.js` and paste that URL:
   ```js
   requestEndpoint: 'https://script.google.com/macros/s/XXXXXXXX/exec',
   ```
7. Rebuild and redeploy the website.

## Test it

Open the live site, click the phone button, and request the number using a **different** email address
that you can read (not the one you own as the owner, so you can see both sides). You should get:

- the "Contact number request" email in your inbox, and
- the "request received" email in the test inbox.

Click **Review request → Approve**. The test inbox then receives an email with your number.

## Changing things later

- **Edit the script** (your number, the wording of the emails, the limits): after saving, choose
  **Deploy → Manage deployments → ✎ Edit → Version: New version → Deploy**. The URL stays the same.
- **Stop the service:** Deploy → Manage deployments → Archive. The pop-up then falls back to opening a
  Gmail draft addressed to you.
- If the script ever fails, the pop-up also falls back to the Gmail draft automatically.
- Gmail limits a free account to about 100 emails a day through scripts; each request uses 2, plus 1 more
  for each approval.
