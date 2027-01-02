# Release check, 28 December 2026

## Closed preview at 11clinics.11hopem.com

Published with `wrangler.preview.jsonc` so the product can be looked at. The open items below still block the real launch.

1. **Copyright:** same as below, own texts and drawings, Archivo (OFL). 2. **Law:** no form is accepted and no database is bound, so no personal data is collected; the legal links go to 11hopem.com. 3. **Permits:** none, nothing is sold. 4. **Cookies:** none. 5. **Texts:** the closed pages say that sign-up is not open yet. 6. **Truth:** the clinic is marked as made up. The emergency guide and calculators stay closed until a veterinarian has read them. 7. **Attack check:** a test covers every closed path and a posted form. 8. **Our duties:** nothing is stored, so there is nothing to back up. 9. **Risk of this project:** visitors could take it for a finished service, so every closed page says it is being prepared and search engines are kept out.

Gone through again on 2 January 2027 for v0.3.0. The look changed, and the landing page of the preview no longer offers an account: its buttons lead to the sample clinic and it says that sign-up is not open. No other answer changed.

## Real launch

Not published yet. Items marked **open** wait for the owner.

1. **Copyright:** Texts and drawings are our own. Archivo is under the OFL, hono and qrcode-generator under MIT. No stock photos, no brand names. Clinics upload their own pictures.
2. **Law:** KVKK notices exist for clinics and, on every clinic site, for pet owners. The clinic is the controller of its patients' data, 11Hopem the processor; the terms hold the processing rules. Medicine is neither sold nor advertised. **Open:** a lawyer has not read the texts, in particular the promotion rules for veterinarians.
3. **Permits:** None needed while the product is free. Before the first paid plan: ETBİS, a distance selling contract, a refund page, company details and a payment provider.
4. **Cookies:** One necessary session cookie, only for signed-in clinics. Visitors get none. No analytics.
5. **Texts:** Notice, privacy, terms, limit of liability and contact are in place. Every clinic site has its own notice.
6. **Truth of claims:** The sample clinic is marked as made up. There are no customer counts, ratings or reviews. The landing page lists what the product does not do. Calculator sources: Merck Veterinary Manual (chocolate), Pet Nutrition Alliance and AAHA (calories), Regulation (EU) 2026/636, which does not list Türkiye (travel). **Open:** a veterinarian has not read the emergency guide and the calculators.
7. **Attack check:** Tests cover every panel route without a session, another clinic's records, wrong tokens, unpublished sites, foreign origins, reused puzzles, script in text, forged fields, fake pictures, rate limits and lockout after five wrong passwords. SQL values are always bound. This was our own check, not one by an outside tester.
8. **Our duties:** Nightly backup to R2, kept 14 days, restore in `scripts/restore.mjs` and covered by a test. Pictures are not in the backup. Requests are deleted after a year, audit rows after 90 days. Logs hold no names, phones or secret links.
9. **Risks of this project:** Anyone who has a secret link can open that page until the clinic renews it. Clinics are not verified; they only confirm that they may act for the clinic and write a licence number. Nothing is sent by e-mail or SMS, so a clinic that does not open its panel misses requests. **Open:** data is stored in the EU, which is a transfer abroad under KVKK article 9; a standard contract with Cloudflare and its notice to the authority are missing. **Open:** the free Cloudflare plan has daily limits; more needs a paid plan.

## Take down a clinic
Reports arrive over WhatsApp from the link at the foot of every clinic page. Look at the site first, then unpublish it:

```bash
npx wrangler d1 execute 11clinics --remote --command "UPDATE clinics SET published = 0 WHERE slug = '<slug>'"
```
