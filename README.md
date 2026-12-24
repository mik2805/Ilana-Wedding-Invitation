# Wedding invitation

## Preview
Unzip, then double-click `index.html` on a computer.

## Edit
- Names, date, venue, WhatsApp: `config.js`
- Photos: put `1.jpg` to `4.jpg` in `assets/` (resize to about 1200px, under 300 KB each)
- Music: put `music.mp3` in `assets/` (only audio you have the right to use)
- Wording: `index.html`. Colours: top line of `style.css`

## RSVP (Google Forms)
1. Make a form with three **Short answer** questions: Name, Attendance, Guests.
2. Settings: do not collect email addresses, do not require sign-in. Publish it, anyone can respond.
3. Menu (⋮) > Get pre-filled link. Type NAME, ATTEND, 2, then Get link and copy it.
4. The link looks like `.../forms/d/e/LONG_ID/viewform?...&entry.111=NAME&entry.222=ATTEND&entry.333=2`
5. In `config.js`, set `formId` to LONG_ID and copy each `entry.` number into name, attend, guests.
6. Submit a test from your site and confirm it appears under Responses.

## Wishes
1. Make a **separate** form with Short answer "Name" and Paragraph "Message". Connect it the same way.
2. In its Responses tab, link a Google Sheet.
3. In the Sheet: File > Share > Publish to web > choose the responses tab > CSV. Paste the URL into `csvUrl`.

Everything in that published sheet is public. Never publish the RSVP sheet. Delete unwanted wishes from the Sheet. Updates can take a few minutes.

## GitHub Pages
1. Create a public repository.
2. Add file > Upload files: upload the *contents* of this folder (so `index.html` is at the top level).
3. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
