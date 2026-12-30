# Ad-source tracking

Invisible plumbing only. Pixel IDs stay in environment variables; nothing loads when a variable is unset. Do not hardcode these IDs in the app.

Google Ads currently lands on `https://www.dratlanta.org/consultation/`, which is the HighLevel Photo Estimate form page. Attribution capture, iframe forwarding, and the submit listener all run on that page.

## Environment variables

Set these on the Vercel project `dratlanta-site` (Production and Preview), then redeploy. The Google Ads conversion action already exists:

| Variable | Value to set | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | `AW-17864915122` | Google Ads tag. Loads gtag.js with the conversion linker. |
| `NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL` | `0cIgCK3TpNgdELLx08ZC` | Form-submit conversion label. Fired as `AW-17864915122/0cIgCK3TpNgdELLx08ZC`. |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | TikTok pixel ID, when available | TikTok Pixel. Fires `SubmitForm` on lead submit. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta pixel ID, when available | Meta Pixel. Fires `Lead` on lead submit. |

If a variable is empty, that vendor’s script is not injected.

## HighLevel hidden fields

The Photo Estimate form (`wtuNzSpAh2gkIymLtKwn`) auto-fills a hidden field when the iframe URL query key matches. Create these as single-line custom fields, add them to the form, mark each **Hidden**, and set the **Query Key** exactly as:

| Query key / field | Saved value |
| --- | --- |
| `gclid` | Google click ID |
| `gbraid` | Google iOS click ID |
| `wbraid` | Google web-to-app click ID |
| `ttclid` | TikTok click ID |
| `fbclid` | Meta click ID |
| `msclkid` | Microsoft click ID |
| `utm_source` | First-touch UTM source |
| `utm_medium` | First-touch UTM medium |
| `utm_campaign` | First-touch UTM campaign |
| `utm_term` | First-touch UTM term |
| `utm_content` | First-touch UTM content |
| `landing_page` | First landing path |
| `referrer` | First external referrer |

UTMs, landing page, and referrer are first-touch and kept for 90 days in a cookie and `localStorage`. Click IDs keep the latest value (last touch) so a later ad click still reaches the contact.

## How to verify

1. Open `/consultation/?utm_source=test&gclid=abc` (the ads landing page). Also check `/?utm_source=test&gclid=abc` and then go to `/consultation/`.
2. Confirm `localStorage.dratlanta_attribution` and the `dratlanta_attribution` cookie contain those values.
3. Inspect the LeadConnector iframe `src` on `/consultation/`. It should include `utm_source=test` and `gclid=abc`.
4. After the hidden fields exist, submit a test lead and confirm the contact record stores the same keys.
5. With the Google Ads env vars above set, submit the form and confirm a conversion fires to `AW-17864915122/0cIgCK3TpNgdELLx08ZC`. The site listens for the iframe message `["set-sticky-contacts", "_ud", "{...}", locationId, fingerprint]`.
6. Click a `tel:` link and confirm a `phone_click` event.
