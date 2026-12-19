# Mailbox Atlas page queue

Ranked by search intent: buyer/commercial first, then high-volume informational. Five pages per night (Michelle's choice). Every number must be sourced from the provider's own page that night.
Published pages must not show internal notes: no "unverified" or "affiliate link pending" badges, and no "Not captured" or "TODO" text. If a figure is missing, use an em dash (—) in the table cell. Only approved affiliate programs show the small "affiliate link" tag (add the id to the approved set in Aff.astro and use the tracking href). Unapproved <Aff/> links render as ordinary outbound links. Keep [source] citation links.

## Done (launch, 2026-11-19)
- [x] /virtual-mailbox-pricing-comparison/
- [x] /cheapest-virtual-mailbox/
- [x] /usps-form-1583-online-notarization/
- [x] /traveling-mailbox-vs-postscan-mail/

## Done (2026-11-20)
- [x] /ipostal1-vs-anytime-mailbox/ (queue #1). Unverified: Anytime overage/storage/check-deposit/notary fees (operator-set, not published centrally).
- [x] /ipostal1-pricing/ (queue #2). Unverified: whether Select/Premium/Prestige surcharges (+$10/$20/$30) are per month; pickup fee per location.
- [x] /anytime-mailbox-pricing/ (queue #3). Parsed all 2,095 U.S. location cards on 2026-11-20 (research/2026-11-20/atm_us_locations_2026-11-20.csv). Unverified: online notary fee ("nominal"), per-location overage/storage.
- [x] /virtual-mailbox-for-llc/ (queue #4). Sources: TX SOS FAQ + Form 201 instructions, FL Stat. 605.0113/605.0201, CA SOS FAQ, IRS SS-4 instructions. Unverified: USGM's claim that WA/CA bar PMB addresses for LLCs; FL acceptance of CMRA as principal street address; bank policies; ECM registered agent price; Anytime business-name rules.
- [x] /virtual-mailbox-check-deposit-fees/ (queue #9, replaces #5). Unverified: PostScan and Anytime fees (not published); Stable low-volume rate; iPostal1 check-scan charge; whether ECM's $39 check subscription stacks on the plan.
- [~] Queue #5 "Virtual mailbox that doesn't require notarization": SKIPPED as a near-duplicate of /usps-form-1583-online-notarization/, which already covers no-notary providers. Fold any new info into that page instead.
- Also updated: iPostal1 row in /virtual-mailbox-pricing-comparison/ (plan page now reachable via fetch; 30 items, $0.35 overage, $2.25 scan).

## Data notes (2026-11-20)
- USGM pricing page now shows Scale $49*/$65* and Teams $99*/$129* under a Month/Annual toggle; check deposits "free" (no handling fee); extra open-and-scan $3.
- Stable pricing text capture shows Grow $49/mo and Scale $83/mo "when billed yearly"; monthly prices not in static HTML.
- ipostal1.com and travelingmailbox.com return 403 to curl; WebFetch works.

## Done (2026-11-21)
- [x] /earth-class-mail-pricing/ (queue #6). earthclassmail.com/pricing now 301s to legalzoom.com LZ Virtual Mail; prices unchanged vs 2026-11-19. Unverified: personal page says both "starts at $29/mo" and "$39/mo" (no $29 plan shown); no annual price shown.
- [x] /stable-vs-earth-class-mail/ (queue #7). Unverified: LegalZoom registered agent price (not on Virtual Mail page); whether Stable's 50% Grow discount applies to monthly and yearly billing.
- [x] /us-global-mail-vs-traveling-mailbox/ (queue #8). Unverified: TMB extra-user fee; TMB Basic scan rollover (cards say yes, footnote says Extended+ only).
- [x] /virtual-mailbox-for-rvers/ (queue #10). Sources: USPS DMM 508.6 / 508.7, usps.com PFS page, SD DPS DL manual + Residency Affidavit. Unverified: General Delivery fee (DMM lists none); which providers SD treats as "mail forwarding" vs "virtual only"; iPostal1 storage/forwarding (per mail center).
- [x] /virtual-mailbox-from-abroad/ (queue #11). Sources: DMM 508.1.8.3, DMM 608.10.3-10.5, PS 1583, provider 1583 pages. Unverified: Anytime Mailbox notary fee; per-provider acceptance of a second photo ID or I-94 as address ID.
- Also updated: check-deposit page (ECM check subscription stacks on plan, per LegalZoom FAQ), Form 1583 page (ECM "free notarization service"), interlinks on comparison and TMB vs PostScan pages.

## Data notes (2026-11-21)
- legalzoom.com and usestable.com/usglobalmail.com/postscanmail.com fetch fine with curl; travelingmailbox.com, ipostal1.com and help.earthclassmail.com return 403 to curl (use WebFetch).
- Stable monthly prices ($59/$99) are in embedded JSON on the pricing page; static text shows yearly ($49/$83).
- USGM storage: packages $0.10/day now, "$0.10 per lb per day from January 1, 2027" (recheck after Jan 1).

## Done (2026-11-22)
- [x] /virtual-mailbox-for-bank-account/ (queue #12). Sources: 31 CFR 1020.220 (eCFR), Mercury company-address and eligibility help articles, Stable "using your Stable address with Mercury", USGM address-use article, VPM pricing/TruLease/TruResidence, DMM 508.1.8. Only Mercury publishes field-by-field rules; no other bank-specific claims made.
- [x] /virtual-mailbox-vs-po-box/ (queue #14). Sources: USPS Notice 123 (effective Oct 4, 2026) PO Box tables, DMM 508.4 (sizes, Form 1093, street addressing, refunds, Group E), IRS SS-4 instructions, TX SOS FAQ.
- [x] /postscan-mail-pricing/ (queue #15). Pricing page has 11 location tiers (Starter $10-$45 monthly, $100-$450/yr); page and FAQ disagree on mail-storage free days (page: 14 monthly / 30 annual; FAQ: 30). PostScan registered agent page lists states but no price.
- [x] /traveling-mailbox-pricing/ (queue #16). TMB plan cards show rollover on all plans; footnote says Extended+ only (page states both). No annual dollar price shown ("2 months free").
- [x] /virtual-post-mail-pricing/ (queue #32, pulled forward: approved affiliate). Prices are in astro-island JSON props on /virtual-mailbox/pricing/ (not in static text). Free RA only in CA, NV, DE, FL, TX.
- [~] Queue #13 "Virtual address vs registered agent": SKIPPED as a near-duplicate of /virtual-mailbox-for-llc/ (already covers registered office vs mailing address and RA bundles). Added a Virtual Post Mail free-RA row to that page instead.
- Also updated: homepage cards, comparison/TMB-vs-PostScan/LLC interlinks.

## Data notes (2026-11-22)
- virtualpostmail.com, postscanmail.com, usestable.com, legalzoom.com fetch fine with curl; support.mercury.com returns 403 to curl (WebFetch works); travelingmailbox.com and ipostal1.com still need WebFetch.
- Stable registered agent: $25/mo per state, Stable plan required (pricing page). iPostal1 RA: $99/yr with any business plan (VMA page lists 26 jurisdictions).
- VPM says its mailbox "is not a physical address" and "won't work for banking"; TruLease $400-$700/mo, TruResidence $300-$600/mo.

## Done (2026-11-23; all five live-verified HTTP 200 on mailboxatlas.com)
- [x] /cheapest-virtual-mailbox-by-state/ (queue #17-#20 merged into one page instead of four state pages that would only swap the state name). Every Anytime Mailbox location card in TX, FL, DE, WY, CA, NY parsed (research/2026-11-23/atm_6states_2026-11-23.csv); legal notes from TX SOS FAQ, W.S. 17-28-101, 6 Del. C. 18-104, FL 605.0113/0201, CA SOS FAQ. No NY legal claim (dos.ny.gov 403); no Texas income-tax claim made.
- [x] /opus-virtual-offices-vs-davinci/ (queue #21). Opus mail forwarding fee not published (dash). Davinci NYC not used (static HTML shows only part of the 80 listings).
- [x] /virtual-office-vs-virtual-mailbox/ (queue #22).
- [x] /virtual-mailbox-forwarding-fees/ (queue #23).
- [x] /virtual-mailbox-storage-fees/ (queue #24 + #26 merged: package and letter storage on one page). VPM after-free-period fee not published (dash).
- Also updated: homepage cards, Related links on the comparison, cheapest and LLC pages.

## Data notes (2026-11-23)
- opusvirtualoffices.com and davincivirtual.com fetch fine with curl; opus /virtual-offices/pricing is a 404. Davinci city pages list each building with "$N/mo + Discounted setup fee".
- USGM storage help article moved to /articles/11328326 (old 11022343 is 404).
- PostScan Mail FAQ: on cancellation, stored mail is discarded and new mail held 6 months, then returned to sender (useful for #35/#48).

## Done (2026-11-24; all five live-verified HTTP 200 on mailboxatlas.com)
- [x] /hipaa-compliant-virtual-mailbox/ (queue #25). BAA offers: VPM Business+ ($60/$90), PostScan add-on ($25/mo billed annually + $0.50/item), Stable (on request; listed on Custom), USGM (Enterprise only). HHS conduit FAQ for the "why". TMB/iPostal1/Anytime/LegalZoom pricing pages don't mention HIPAA (stated as such, no compliance claim).
- [x] /virtual-mailbox-junk-mail/ (queue #27). Junk excluded at TMB (mark as junk), Stable, LegalZoom, VPM (obvious junk), iPostal1 (most locations); USGM has no piece limit; PostScan counts junk. Anytime: no central rule (omitted from table, noted). CFPB OptOutPrescreen; DMAchoice fee not used (JS-only page).
- [x] /change-address-to-virtual-mailbox/ (queue #28). usps.com forward page ($1.25 online ID fee, temp 15 days-1 yr, permanent 12 mo + Extended), DMM 507 temporary rules, PS 1583 agreement (no COA on termination), DMM 508.1.8 remail, IRS 8822/8822-B, provider COA FAQs.
- [x] /form-1583-for-business/ (queue #29). PS 1583 footnotes (officer signs with title, item 7 fields, place of registration, item 12 members), USGM business-name rules, extra-name fees by provider.
- [x] /form-1583-rejected/ (queue #30). DMM 508.1.8 (deny on mismatch, current IDs, illegible = non-compliant, altered forms invalid), DMM 608.10.5, USGM troubleshooting articles, Stable API docs, ECM/PostScan ID rules, iPostal1 review time.
- Also updated: homepage cards; links from Form 1583, LLC, price comparison and storage pages. gh-pages rebuild also published the state pages' single-BreadcrumbList fix that was on main but not yet deployed.

## Data notes (2026-11-24)
- US Global Mail added an Occasional plan: $25/mo, or $21 billed annually (5 recipients, $2 per scan). Pages that call $65/$49 USGM's cheapest plan (us-global-mail-vs-traveling-mailbox, chooser, comparison) need a refresh.
- hhs.gov returns 403 to curl (WebFetch works). dmachoice.org fee isn't in static HTML.
- Deploy method: GitHub MCP push_files, max 4 files per call (gh CLI is not logged in on the box).

## Done (2026-11-25)
- [x] /ipostal1-vs-traveling-mailbox/ (queue #33). Break-even at 3 opened letters/mo at a Standard iPostal1 address ($9.99 + 3 x $2.25 = $16.74 vs TMB $15). TMB in-person pickup not stated on TMB pages (dash).
- [x] /anytime-mailbox-vs-postscan-mail/ (queue #34). 5 Anytime location pages re-read (unchanged vs 11-20); PostScan prices unchanged vs 11-22; PostScan online notary partners $20 (FAQ).
- [x] /cancel-virtual-mailbox/ (queue #35 + #48 merged). DMM 508.1.8 termination/remail rules + policies for USGM, VPM, TMB, iPostal1, Anytime, PostScan, Stable, ECM.
- [x] /how-to-write-virtual-mailbox-address/ (queue #38). DMM 508.1.8 formats, Pub 28 s.285/s.213; provider address formats (USGM "Suite", iPostal1, Anytime "Unit #").
- [x] /virtual-mailbox-in-person-pickup/ (queue #49). USGM fees ($5 letters; $15 + $1/lb packages), iPostal1, Anytime, PostScan; Stable and VPM no pickup.
- [~] Queue #42 SKIPPED: near-duplicate of /virtual-mailbox-for-rvers/ (PFS $26.40 + $29.70/wk, yearly total) and /virtual-mailbox-forwarding-fees/.
- [~] Queue #50 SKIPPED: near-duplicate of /form-1583-for-business/ (extra-name fees by provider table).
- Also updated: homepage cards; Related/More links on comparison, iPostal1/TMB/PostScan/Anytime pricing, storage, change-of-address, bank, TMB vs PostScan pages.

## Data notes (2026-11-25)
- push via GitHub MCP push_files (git on box has no push credentials). Batches of 4 files.
- Anytime "Full Details" (pickup fee, overage) loads via JS (thShowFullServicePlan); not in static HTML.
- Stable support article 8292017 mentions a "$29.50/month" plan; not used (may be outdated vs pricing page).
- VPM custom pricing details page: $20 service fee + postage to ship mail after a mailbox is closed (not used on page; conflicts with VPM no-remail article).

## Done (2026-11-27; all five live-verified HTTP 200 on mailboxatlas.com, no banned text)
- [x] /virtual-mailbox-address-stripe-amazon/ (queue #31). Stripe support articles (US account requirements, update business address, verifying business address, physical presence FAQ, Atlas address), Stripe docs address validation (CMRA/registered agent screening, 30-day grace), sell.amazon.com registration guide (business-license address + proof of residential address within 180 days). Stripe's Atlas article ("physical or virtual U.S. address" for payments) and its business-address page (private mailboxes not accepted) disagree; both shown. Amazon Seller Central help pages are JS-only (not used).
- [x] /virtual-mailbox-drivers-license/ (queue #37, merged with #41 and #43). 6 CFR 37.11(f)/37.17(f) (eCFR), Texas DPS residency page, 37 TAC 15.25 and 15.49(g) (LII text; texreg.sos.state.tx.us and statutes.capitol.texas.gov time out from the box), FLHSMV What to Bring, Fla. Stat. 322.08, SD DPS DL manual + Residency Affidavit (re-read 11-27). No claims about other states.
- [x] /virtual-mailbox-google-business-profile/ (queue #51). Google Business Profile guidelines (answer 3038177) and service-area help (answer 9157481); Anytime Mailbox FAQ. Google verification article returned 429 (not used).
- [x] /virtual-mailbox-packages/ (queue #52). Carrier, storage and size rules from USGM help (packages, processing schedule, storage fees), iPostal1 VMA pricing (storage by cubic size), Anytime FAQ, PostScan pricing (oversized $0.25/lb over 25 lbs/110 in) + FAQ, TMB KB (no freight, Sanford package address, 30 days then $0.10/lb/day), VPM help (couriers, perishables) + pricing (15/30 days), Stable pricing, PhysicalAddress pricing/RA page.
- [x] /virtual-mailbox-annual-vs-monthly/ (queue #54). iPostal1, USGM, Stable, PostScan published both prices; TMB ("2 months free"), PhysicalAddress ("20% Off Annual Plans") print no annual dollar price (dash); VPM monthly only. Refund rules: USGM, Stable, TMB prorated-annual KB article, iPostal1, VPM.
- [~] Queue #36 (nonprofit/church) DEFERRED: no provider publishes nonprofit-specific pricing or rules on the pages checked; address rules are the same as /virtual-mailbox-for-llc/. Build only with a distinct official source (e.g. IRS Form 1023/990 address instructions).
- [~] Queue #39 (state tax residency) DEFERRED: needs official state domicile guidance that addresses mailing addresses directly; not researched tonight.
- [~] Queue #44 and #45 SKIPPED: near-duplicates of /virtual-mailbox-for-llc/ (its table and "one bill" section already compare iPostal1 $99/yr, Stable $25/mo per state, VPM and PhysicalAddress.com free registered agents).
- Also: homepage cards for all five; More/Related links from bank, storage, forwarding, RVers, cancel, comparison, LLC and virtual office pages.

## Data notes (2026-11-27)
- Stripe support pages render via JS; the article markdown is in the page's embedded JSON (extract with python from the raw HTML).
- VPM registered agent page now says "Included FREE with all virtual mailbox plans" and the mailbox must be in the same state as the RA need (the VPM pricing page summary "free RA in 5 states" may need a refresh).
- VPM help article 105 says 60 days free storage (updated May 2024), while the pricing page shows 15/30 days for packages; pricing page used.
- USGM storage help: Scale 30 days, Teams 60 days free (letters and packages); $0.05 per letter, $0.10 per lb per day for packages.
- iPostal1 Virtual Mailing Address yearly prices: $99 / $149 / $249 / $399 (30/60/120/240 items), Standard locations.

## Done (2026-11-28; all five live-verified HTTP 200 on mailboxatlas.com, no banned text)
- [x] /virtual-mailbox-mail-shredding/ (queue #65). TMB free + 30-day auto-shred ($1/envelope/mo hold), USGM free shred & recycle, VPM free (pricing FAQ) + on-site mobile shredding (help 161), Stable included + shred after 30 days, LegalZoom free, PhysicalAddress free, iPostal1 $2.25/order (bundles 5/$10, 10/$18, 20/$30; free discard), PostScan $1/item first 10 pages then $0.15/page, Anytime operator-set (recycle by default).
- [x] /virtual-mailbox-passport-application/ (queue #62). DS-11 and DS-82 (04-2025, eforms.state.gov PDFs): item 8 mailing address + "In Care Of", permanent address (DS-11 #19 / DS-82 #18, "Do not list a P.O. Box", read from rendered page images), no mail to private addresses outside US/Canada, separate mailings, NPIC. Online renewal rule from usps.com/international/passports.htm (travel.state.gov returns 403 to curl and WebFetch). No claim that PMBs are accepted or rejected.
- [x] /switch-virtual-mailbox-location/ (queue #64). DMM 508.1.8 (no COA on termination; 6-month remail), USGM 14009887 + 11272138, TMB switch page + two KB articles, VPM 196/348 (Walnut-to-Covina move)/248/91, iPostal1 FAQ (transfer on request, new notarized 1583), Anytime renter FAQ. USGM says to set up USPS forwarding to the new address while VPM/Anytime say COA isn't possible from a mailbox; only the provider statements were used, not reconciled.
- [x] /virtual-mailbox-security-privacy/ (queue #61). USGM 11250327 + 11022398 (own facilities in CA/NY/LV/TX vs Channel Partners), TMB secure-solutions + KB, VPM 161 + 196, LegalZoom overview, Anytime FAQ, iPostal1 FAQ, PostScan security page (data only), Stable pricing (SOC 2). Framed as providers' own statements.
- [x] /shop-us-stores-from-abroad/ (queue #57). TMB pricing (free consolidation, $2/shipment), USGM features 11022318 ($5/box, $2/letter repack; $100 free insurance), iPostal1 VMA ($1.95/package consolidation, $4/$100 insurance, invoice/content photos, intl not at all locations), VPM help 62/56/129/362/368/556/548, PostScan Package Locker ($4.95: $3+$2/item; $9.95: $2+$1/item), Stable pricing, Anytime FAQ. VPM $3.75 "/ package" handling left out of the worked example (unclear if per package received or per box shipped).
- Also: homepage cards for all five; More links from storage, from-abroad, cancel, HIPAA, change-address, junk, packages, how-to-write and driver's-license pages.

## Data notes (2026-11-28)
- travel.state.gov returns a Cloudflare block to curl and 403 to WebFetch; eforms.state.gov PDFs download fine (labels on DS-11 page 6 / DS-82 page 6 are vector text; render with pdftoppm to read them).
- PostScan pricing page has a "Package Locker" tab (Basic $4.95/mo, Premium $9.95/mo) in static HTML.
- VPM help 556: EU customs requires HS code + product identifiers on shipments to non-VAT-registered EU recipients from Nov 1, 2026 (VPM's statement).
- USGM Freemium (free 30-day plan) mentioned in help 11272138 (address change only after 30 days or on a paid plan); useful for queue #69.

## Done (2026-12-04; all five live-verified HTTP 200 on mailboxatlas.com, no banned text)
- [x] /virtual-mailbox-setup-time/ (queue #56). Approval times: Stable ~1 business day (support 8236356), VPM 1-2 (help 9; receives/stores mail before approval, no processing until activated), USGM 1-3 (usps-form-1583 page), iPostal1 1-3 (FAQ; mail before approval subject to return). Anytime, TMB, PostScan publish no number (dash). DMM 508 (no 1583 on file = return mail; deny on mismatch), usps.com forward (7-10 business days).
- [x] /virtual-mailbox-voter-registration/ (queue #53; voting only, no jury-mail claims beyond SD affidavit). EAC National Mail Voter Registration Form (Box 2/3/C, FPCA exception), Tex. Elec. Code 15.001/15.051-15.054 (WebFetch; statutes.capitol.texas.gov), SD SOS register-to-vote page (CMRA/mail forwarding = federal voter), SDCL 12-1-4 (amended eff. Jan 1, 2026). Florida DOS voter pages returned 404 (not used).
- [x] /virtual-mailbox-vehicle-registration/ (queue #67; TX and SD only). Tex. Transp. Code 502.040/502.041 (WebFetch), TxDMV VTR-146 (P.O. box owner address needs vehicle location) + TxDMV FAQs (owner vs renewal recipient, toll notices), SD DOR title/fees page ($100 nonresident fee; P.O. boxes and mail forwarding addresses don't count; 4% excise, $10 title, $2 tech fee, 45 days) + RV page (county of residence). No Florida claims.
- [x] /virtual-post-mail-trulease/ (queue #46, reframed: TruLease vs mailbox, VPM pages only, no coworking comparison). Pricing table parsed from astro-island JSON (research/2026-12-04/vpm_trulease_table_pairs.txt): Standard $700/mo, $1,800 deposit, CA/FL; Annual $400/mo ($4,800/yr), CA/DE/FL. Overview's "as low as $350" rent not used (conflicts with pricing page). Pricing table's "Custom utility service $100" cell not used (conflicts with the $200 processing fee row).
- [x] /virtual-mailbox-etsy-ebay-shopify/ (queue #70). Shopify Help (account setup: no PO Box/PMB; Balance/Credit exclude virtual addresses; US requirements; Amex requirements), eBay registering-seller (id=4792), Etsy seller-info and USPS labels articles (help.etsy.com 403 to curl; WebFetch works). eBay return-address help page didn't render (not used).
- [~] Queue #55 SKIPPED: near-duplicate; refund rules are already tabled on /virtual-mailbox-annual-vs-monthly/ and listed on /cancel-virtual-mailbox/.
- [~] Queue #68 DEFERRED: USGM pricing lists "Auto scan, auto-ship" but which plans include it isn't in static text; VPM help has no auto-scan article. Needs plan-level sources.
- Also: homepage cards for all five; More links from RVers, driver's license, VPM pricing, bank, Stripe/Amazon, Form 1583 rejected and change-of-address pages.

## Data notes (2026-12-04)
- Deploy: push to main via GitHub MCP push_files (batches of 4); .github/workflows/pages.yml builds and force-pushes dist to gh-pages with CNAME mailboxatlas.com.
- statutes.capitol.texas.gov works through WebFetch (curl times out). sdlegislature.gov/api/Statutes/<n>.html returns statute text to curl.
- VPM help article 9: approval "typically within 1-2 business days"; open-and-scan requests "typically processed within 6 business hours" (help 83).
- Stable 1583 article: secondary ID address "cannot be a private mailbox".

## Done (2026-12-05)
- [x] /virtual-mailbox-debit-credit-cards/ (queue #47). Stable scan-notice article (no card scans), VPM help 34 (no back-of-card scans) + 284 ($3.50/envelope after 1 free per billing cycle; gift cards $3.50 + $1.50), USGM 11272100 + 11022401 (scans on request, delete after), iPostal1 terms dated 2024-05-05 (mail center may refuse PIN documents), TMB KB card-mail + banking articles, TMB pricing ($2/shipment). TMB scan policy not published (dash).
- [x] /virtual-mailbox-military-pcs/ (queue #63). USPS FAQ 000007129 (online-only COA for APO/FPO/DPO, .gov/.mil/.edu email, free forwarding on official orders incl. household, 60-day limit), usps.com APO/FPO/DPO page (domestic prices, addressing, DPO 27x14x14), TMB military KB (10% monthly only, video verification) + pricing, USGM 11022357 (forwards to APO), PS 1583 (Uniformed Service ID), USGM 11272074. VPM APO handling not stated in its help (not used).
- [x] /virtual-mailbox-address-w9-1099/ (queue #71). Form W-9 Rev. March 2024 (line 5/6 text, "NEW", "Do not send to the IRS"; no mention of P.O. box/mailbox), Instructions for the Requester (same address on 1099; update on "NEW"), IRS General Instructions for Certain Information Returns (Jan 31 payee statements; electronic statements need affirmative consent), Form 8822/8822-B pages.
- [x] /virtual-mailbox-uscis-address/ (queue #74). uscis.gov/addresschange (10-day rule, USPS won't forward USCIS mail, receipt numbers), uscis.gov/ar-11 + AR-11 PDF ed. 11/02/22 (physical address "No PO Boxes", mailing address optional, Immigration Court separate), I-765 instructions ("valid U.S. residence, APO, or commercial address", In Care Of), USCIS secure-document delivery page (Priority Mail, reissue needs new form). No legal advice given; no claims about other forms.
- [x] /usps-hold-mail-vs-virtual-mailbox/ (queue #75). DMM 508.11 (free, 3-30 days, 2 a.m. CT, pickup within 10 days or returned/destroyed, COA cancels hold), usps.com Hold Mail page (30 days in advance, Informed Delivery verification), usps.com forward ($1.25, temp 15 days-1 yr, 7-10 business days), plan prices: iPostal1 $9.99, TMB $15, VPM $20, USGM Occasional $25 ($21 annual).
- [~] Queue #58 (trust/estate) SKIPPED: near-duplicate of /form-1583-for-business/ (same PS 1583 business section and signer rules). Only new fact found: USGM says each company or trust name needs its own signed Form 1583 under the account holder's IDs (support 15460453) and a business address (16516584); fold into the business page if useful.
- [~] Queue #59 (DBA) passed over tonight: needs official DBA filing instructions from 3 states with explicit address rules; not researched. Still queued.
- [~] Queue #60 (landlords) passed over tonight: check handling is already on /virtual-mailbox-check-deposit-fees/; needs a distinct official source (e.g. state landlord-notice address rules) to avoid a near-duplicate. Still queued.
- Also: homepage cards for all five; More links from bank, change-of-address, Form 1583 business, RVers, from-abroad, forwarding fees, security and passport pages.

## Data notes (2026-12-05)
- VPM lowest plan is now $20/mo on the pricing page ($20/$35/$60/$90).
- USGM pricing static text: Occasional $25/mo or $21/mo annual; Scale $65/$49; Teams $129/$99; extra open-and-scan $3; extra recipients $5; 30-day money-back guarantee mentioned in FAQ (useful for #69).
- irs.gov/pub/irs-pdf/i1099gi.pdf 404s; use the HTML instructions at irs.gov/instructions/i1099gi (2025 edition as of today).
- faq.usps.com Hold Mail "The Basics" article 404s; DMM 508.11 has the full Hold Mail rules.
- Deploy: box git has no push credentials; push via GitHub MCP; workflow builds gh-pages.

## Done (2026-12-06; all five live-verified HTTP 200 on mailboxatlas.com, no banned text)
- [x] /virtual-mailbox-cape-cod/ ("Do next first" Cape Cod item, GSC). Anytime Mailbox MA list (WebFetch; curl gets a Cloudflare block): only Cape location is Falmouth, 197 Palmer Ave (Falmouth ShareSpace), from $9.50; nearby Mattapoisett $12.99, Bridgewater $9.99/$10.99, Abington $8.99. The UPS Store MA directory (curl OK): Hyannis, Mashpee, East Falmouth (Kenyons Corner), East Harwich private mailboxes, no prices published (dash). iPostal1 location search is JS-only; no iPostal1 Cape address claimed. Linked from the Massachusetts state page (Related list, slug check in [state].astro).
- [x] /irs-refund-check-notices-virtual-mailbox/ (queue #72). IRS address-change FAQ ("not all post offices forward government checks"; 4-6 weeks; NCOA), Tax Topic 157 (Form 8822/8822-B), EO 14247 Q&A (paper refund checks generally stopped after Sept. 30, 2025; CP53E; paper check after six weeks), CP53E page (30 days), refunds page (4 weeks to receive a check; refund trace, Form 3911; BFS offset notice), about-refunds (direct deposit targets), notices page.
- [x] /social-security-medicare-mail-virtual-mailbox/ (queue #73). ssa.gov 403s to curl; WebFetch works. Sources: update-contact-information page, my Social Security change-address definition (online for RSDI + Medicare; not SSI or no U.S. mailing address), POMS SI 00604.114 (SSI residence vs mailing; state payments + Medicaid), SSA blog 2025-07-14 (no paper checks from Sept 30, 2025) and 2026-06-02 (waiver 1-877-874-6347).
- [x] /informed-delivery-vs-virtual-mailbox/ (queue #78). usps.com Informed Delivery page (free, grayscale address side, letter-sized automated mail only, uniquely coded mailbox, business account for business/PO Box, 3 business days, no Sundays/holidays). Scan prices: iPostal1 $2.25, TMB 35 page scans + $0.50, USGM $2 per mail on Occasional / $3 extra; VPM scan counts not in static text (dash).
- [x] /virtual-mailbox-prescription-medication/ (queue #76). USPS Pub 52 453.31/453.32/453.4 (pe.usps.com/text/pub52/pub52c4_020.htm), USGM 11322197 (won't ship perishables/temperature-sensitive) + 11271996 (no refrigerated storage), VPM FAQ (receives perishables, no refrigeration), TMB pricing (climate-controlled package warehouse, 30 days free), iPostal1 plan page (package storage 30/10/5 days). iPostal1/TMB perishables policy not published (dash).
- [x] "Do next first" LLC update: /virtual-mailbox-for-llc/ now has an Opus row ($59 business address, $99 virtual office; RA separate, from opusvirtualoffices.com/business-address/ fetched tonight), an Opus bullet in "Cheapest compliant setups", and Opus + US Global Mail affiliate links.
- [~] Queue #66 (phone/fax plans) SKIPPED: near-duplicate of /virtual-office-vs-virtual-mailbox/ (already tables iPostal1 Virtual Office $39.99-$69.99, phone/fax and per-minute fees) and /ipostal1-pricing/.
- [~] Queue #69 (free trials) SKIPPED: near-duplicate of /virtual-mailbox-annual-vs-monthly/ and /cancel-virtual-mailbox/ refund tables; the only new fact is USGM's 30-day Freemium plan (help 11272138, 11272859 says "30-day money-back guarantee on all plans"). Fold into those pages if useful.
- Also: homepage cards for all five; More links from W-9, packages, Hold Mail, RVers, USCIS and change-of-address pages.

## Data notes (2026-12-06)
- anytimemailbox.com returns a Cloudflare block to curl tonight; WebFetch works for /l/usa/{state} and /s/{location}.
- locations.theupsstore.com works with curl; mailbox-services pages list features but no prices.
- ssa.gov and faq.ssa.gov 403 to curl; WebFetch works. medicare.gov/basics/change-your-address 404s.
- irs.gov "what-to-do-if-you-lost-your-refund-check" 404s; refund trace info is on irs.gov/refunds.
- Deploy: push via GitHub MCP push_files to main; pages.yml builds gh-pages.

## Done (2026-12-07)
- [x] /us-global-mail-pricing/ (B2). usglobalmail.com/pricing (curl OK): Occasional $25/$21 annual, Scale $65/$49, Teams $129/$99, "*varies by address"; $2 per mail on Occasional, 360/yr Scale, 1,200/yr Teams, $3 extra open-and-scan; users $25, recipients $5; storage $0.05/letter/day, $0.10/lb/day packages; 30-day money-back. Help: check deposit (no handling fee), shipping (USPS not discounted), storage, address examples, no registered agent. Form 1583 page now says the virtual notary session is "for a fee" (amount not published, so not shown).
- [x] /virtual-post-mail-vs-traveling-mailbox/ (B3). VPM plan table is in Astro island props (decoded from the static HTML; WebFetch shows empty cells). TMB pricing + Form 1583 page via WebFetch (curl 403). VPM forwarding from help article 362 (postage +10-20%, $0.50/letter, $3.75/package handling).
- [x] /us-global-mail-vs-virtual-post-mail/ (B4). Same sources; distinct from /us-global-mail-vs-traveling-mailbox/ and /virtual-post-mail-pricing/.
- [x] /earth-class-mail-alternatives/ (B6). virtualmail.com/pricing (curl OK): $39/$59/$119/$179/$299, $3 per extra item, checks $10 or $39/mo sub, "52 real street addresses across 43 states". Alternatives priced from TMB, VPM, USGM, iPostal1 business address page (WebFetch; curl 403) and Stable pricing (Grow $49 billed yearly, 360 items/yr, checks "as low as $3", RA $25/mo per state). Cross-linked from /earth-class-mail-pricing/ and /stable-vs-earth-class-mail/. Naming on the ECM pricing page left as "LegalZoom Virtual Mail".
- [x] /best-virtual-mailbox-for-small-business/ (B7). Distinct from the pricing comparison and chooser: business decision columns (check deposit, registered agent, phone/receptionist, address type). Opus business-address ($59, 100+ cities; $99 virtual office, 650+ locations) and services pages (RA add-on $10/mo); iPostal1 RA $99/yr in 29 states + DC, call answering from $49/mo; Anytime homepage ($4.99 cheapest, $9.99 average, up to $50; doesn't recommend as official business address). Dashes where a provider's pages don't list the item.
- Also: /virtual-post-mail-pricing/ package storage corrected to 30 days on all plans (VPM table tonight); homepage cards for all five; More links from VPM pricing, ECM pricing, Stable vs ECM, USGM vs TMB, TMB pricing and the pricing comparison.

## Data notes (2026-12-07)
- VPM's pricing table values live in astro-island props; decode with html.unescape and read "text"/"type" (available/unavailable) tokens in row order.
- VPM FAQ says BAA "on the Premium Plan or higher" but its table marks HIPAA BAA available on Business and Premium; not used tonight.
- ipostal1.com and travelingmailbox.com still 403 to curl; WebFetch works.

## Done (2026-12-08)
- [x] /anytime-mailbox-vs-us-global-mail/ (B8). Anytime homepage FAQ ($4.99 cheapest, $9.99 average, up to $50; select locations offer check deposit) + renter FAQ (refund only if unused within 30 days, one-month minimum, storage varies by location, scans kept while active, doesn't recommend as official business address). Five Anytime location cards curled tonight (research/2026-12-08/atm_cards.txt): Fort Walton Beach $5.99/$9.99, Austin $7.99/$12.99 (60/60), Sanford FL $9.99, NYC W 38th $9.99 ($1/page), Arlington $14.99. USGM pricing (curl): $25/$21, $2 per mail, free check deposits, 5 recipients, storage fees, 180-day scans.
- [x] /anytime-mailbox-vs-traveling-mailbox/ (#90). TMB pricing via WebFetch: $15/$25/$55, 40 env/35 pages/3 recipients on Basic, $0.25/$0.50 overage, rollover on Extended+, postage + $2 per shipment, $4.95 per check + postage, 30 days free mail then $1/envelope/month hold, packages 30 days then $0.10/lb/day, 2 months free annual, 10% military.
- [x] /opus-vs-ipostal1-business-address/ (#91). Opus business-address page (curl: $59, 100+ cities; $99 all-inclusive in 650+ locations; Form 1583 two IDs + notary, online OK), services page (RA $10/mo, toll-free $10, DBA $59/mo), Houston location page (MailX digital notification, meeting rooms, no setup fee, 3-month initial term). iPostal1 VBA + Virtual Office pages via WebFetch ($14.99-$44.99; $149-$449/yr; $0.35 overage; $2.25 scan; $4.95 check deposit; RA $99/yr in 29 states + DC; call answering from $49/mo; VO $39.99-$69.99), FAQ (online notary $25). Opus scan/forwarding/check fees not published (dash).
- [x] /virtual-mailbox-car-insurance-garaging-address/ (#86). mass.gov Basics of Auto Insurance (WebFetch; curl 403): garaging used for rate not underwriting; false garaging info can void optional-part claims; garaging change can raise premium. mass.gov Consumer Bill of Rights (can't deny for garaging). Delaware DOI auto fraud page (false garaging = application fraud). NJ DOBI 2025 enforcement page (garaging consent orders, $2,500 penalties; Order #25-55634-31 Dec 3, 2025).
- [x] /sales-tax-permit-virtual-mailbox-address/ (#88). Texas AP-201 Rev. 7-26 (item 15 mailing: commercial mail center box number; item 24 place of business: no P.O. box; skip if no TX place of business), Florida DR-1 R. 01/26 (physical address no PO Box/RR; mailing address; notify changes), Missouri 2643 Revised 02-2026 (item 15 physical location printed on license; item 7 mailing may be P.O. box; item 8 records address no P.O. box; city/district questions set rate). CDTFA-400 PDFs 404 (California not used).
- Also: homepage cards for all five; More links from Anytime pricing, TMB pricing, USGM pricing, iPostal1 pricing, Opus vs Davinci, cheapest mailbox, LLC, vehicle registration, driver's license and Etsy/eBay/Shopify pages.

## Done (2026-12-09, later)
- [x] /us-global-mail-vs-ipostal1/ (#96). USGM pricing page (curl 200, Dec 9) + support articles already in sources.js; iPostal1 plans page and FAQ via WebFetch (curl 403): $9.99/$14.99 plans, $2.25 scan, $4.95 check deposit, 4,250+ locations, $25 online notary, RA $99/yr.
- [x] /ipostal1-vs-virtual-post-mail/. VPM pricing page (WebFetch: $20/$35/$60/$90) plus RA and shipping pages in sources.js.
- [x] /anytime-mailbox-coupons-and-discounts/ (B1 idea). Anytime renter-referral-program page (Give $10 Get $10, 3-month paying-customer rule, 10 per month), renter FAQ (30-day refund if unused), plan cards at Arlington, Omaha, DC and Austin (curl with Chrome UA works tonight; Austin cards show "1 Month Free"), and the 25 locations under $8 from the Dec 9 state-page read. No promo code is published; none invented.
- Skipped #97 (registered agent bundles): already covered by /virtual-mailbox-for-llc/ and /virtual-post-mail-pricing/.

## Done (2026-12-09)
- [x] /anytime-mailbox-vs-virtual-post-mail/ (#95). VPM pricing table decoded from astro-island props tonight (Starter $20/Plus $35/Business $60/Premium $90; 25 envelope scans then $0.50; 10/50/100/150 content scans; $3 extra scan covers 30 pages then $0.25/page; check deposit $10 + $1.50 per extra check; automated check deposit Business+; 30-day mail and package storage; free RA all plans; 2 recipients on Starter, $10 each extra), RA pricing page (CA, NV, DE, FL, TX; mailbox in same state; "$100 or more annually"), five VPM address pages (Brandon 1032 E Brandon Blvd, Claymont 2093 Philadelphia Pike, Henderson 1887 Whitney Mesa Dr, Keller 1710 Keller Pkwy, Covina 440 N Barranca Ave). Same-city Anytime cards: Claymont 2803 Philadelphia Pike $9.99 (30/10 pages, $4 bundle), Henderson 2880 Bicentennial $9.99 (30/5), Keller 2041 Rufe Snow $11.99 (30/5), Covina 200 E Rowland $9.99 (30/5, 4 recipients). No Brandon location on Anytime's FL list (dash).
- [x] /professional-license-virtual-mailbox-address/ (#85). CA B&P 27 (leginfo 403 to curl; WebFetch works; amended SB 775 eff. 1/1/2026), Medical Board of California change-of-address text (PMB street address can't be the confidential street address), TDLR WWD-LIC-016 rev Jul 2026 (mailing can be PO box; business address physical, public), Fla. Stat. 456.035 and FL DOH CSW/MFT/MHC application (practice location street address = public address of record). CA chiro 16 CCR 303 PDF is labeled "proposed" (not used).
- [x] /jury-summons-virtual-mailbox/ (#84). ujs.sd.gov/for-jurors (county residents; written excuse request, judge approves; $10/$50 a day + $0.76/mi; contempt), ujsjurors.sd.gov/Contact (no longer reside in county -> clerk), txcourts.gov jury service page (resident of state and county; SOS list of voters + DL/ID; $20/$58 pay; $100-$1,000 contempt fine for not answering), Fla. Stat. 40.01 and 40.011 (2026).
- [x] /foreign-llc-registration-virtual-mailbox/ (#93). CA LLC-5 REV 11/2023 ($70; principal office no PO box or "in care of"; CA agent street address), FL CR2E027 (1/19) ($100 + $25 RA; street address of principal office; mailing address; RA no PO box; annual report $138.75, $400 late), TX Form 304 Revised 09/26 ($750; principal office "address"; registered office "Street Address"). Old sos.state.tx.us form/instruction URLs now redirect; new form at sos.texas.gov/sites/default/files/form-library/documents/304_boc_1.pdf. VPM RA + Opus RA $10/mo (services page) and $59 business address checked tonight.
- [x] /return-package-virtual-mailbox/ (#83). USGM RTS article (letters free; packages $5 with prepaid label; otherwise shipping fees; 48 hours to carrier; untracked; up to 4 weeks via USPS) + prepaid-label article; VPM article 184 (letters $0; unopened; Amazon label first) + article 284 ($5 first 2 package returns per cycle, $10 after); TMB return article (no fee published -> dash) + package storage article (30 days free, $0.10/lb/day); DMM 508.1.1.3 refusal after delivery. iPostal1 FAQ has no return fee (not included).
- Also: homepage cards for all five; More links from Anytime pricing, VPM pricing, driver's license, RVers, LLC, packages, sales tax permit and car insurance pages.
- Deploy: GitHub MCP push_files allows at most 4 $file arguments per call, so tonight's push was split into 4 commits.

## Data notes (2026-12-08)
- anytimemailbox.com location pages (/s/...) return 200 to curl with a desktop Chrome UA tonight; plan cards are in static HTML. "Full Details" loads via an XHR endpoint that returns a Cloudflare block to curl (not used).
- ~~Arlington 1550 Wilson Blvd's entry plan is now Silver $14.99 (was $4.99).~~ FIXED 2026-12-09: location page and Virginia state page show Silver $14.99/mo, $164.99/yr, 60 items, $1.00 per page, $5.00 per shipping bundle, 2 recipients. Cheapest U.S. location is now $5.99 (Fort Walton Beach, FL); all 50 state pages re-read, 6 prices changed (Arlington VA, La Jolla Girard Ave CA, San Francisco Geary Blvd CA, Smyrna DE, Alpharetta Atlanta Hwy GA, Mount Laurel NJ). The Anytime homepage FAQ still says cheapest is $4.99, so pages quote it as the FAQ's claim and give the verified $5.99.
- mass.gov 403s to curl; WebFetch works. comptroller.texas.gov, floridarevenue.com and dor.mo.gov PDFs download with curl.
- Deploy: box git has no push credentials; push via GitHub MCP push_files to main; pages.yml builds gh-pages.

## Done (2026-12-10; live-verified on mailboxatlas.com, no banned text)
- [x] /virtual-mailbox-certified-mail/ (queue #81 + #82). USPS accountable-mail FAQ, Certified Mail basics, postage-due FAQ, DMM 508.1.1.3/1.1.7/1.1.8/1.8; USGM registered-vs-certified blog ("at no extra charge"), TMB terms + shipping-carriers KB (no outbound Certified), VPM help 171/31/362/284 ($5 + postage + 5%), Stable terms (employee present). iPostal1/Anytime: no policy on pages checked (dash).
- [x] /deceased-relative-mail-virtual-mailbox/ (queue #80). usps.com mail-for-deceased, DMM 508.1.8 (no 1583 = return endorsement), USGM recipient help (deceased steps), VPM help 101 + 284 (20 free removals/yr, $5 after), TMB terms.
- [x] /absentee-ballot-virtual-mailbox/ (queue #79). Stable scan notice, VPM terms (no ballot scans), TMB voting KB; Texas Elec. Code 86.003 (absent from county = address outside county), Fla. Stat. 101.62 (2026; written request for other address), SD SOS absentee page (CMRA address = federal voter).
- [x] /service-of-process-virtual-mailbox/ (queue #98). Cal. BPC 17538.5(d) (CMRA agent for service, 48 h / 5 days / 10 days), CCP 415.20(c) both versions (new one operative Jan 1, 2027), Fla. Stat. 48.031(6) (2026), VPM terms + registered agent page.
- [x] /health-insurance-marketplace-address-virtual-mailbox/ (queue #100). HealthCare.gov application checklist PDF, eligibility and SEP pages, CMS "Reporting a Move" module, 45 CFR 155.305(a)(3) via eCFR (WebFetch; the eCFR API returned no text).
- [~] Queue #77 skipped (see item). #82 merged into #81. #96 was already live from 2026-12-09.
- Also: homepage cards for all five; More links from return-package, packages, cancel, Social Security/Medicare, voter registration, RVers, jury summons and LLC pages.

## Data notes (2026-12-10)
- ipostal1.com/faq and travelingmailbox.com terms return 403 to curl; WebFetch works. leginfo.legislature.ca.gov returns 403 to curl; WebFetch works (use codes_displayText for sections with two versions).
- statutes.capitol.texas.gov is a JS app for curl; WebFetch returns the full chapter text.
- No provider other than Virtual Post Mail publishes a postage-due fee (checked USGM, TMB, Stable, Anytime FAQ).

## Buyer-intent first (added 2026-12-07)

Do these before every other open item, top to bottom. Why: the Nov 30 to Dec 6 clicks came from /virtual-mailbox-addresses/hawaii/, /virtual-mailbox-drivers-license/ and /virtual-mailbox-from-abroad/, and over the last 28 days /anytime-mailbox-pricing/ had 1,065 impressions at position 14 with 0 clicks (queries like "anytimemailbox deals", "anytimemailbox bargain", "anytimemailbox cheap", "anytimemailbox price drop", "anytime mailbox discounts"). State address pages also earn clicks (Colorado, Delaware, New Hampshire, New York, South Carolina, Virginia). Lean toward "best X", "X vs Y", pricing and "cheapest" pages with our approved programs.
Quality beats count: every price from the provider's own page that night; skip anything that can't be sourced. Never invent a coupon, discount or deal. If a provider publishes no promo, say so.
Approved programs (ids and tracking in src/components/Aff.astro): US Global Mail (usglobalmail), Virtual Post Mail (virtualpostmail), Traveling Mailbox (travelingmailbox), Opus Virtual Offices (opus), BlueNotary (bluenotary), Notarize/Proof (notarize). Use them only where they genuinely answer the reader's question.

B1. Fix /anytime-mailbox-pricing/ click-through (update, not a new page): rewrite the title and description around "cheapest Anytime Mailbox locations and real prices", add a short "Are there Anytime Mailbox coupons or deals?" answer from Anytime Mailbox's own site (no invented codes), a "cheapest locations right now" table from the location data we already have, and a "flat-price alternatives" row set (US Global Mail, Traveling Mailbox, Virtual Post Mail) with affiliate links.
B2. ~~US Global Mail pricing explained: plans, what each includes, forwarding, check deposit and storage fees, from usglobalmail.com pricing/FAQ pages. Affiliate link. (No USGM pricing page exists yet.)~~ DONE 2026-12-07 (/us-global-mail-pricing/)
B3. ~~Virtual Post Mail vs Traveling Mailbox: price, scans included, check deposit, registered agent, Form 1583 handling. Both affiliates. ("X vs Y")~~ DONE 2026-12-07 (/virtual-post-mail-vs-traveling-mailbox/)
B4. ~~US Global Mail vs Virtual Post Mail: same columns. Both affiliates. ("X vs Y"; check overlap with /us-global-mail-vs-traveling-mailbox/ and /virtual-post-mail-pricing/)~~ DONE 2026-12-07 (/us-global-mail-vs-virtual-post-mail/)
B5. Opus "need a phone line too?" block on more state address pages, like the Hawaii one added 2026-12-07: add it only to states where Opus's own state page lists locations (verify each state on opusvirtualoffices.com/virtual-office/<state>/), starting with the states that get clicks or impressions (New York, Colorado, Delaware, Virginia, South Carolina, New Hampshire). Store verified Opus cities per state in data, not hand-typed per page. Update, not new pages.
B6. ~~Earth Class Mail (now VirtualMail by LegalZoom) alternatives: cheaper options compared, from each provider's pricing page. /earth-class-mail-pricing/ has 122 impressions at position 32; cross-link it and update its naming to VirtualMail where the official site now uses it. Affiliate links for USGM, Traveling Mailbox and Virtual Post Mail.~~ DONE 2026-12-07 (/earth-class-mail-alternatives/)
B7. ~~Best virtual mailbox for a small business: one decision table (monthly price, check deposit, registered agent, phone/receptionist, real street address vs PMB) covering USGM, Traveling Mailbox, Virtual Post Mail, Opus, iPostal1, Anytime Mailbox. Link to /virtual-mailbox-pricing-comparison/ and the chooser; skip if it would just repeat them. ("best X")~~ DONE 2026-12-07 (/best-virtual-mailbox-for-small-business/)
B8. ~~Anytime Mailbox vs US Global Mail: location-set vs flat pricing, fees, check deposit. USGM affiliate. ("X vs Y"; /cheapest-virtual-mailbox/ has 172 impressions at position 34, cross-link it)~~ DONE 2026-12-08 (/anytime-mailbox-vs-us-global-mail/)
B9. Non-U.S. founders: a U.S. business address and phone for a U.S. LLC run from abroad (Form 1583 from abroad, LLC address rules, virtual office vs mailbox), built from the from-abroad and LLC pages' official sources plus Opus/USGM provider pages. Must answer a distinct question; otherwise update /virtual-mailbox-from-abroad/ instead.
B10. Then the driver's-license-style "can I use a mailbox address for X?" items already queued, which match a page that gets clicks: #85 professional license renewals, #86 car insurance garaging address, #88 sales-tax permit address, #84 jury summons (official sources only, as each item says).

## Do next first (added 2026-12-05 from Search Console, last 28 days)

Do these before the remaining open numbered items.

- ~~Update /virtual-mailbox-for-llc/ to include Opus Virtual Offices (tracking href already in Aff.astro) and the other approved affiliates, wherever a virtual office or mailbox is a fit for an LLC mailing address. Not a new page; the LLC guide already exists (item 4).~~ DONE 2026-12-06
- ~~Cape Cod / Massachusetts region page: cheapest and available virtual mailbox addresses on Cape Cod and nearby MA towns, from provider location pages. Distinct from the statewide Anytime Mailbox listing at /virtual-mailbox-addresses/massachusetts/. (GSC: "virtual mailboxes cape cod" 40 impressions)~~ DONE 2026-12-06 (/virtual-mailbox-cape-cod/)

Skipped as duplicates: /virtual-mailbox-for-llc/ is already live; Massachusetts, Minnesota, Idaho and Wyoming already have /virtual-mailbox-addresses/{state}/ pages (Wyoming is also in /cheapest-virtual-mailbox-by-state/; item 19 merged DE/WY there; item 20 says do not build separate state pages).

## Next (ranked)
1. ~~iPostal1 vs Anytime Mailbox~~ DONE 2026-11-20 (both from $9.99; location-set pricing)
2. ~~iPostal1 pricing explained~~ DONE 2026-11-20: what the $9.99 plan includes, by location
3. ~~Anytime Mailbox pricing~~ DONE 2026-11-20: why it ranges from $4.99 to $50
4. ~~Best virtual mailbox for an LLC~~ DONE 2026-11-20 (address use for state filing, bank, IRS)
5. ~~Virtual mailbox that doesn't require notarization~~ SKIPPED (duplicate of Form 1583 page) (Traveling Mailbox, Stable, USGM, ECM self-verify)
6. ~~Earth Class Mail (LegalZoom Virtual Mail) pricing and what changed~~ DONE 2026-11-21
7. ~~Stable vs Earth Class Mail for startups~~ DONE 2026-11-21
8. ~~US Global Mail vs Traveling Mailbox~~ DONE 2026-11-21
9. ~~Virtual mailbox with free check deposit~~ DONE 2026-11-20 (USGM free, Stable $3, TMB $4.95, ECM $39/mo)
10. ~~Best virtual mailbox for RVers and full-time travelers~~ DONE 2026-11-21 (/virtual-mailbox-for-rvers/)
11. ~~Virtual mailbox for digital nomads / expats living abroad (Form 1583 without a US address)~~ DONE 2026-11-21 (/virtual-mailbox-from-abroad/)
12. ~~Can I use a virtual mailbox for my bank account?~~ DONE 2026-11-22 (/virtual-mailbox-for-bank-account/)
13. ~~Virtual address vs registered agent~~ SKIPPED 2026-11-22 (near-duplicate of /virtual-mailbox-for-llc/; VPM row added there)
14. ~~Virtual mailbox vs USPS P.O. Box~~ DONE 2026-11-22 (/virtual-mailbox-vs-po-box/)
15. ~~PostScan Mail pricing~~ DONE 2026-11-22 (/postscan-mail-pricing/)
16. ~~Traveling Mailbox pricing~~ DONE 2026-11-22 (/traveling-mailbox-pricing/)
17. ~~Cheapest virtual mailbox in Texas~~ DONE 2026-11-23 (merged into /cheapest-virtual-mailbox-by-state/)
18. ~~Cheapest virtual mailbox in Florida~~ DONE 2026-11-23 (merged into /cheapest-virtual-mailbox-by-state/)
19. ~~Cheapest virtual mailbox in Delaware / Wyoming~~ DONE 2026-11-23 (merged into /cheapest-virtual-mailbox-by-state/)
20. ~~Cheapest virtual mailbox in California / New York~~ DONE 2026-11-23 (merged into /cheapest-virtual-mailbox-by-state/); do not build separate state pages
21. ~~Opus Virtual Offices vs Davinci Virtual~~ DONE 2026-11-23 (/opus-virtual-offices-vs-davinci/)
22. ~~Virtual office vs virtual mailbox~~ DONE 2026-11-23 (/virtual-office-vs-virtual-mailbox/)
23. ~~Mail forwarding cost comparison~~ DONE 2026-11-23 (/virtual-mailbox-forwarding-fees/)
24. ~~Package forwarding and storage fees compared~~ DONE 2026-11-23 (merged into /virtual-mailbox-storage-fees/ and /virtual-mailbox-forwarding-fees/)
25. ~~Virtual mailbox with HIPAA compliance~~ DONE 2026-11-24 (/hipaa-compliant-virtual-mailbox/)
26. ~~How long virtual mailboxes keep your physical mail~~ DONE 2026-11-23 (/virtual-mailbox-storage-fees/)
27. ~~Virtual mailbox junk-mail rules~~ DONE 2026-11-24 (/virtual-mailbox-junk-mail/)
28. ~~How to change your address to a virtual mailbox~~ DONE 2026-11-24 (/change-address-to-virtual-mailbox/)
29. ~~Form 1583 for a business~~ DONE 2026-11-24 (/form-1583-for-business/)
30. ~~Form 1583 rejected: common reasons and fixes~~ DONE 2026-11-24 (/form-1583-rejected/)
31. ~~Virtual mailbox for Amazon seller / Stripe verification~~ DONE 2026-11-27 (/virtual-mailbox-address-stripe-amazon/)
32. ~~Virtual Post Mail pricing~~ DONE 2026-11-22 (/virtual-post-mail-pricing/)
33. ~~iPostal1 vs Traveling Mailbox~~ DONE 2026-11-25 (/ipostal1-vs-traveling-mailbox/)
34. ~~Anytime Mailbox vs PostScan Mail~~ DONE 2026-11-25 (/anytime-mailbox-vs-postscan-mail/)
35. ~~How to cancel a virtual mailbox and what happens to mail after~~ DONE 2026-11-25 (/cancel-virtual-mailbox/, merged with #48) (note: /virtual-mailbox-storage-fees/ has a short "When you cancel" section with DMM 508.1.8; build this as the full provider-by-provider cancellation guide, merge with #48)
36. Virtual mailbox for a nonprofit or church (DEFERRED 2026-11-27: needs a distinct official source, e.g. IRS 1023/990 address instructions; otherwise near-duplicate of the LLC page)
37. ~~Can I use a virtual mailbox address on my driver's license?~~ DONE 2026-11-27 (/virtual-mailbox-drivers-license/, merged with #41 and #43)
38. ~~How to write a virtual mailbox address correctly~~ DONE 2026-11-25 (/how-to-write-virtual-mailbox-address/) (PMB vs # vs Suite, USPS addressing rules)
39. Does a virtual mailbox address change your state tax residency? (official state residency/domicile guidance only) (DEFERRED 2026-11-27)
40. ~~Earth Class Mail check deposit subscription vs per-check~~ MERGED into /earth-class-mail-pricing/ and /virtual-mailbox-check-deposit-fees/ (2026-11-21); do not build separately
41. ~~South Dakota mail-forwarding addresses for full-timers~~ MERGED 2026-11-27 into /virtual-mailbox-drivers-license/ (and /virtual-mailbox-for-rvers/)
42. ~~USPS Premium Forwarding vs a virtual mailbox~~ SKIPPED 2026-11-25 (covered by /virtual-mailbox-for-rvers/ and /virtual-mailbox-forwarding-fees/) for a 3-to-12-month trip: cost by trip length (usps.com PFS fees vs provider plans)
43. ~~Texas and Florida driver's license rules for PMB addresses~~ MERGED 2026-11-27 into /virtual-mailbox-drivers-license/
44. ~~LegalZoom Virtual Mail vs Stable registered agent + mailbox bundles~~ SKIPPED 2026-11-27 (near-duplicate of /virtual-mailbox-for-llc/; LegalZoom RA price still not on its own page)
45. ~~iPostal1 registered agent vs Stable vs VPM~~ SKIPPED 2026-11-27 (near-duplicate of /virtual-mailbox-for-llc/ table and "one bill" section)
46. ~~TruLease vs a coworking membership for a business bank address~~ DONE 2026-12-04 (/virtual-post-mail-trulease/, VPM pages only)
47. ~~Virtual mailbox for receiving debit and credit cards~~ DONE 2026-12-05 (/virtual-mailbox-debit-credit-cards/)
48. ~~Mail storage after cancellation~~ DONE 2026-11-25 (merged into /cancel-virtual-mailbox/): what each provider does for 6 months (CMRA rule, provider FAQs)
49. ~~Virtual mailbox with in-person pickup~~ DONE 2026-11-25 (/virtual-mailbox-in-person-pickup/): which providers allow it, pickup fees, and ID rules (provider pages only)
50. ~~Extra recipients and business names on a virtual mailbox~~ SKIPPED 2026-11-25 (covered by /form-1583-for-business/): included names and per-name fees by provider (each name needs its own Form 1583)
51. ~~Can I use a virtual mailbox for a Google Business Profile?~~ DONE 2026-11-27 (/virtual-mailbox-google-business-profile/)
52. ~~Receiving Amazon, UPS and FedEx packages at a virtual mailbox~~ DONE 2026-11-27 (/virtual-mailbox-packages/)
53. ~~Can I register to vote or get jury mail at a virtual mailbox address?~~ DONE 2026-12-04 (/virtual-mailbox-voter-registration/; federal form, TX, SD)
54. ~~Monthly vs annual billing~~ DONE 2026-11-27 (/virtual-mailbox-annual-vs-monthly/)
55. ~~Refund windows and money-back guarantees by provider~~ SKIPPED 2026-12-04 (near-duplicate of /virtual-mailbox-annual-vs-monthly/ refund table and /cancel-virtual-mailbox/ refund list)
56. ~~How long Form 1583 approval takes at each provider~~ DONE 2026-12-04 (/virtual-mailbox-setup-time/)
57. ~~Shopping U.S. stores from abroad: international package forwarding fees and consolidation by provider (USGM, iPostal1, TMB, Stable)~~ DONE 2026-11-28 (/shop-us-stores-from-abroad/)
58. ~~Virtual mailbox for a trust or estate: Form 1583 for trust names and what providers require (PS 1583, USGM trust-name rules)~~ SKIPPED 2026-12-05 (near-duplicate of /form-1583-for-business/; USGM trust-name facts noted in Done 2026-12-05)
59. Using a virtual mailbox address on a DBA / assumed-name filing (official state or county DBA filing instructions; pick 3 states with clear published address rules) (PASSED OVER 2026-12-05: needs 3 states' official DBA filing address rules)
60. Virtual mailbox for landlords and property managers: receiving rent checks and tenant notices (USGM property-management page, check-deposit rules by provider) (PASSED OVER 2026-12-05: overlaps check-deposit page; needs a distinct official source)
61. ~~Who opens your mail? Mail-scanning security and privacy by provider (USGM SOC 2/compliance page, VPM security, PostScan security, TMB security pages only)~~ DONE 2026-11-28 (/virtual-mailbox-security-privacy/)
62. ~~Can I use a virtual mailbox as the mailing address on a U.S. passport application or renewal? (travel.state.gov DS-11/DS-82 instructions only)~~ DONE 2026-11-28 (/virtual-mailbox-passport-application/)
63. ~~Virtual mailbox for military families and PCS moves (TMB military discount, provider pages; USPS military mail pages)~~ DONE 2026-12-05 (/virtual-mailbox-military-pcs/)
64. ~~What happens if your virtual mailbox location closes or you switch locations (USGM change-address article, VPM changing-locations article 196, DMM 508.1.8 termination rules)~~ DONE 2026-11-28 (/switch-virtual-mailbox-location/)
65. ~~Mail shredding fees and policies by provider (TMB free shredding, iPostal1 shred orders, PostScan $1/item, PhysicalAddress free shredding)~~ DONE 2026-11-28 (/virtual-mailbox-mail-shredding/)
66. ~~Virtual mailbox plans with a phone number or fax: what iPostal1's phone/fax plans add and cost vs mailbox-only plans (provider pages only)~~ SKIPPED 2026-12-06 (near-duplicate of /virtual-office-vs-virtual-mailbox/ and /ipostal1-pricing/)
67. ~~Can you register a car at a virtual mailbox address?~~ DONE 2026-12-04 (/virtual-mailbox-vehicle-registration/; TX and SD only, FL not covered)
68. Auto open-and-scan settings: which providers open every letter automatically vs only on request, and how to turn it off (TMB, Stable, USGM, VPM provider pages) (DEFERRED 2026-12-04: need plan-level auto-scan sources; USGM pricing table columns not in static text)
69. ~~Virtual mailbox free trials and money-back windows at signup (USGM Freemium 30-day plan, provider pages only; do not duplicate the refund list on /cancel-virtual-mailbox/)~~ SKIPPED 2026-12-06 (near-duplicate of refund tables on /virtual-mailbox-annual-vs-monthly/ and /cancel-virtual-mailbox/)
70. ~~Using a virtual mailbox as the return or business address for Etsy, eBay or Shopify sellers~~ DONE 2026-12-04 (/virtual-mailbox-etsy-ebay-shopify/)
71. ~~W-9 and 1099 address: can a freelancer put a virtual mailbox on Form W-9, and where 1099s get mailed (IRS W-9 instructions, IRS 1099 pages only)~~ DONE 2026-12-05 (/virtual-mailbox-address-w9-1099/)
72. ~~Receiving IRS refund checks and IRS notices at a virtual mailbox (IRS address-change and refund pages; Treasury check rules; provider check-handling pages)~~ DONE 2026-12-06 (/irs-refund-check-notices-virtual-mailbox/)
73. ~~Social Security and Medicare mail at a virtual mailbox: SSA mailing vs residential address rules (ssa.gov pages only)~~ DONE 2026-12-06 (/social-security-medicare-mail-virtual-mailbox/)
74. ~~USCIS mail at a virtual mailbox: AR-11 change of address, mailing vs physical address on USCIS forms ("in care of") (uscis.gov pages only)~~ DONE 2026-12-05 (/virtual-mailbox-uscis-address/)
75. ~~USPS Hold Mail vs a virtual mailbox for a 1-to-4-week trip (usps.com Hold Mail page: 3-30 days; provider plan prices; distinct from the skipped PFS item #42)~~ DONE 2026-12-05 (/usps-hold-mail-vs-virtual-mailbox/)
76. ~~Receiving prescription medication at a virtual mailbox (USPS Publication 52 rules on mailing medications; provider pages on medication, perishables and temperature-sensitive packages)~~ DONE 2026-12-06 (/virtual-mailbox-prescription-medication/)
77. Keeping a U.S. mailing address while studying abroad: FAFSA/student aid and U.S. bank mail (studentaid.gov address guidance; provider international-forwarding pages) (SKIPPED 2026-12-10: studentaid.gov help pages render only via JavaScript and returned no text; the FSA Handbook alone says just "permanent mailing address", too thin. Retry only if studentaid.gov guidance can be captured.)
78. ~~Informed Delivery vs a virtual mailbox: what USPS's free daily scans show (outside of letters only) and what a mailbox adds (usps.com Informed Delivery pages; provider scan features)~~ DONE 2026-12-06 (/informed-delivery-vs-virtual-mailbox/)
79. ~~Absentee and mail-in ballots at a virtual mailbox: scanning bans (Stable scan-notice article says ballots stay sealed) and state election-office rules on where ballots can be mailed (official state pages only; distinct from /virtual-mailbox-voter-registration/)~~ DONE 2026-12-10 (/absentee-ballot-virtual-mailbox/)
80. ~~Handling a deceased relative's mail with a virtual mailbox: USPS "Mail for the Deceased" rules and what providers require to add or remove a recipient (usps.com, provider recipient articles)~~ DONE 2026-12-10 (/deceased-relative-mail-virtual-mailbox/)
81. ~~Certified mail and signature-required letters at a virtual mailbox: who signs, and fees by provider (USPS Certified Mail page; provider help pages)~~ DONE 2026-12-10 (/virtual-mailbox-certified-mail/, merged with #82)
82. ~~Postage-due and short-paid mail at a virtual mailbox: provider handling fees (VPM $5 + postage + 5%, others from their own pages)~~ DONE 2026-12-10 (merged into /virtual-mailbox-certified-mail/: only Virtual Post Mail publishes a postage-due fee, too thin for its own page)
83. ~~Returning packages from a virtual mailbox: return-label and handling fees by provider (VPM $5 first 2 / $10 after per billing cycle; USGM, TMB, iPostal1 pages)~~ DONE 2026-12-09 (/return-package-virtual-mailbox/)
84. ~~Jury summons and court mail at a virtual mailbox: what state court jury pages say about mailing vs residence addresses (official court pages only; pick states with explicit rules)~~ DONE 2026-12-09 (/jury-summons-virtual-mailbox/)
85. ~~Professional license renewals at a virtual mailbox: what state licensing boards say about mailing vs public address of record (official board pages only; pick boards with explicit PMB/address rules)~~ DONE 2026-12-09 (/professional-license-virtual-mailbox-address/)
86. ~~Car insurance garaging address vs a virtual mailbox mailing address (state insurance department consumer pages only)~~ DONE 2026-12-08 (/virtual-mailbox-car-insurance-garaging-address/)
87. ~~SNAP and Medicaid mail at a virtual mailbox: state agency rules on mailing vs residential address (official state agency pages; distinct from the SSA page)~~ DONE 2026-12-11 (/snap-medicaid-mail-virtual-mailbox/; 7 CFR 273.3, 42 CFR 435.403, Texas Works A-710 + B-222)
88. ~~Sales-tax permit and state business-tax registration: can the business address be a virtual mailbox? (state revenue department registration instructions; pick 3 states with explicit rules)~~ DONE 2026-12-08 (/sales-tax-permit-virtual-mailbox-address/)
89. ~~International letters and customs duties on packages sent to a U.S. virtual mailbox (CBP pages on duties for imports; provider customs-handling help pages)~~ DONE 2026-12-11 (/international-package-customs-virtual-mailbox/; inbound to the U.S.: CBP e-commerce FAQ, CBP gifts, Fed. Reg. 2026-10-22; iPostal1 import refusal, TMB terms, VPM 129)
90. ~~Anytime Mailbox vs Traveling Mailbox: per-location pricing vs one flat $15 plan, scans, forwarding and check fees (both providers' own pages; Traveling Mailbox affiliate)~~ DONE 2026-12-08 (/anytime-mailbox-vs-traveling-mailbox/)
91. ~~Opus business address vs iPostal1 virtual business address: staffed office suite ($59) vs mail-center address ($14.99+), registered agent and phone add-ons (both providers' own pages; Opus affiliate)~~ DONE 2026-12-08 (/opus-vs-ipostal1-business-address/)
92. ~~Business license (city or county) at a virtual mailbox: what city business-tax / license applications say about business location vs mailing address (official city pages only; pick 3 cities with explicit rules; distinct from the state sales-tax page)~~ DONE 2026-12-12 (/city-business-license-virtual-mailbox-address/)
93. ~~Foreign LLC registration (doing business in a second state): principal office vs mailing address rules on the foreign-qualification form (official SOS forms; pick 3 states)~~ DONE 2026-12-09 (/foreign-llc-registration-virtual-mailbox/)
94. ~~Unemployment benefits mail at a virtual mailbox: state workforce agency rules on mailing vs residential address (official state UI pages; pick states with explicit rules)~~ DONE 2026-12-12 (/unemployment-benefits-virtual-mailbox-address/)
95. ~~Anytime Mailbox vs Virtual Post Mail: per-location plans vs $20 flat plan, scans, check deposits, registered agent (both providers' own pages; VPM affiliate)~~ DONE 2026-12-09 (/anytime-mailbox-vs-virtual-post-mail/)
96. ~~US Global Mail vs iPostal1: one company-run price list ($25, or $21 annually) vs 4,250+ mail-center locations from $9.99, scans, check deposit, storage (both providers' own pages; USGM affiliate; distinct from /ipostal1-vs-anytime-mailbox/)~~ DONE 2026-12-09 (/us-global-mail-vs-ipostal1/)
97. ~~Registered agent bundled with a virtual mailbox: Virtual Post Mail (free in CA, NV, DE, FL, TX) vs iPostal1 ($99/yr) vs Opus ($10/mo add-on) vs standalone, state by state (each provider's own RA pages; VPM and Opus affiliates; check overlap with /virtual-mailbox-for-llc/ and /foreign-llc-registration-virtual-mailbox/)~~ SKIPPED 2026-12-11 (near-duplicate of /virtual-mailbox-for-llc/ registered-agent table and /best-virtual-mailbox-for-small-business/ RA column; same reason as #45)
98. ~~Service of process (court papers) at a virtual mailbox: state civil procedure rules on substituted service at a private mailbox (e.g. California CCP 415.20(c); official legislature pages only; pick states with explicit CMRA/PMB language; distinct from the jury page)~~ DONE 2026-12-10 (/service-of-process-virtual-mailbox/; CA BPC 17538.5 + CCP 415.20(c), FL 48.031(6))
99. ~~Hunting and fishing license residency with a mailbox address: what state wildlife agencies require to prove residency (official agency pages; South Dakota, Texas, Florida first, matching the RVer domicile states)~~ DONE 2026-12-11 (/hunting-fishing-license-residency-mailbox-address/; SD GFP, TPWD, FWC)
100. ~~Health insurance marketplace address: home address vs mailing address on HealthCare.gov and state exchanges, and why a mailbox address affects plan area (healthcare.gov and state exchange pages only)~~ DONE 2026-12-10 (/health-insurance-marketplace-address-virtual-mailbox/)
101. ~~Mail for a trust or an estate at a virtual mailbox: how providers list a trust name on Form 1583 and what documents they ask for (USGM "Businesses, LLCs and trusts" help, VPM recipients, PS 1583 instructions; distinct from /deceased-relative-mail-virtual-mailbox/)~~ SKIPPED 2026-12-11 (near-duplicate of #58, already skipped as covered by /form-1583-for-business/)
102. ~~USPS Premium Forwarding Service vs a virtual mailbox: weekly PFS shipments and the enrollment fee vs scan-and-forward plans (usps.com PFS page, DMM 507; provider forwarding pages; distinct from /usps-hold-mail-vs-virtual-mailbox/)~~ SKIPPED 2026-12-12: near-duplicate of /virtual-mailbox-for-rvers/, which already compares PFS-Residential fees and yearly cost with a virtual mailbox; add PFS change/cancel deadlines there if needed
103. ~~Adding family members, employees or a business partner as recipients: per-recipient fees and Form 1583 rules by provider (USGM add-recipients help, VPM recipient pricing, TMB, iPostal1, Anytime renter FAQ)~~ SKIPPED 2026-12-11 (near-duplicate of #50, already skipped as covered by /form-1583-for-business/)
104. ~~Firearms, ammunition and other restricted items shipped to a virtual mailbox: USPS mailability rules (Publication 52) and each provider's prohibited-items list~~ DONE 2026-12-11 (/virtual-mailbox-firearms-ammunition/; Pub 52 341/432/433/442, usps.com restrictions, iPostal1, USGM, TMB, VPM)
105. ~~Commercial driver's license (CDL) and truckers: residence vs mailing address rules for CDL holders on the road (official state DMV/DPS CDL pages and FMCSA; distinct from /virtual-mailbox-drivers-license/)~~ DONE 2026-12-12 (/cdl-truck-driver-virtual-mailbox-address/)
106. ~~Snowbirds splitting the year between two states: which address goes on what, and Florida's declaration of domicile (official state domicile pages; distinct from /virtual-mailbox-for-rvers/)~~ DONE 2026-12-11 (/snowbird-two-state-address-virtual-mailbox/; Fla. Stat. 222.17, NY DTF nonresident FAQ, USPS temporary COA)
107. ~~Cash, gift cards and credit cards arriving at a virtual mailbox: what providers won't scan and how they handle them (Stable scan notice, VPM terms currency clause, USGM and TMB help pages)~~ DONE 2026-12-12 (/cash-gift-cards-virtual-mailbox/; credit cards left to /virtual-mailbox-debit-credit-cards/)
108. ~~Magazines, newspapers and catalogs at a virtual mailbox: do subscriptions count toward limits and can they be scanned (VPM terms "will not be scanned" list, provider plan pages; distinct from /virtual-mailbox-junk-mail/)~~ DONE 2026-12-12 (/magazines-catalogs-virtual-mailbox/)
109. ~~State Address Confidentiality Programs vs a virtual mailbox: who qualifies for a substitute address and where each is accepted (official state ACP pages, e.g. South Dakota SOS; pick 3 states)~~ DONE 2026-12-13 (/address-confidentiality-program-vs-virtual-mailbox/)
110. ~~FCC amateur radio and other FCC licenses at a mailbox address: the 47 CFR 97.23 mailing-address rule and what FCC ULS/CORES accept (fcc.gov and eCFR only)~~ DONE 2026-12-13 (/fcc-amateur-radio-license-mailbox-address/)
111. ~~Aircraft registration with a mailbox address: FAA registry rules when a PO box or mail drop is used (14 CFR part 47, faa.gov registry pages only)~~ DONE 2026-12-13 (/faa-aircraft-pilot-registration-mailbox-address/)
112. ~~Boat registration and USCG vessel documentation with a mailbox address (USCG NVDC forms/instructions; one or two state boating agencies with explicit address rules)~~ DONE 2026-12-13 (/boat-registration-vessel-documentation-mailbox-address/)
113. ~~State ID with no fixed address: what DMVs accept from people experiencing homelessness vs a virtual mailbox (official DMV pages, e.g. Texas DPS, California DMV; distinct from /virtual-mailbox-drivers-license/)~~ DONE 2026-12-13 (/state-id-no-fixed-address-vs-virtual-mailbox/)
114. Concealed-carry / license-to-carry permits with a mailbox address: residential vs mailing address on the application (official state agency pages; pick 3 states)
115. ~~Global Entry / TSA PreCheck / NEXUS applications with a mailbox address: residential vs mailing address and where the card is mailed (cbp.gov Trusted Traveler and tsa.gov pages only)~~ DONE 2026-12-14 (/global-entry-tsa-precheck-mailbox-address/)
116. ~~Selective Service registration and address changes with a virtual mailbox (sss.gov registration and change-of-address pages only)~~ DONE 2026-12-14 (/selective-service-registration-mailbox-address/)
117. Notary public commission applications with a mailbox address: residence vs business vs mailing address (official secretary of state notary pages; pick 3 states with explicit rules)
118. ~~VA benefits mail at a virtual mailbox: changing your address with VA and what VA mails (va.gov change-of-address and benefits pages only)~~ DONE 2026-12-14 (/va-benefits-mail-virtual-mailbox/)
119. Small claims court with a mailbox address: what the plaintiff and defendant address fields require (official state court self-help forms; pick 3 states)
120. ~~Trademark applications with a mailbox address: USPTO's domicile-address rule vs the public mailing address, and when a PMB or virtual mailbox is refused (uspto.gov and 37 CFR 2.189 only)~~ DONE 2026-12-14 (/trademark-application-mailbox-address/)
121. ~~SAM.gov registration for federal contractors with a mailbox address: physical address vs mailing address rules (sam.gov / GSA help pages only)~~ DONE 2026-12-14 (/sam-gov-registration-virtual-mailbox-address/)
122. ~~DEA registration and a mailbox address: why the registered location must be where controlled substances are kept (21 CFR 1301.12, deadiversion.usdoj.gov only)~~ DONE 2026-12-15 (/dea-registration-mailbox-address/)
123. ~~Medicare provider enrollment (CMS-855) practice location: why P.O. boxes and mail drops are rejected, and where a mailing address is allowed (cms.gov and 42 CFR 424 only)~~ DONE 2026-12-15 (/medicare-enrollment-practice-location-mailbox-address/)
124. Child support payments and notices at a virtual mailbox: changing your address with the state agency and how payments are sent (federal OCSS plus 2 state child support agency pages)
125. ~~USDOT number / MCS-150 with a mailbox address: principal place of business vs mailing address for motor carriers (fmcsa.dot.gov and 49 CFR 390 only; distinct from the CDL driver page)~~ DONE 2026-12-16 (/usdot-mcs-150-mailbox-address/)
126. ~~Patent applications with a mailbox address: inventor residence vs correspondence address on the ADS and oath/declaration (37 CFR 1.63, 1.76, 1.33 and uspto.gov patent pages only; distinct from the trademark domicile page)~~ DONE 2026-12-15 (/patent-application-mailbox-address/)
127. ~~Copyright registration with a mailbox address: what address the Copyright Office puts on the public record and how to keep a home address off it (copyright.gov Compendium and circulars only)~~ DONE 2026-12-15 (/copyright-registration-mailbox-address/)
128. ~~ITIN application (Form W-7) mailing address for non-residents using a U.S. virtual mailbox: foreign address vs mailing address fields and where the ITIN letter goes (irs.gov W-7 instructions only)~~ DONE 2026-12-15 (/itin-w7-mailing-address-virtual-mailbox/)
129. Crypto exchange identity/address verification with a virtual mailbox: what Coinbase and Kraken help pages say about proof of address and P.O. boxes (exchanges' own help pages only; no claims beyond them)
130. State employer registration (unemployment insurance / withholding account) with a mailbox address: business location vs mailing address on 3 states' official registration instructions
131. ~~Domain name WHOIS / registrant address with a virtual mailbox: registrant contact accuracy rules and privacy/proxy services (icann.org registrar agreement and accuracy pages only)~~ DONE 2026-12-16 (/domain-whois-registrant-address-virtual-mailbox/)
132. ~~FinCEN beneficial ownership (BOI) reports and a mailbox address: the residential street address rule for individuals and who still has to file under the current rule (fincen.gov BOI FAQ and 31 CFR 1010.380 only)~~ DONE 2026-12-16 (/fincen-boi-report-mailbox-address/)
133. ~~ATF Federal Firearms License (FFL) premises address vs mailing address (ATF Form 7 instructions and 27 CFR 478 only; distinct from /virtual-mailbox-firearms-ammunition/)~~ DONE 2026-12-16 (/ffl-premises-address-vs-mailing-address/)
134. ~~TTB permits for breweries, wineries and distilleries: premises address vs mailing address with a mailbox (ttb.gov Permits Online help and 27 CFR only)~~ DONE 2026-12-17 (/ttb-permit-premises-address-vs-mailing-address/)
135. ~~Credit report address on file at Equifax, Experian and TransUnion after switching to a virtual mailbox (CFPB and each bureau's own help pages only)~~ DONE 2026-12-16 (/credit-report-address-virtual-mailbox/)
136. ~~CAN-SPAM postal address in marketing emails and newsletters: can it be a P.O. box or a private mailbox? (ftc.gov CAN-SPAM compliance guide and 16 CFR 316 only)~~ DONE 2026-12-17 (/can-spam-postal-address-virtual-mailbox/)
137. D-U-N-S number / Dun & Bradstreet business listing with a virtual mailbox address (dnb.com's own D-U-N-S help pages only; needed for Apple developer and SAM-adjacent signups)
138. ~~CBP Form 5106 importer number with a mailbox address: physical vs mailing address for importers of record (cbp.gov 5106 instructions and 19 CFR 24.5 only)~~ DONE 2026-12-17 (/cbp-form-5106-importer-mailbox-address/)
139. ~~Homestead exemption and a virtual mailbox: property tax mailing address vs the homestead residence (official Florida and Texas state or county appraiser pages only)~~ DONE 2026-12-18 (/homestead-exemption-mailing-address-virtual-mailbox/)
140. ~~FEMA disaster assistance with a mailbox address: damaged-home address vs current mailing address (fema.gov and disasterassistance.gov only)~~ DONE 2026-12-17 (/fema-disaster-assistance-mailbox-address/)
141. ~~App store developer accounts and a public address: what Google Play and Apple show for traders/sellers and whether a mailbox is accepted (Play Console Help and Apple Developer pages only)~~ DONE 2026-12-18 (/app-store-developer-address-virtual-mailbox/)
142. ~~SEVIS U.S. address for F-1/J-1 students: physical address vs mailing address and the 10-day update rule (ICE Study in the States and 8 CFR 214.2 only; distinct from /virtual-mailbox-uscis-address/)~~ DONE 2026-12-17 (/sevis-address-f1-j1-virtual-mailbox/)
143. Unclaimed property claims with a mailbox address: what proof of address state treasurers ask for when your old address is on file (3 states' official unclaimed property pages)
144. ~~Political campaign / FEC committee address (Form 1) with a virtual mailbox or P.O. box: committee mailing address vs custodian/treasurer address (fec.gov Form 1 instructions and 11 CFR 102.2 only)~~ DONE 2026-12-18 (/fec-form-1-committee-address-virtual-mailbox/)
145. ~~FDA food facility or cosmetics registration with a virtual mailbox: physical facility location vs mailing/U.S. agent address (fda.gov registration instructions and 21 CFR 1.232 only)~~ DONE 2026-12-18 (/fda-food-facility-cosmetics-registration-mailbox-address/)
146. ~~SBA loan or 8(a)/HUBZone certification with a virtual mailbox: principal office vs mailing address (sba.gov and 13 CFR 126 only)~~ DONE 2026-12-18 (/sba-loan-hubzone-certification-mailbox-address/)
147. ATF Form 4473 firearm purchase: residence address vs mailing address, and whether a P.O. box is accepted (ATF Form 4473 instructions and 27 CFR 478.124 only; link from /virtual-mailbox-firearms-ammunition/)
148. IRS Identity Protection PIN and IRS online account: which address the IRS uses for IP PIN letters and identity checks (irs.gov IP PIN pages only)
149. USDA organic certification with a virtual mailbox: operation location vs mailing address (USDA AMS organic pages and 7 CFR 205.401 application contents only)
150. EPA pesticide establishment registration: establishment address vs mailing address (epa.gov establishment registration pages and 40 CFR 167 only)
151. USPTO maintenance fee, renewal and courtesy paper notices: which correspondence address they go to (USPTO pages only; link from /trademark-application-mailbox-address/ and /patent-application-mailbox-address/)
152. Nursing, teaching or other professional license renewal notices when you live in another state: residence vs mailing address on renewal (2-3 state licensing board pages only; check overlap with /professional-license-virtual-mailbox-address/)
153. Medicare and Social Security mail for people who travel: mailing address vs residence address on file (medicare.gov and ssa.gov pages only; check overlap with /social-security-medicare-mail-virtual-mailbox/)

## Done (2026-12-11)
- [x] /virtual-mailbox-firearms-ammunition/ (queue #104). Pub 52 341 (ammunition prohibited), 432 (handguns, rifles/shotguns, air guns, parts), 433 (ask ATF), 442 (switchblades); usps.com restrictions page; iPostal1 Do Not Ship list (domestic "Firearms" entry quoted verbatim, international weapons list); USGM cannot-ship article; TMB HAZMAT advisory + restrictions KB; VPM 292 + FAQ (consolidation removes outer packaging). Anytime: not covered (independent locations).
- [x] /international-package-customs-virtual-mailbox/ (queue #89). CBP e-commerce FAQ (last modified Nov 6, 2026: de minimis suspended all modes; $2,500 mail informal entry; only owner/purchaser/broker may file; no release without data/bond; APO/FPO not dutiable), CBP gifts page ($100/day, $200 insular), Fed. Reg. Oct 22, 2026 (mail suspension effective June 24, 2026; exclusions compliance Jan 20, 2027). iPostal1 refuses imports without written authorization; TMB and VPM say they aren't customs brokers. USGM accepts all major carriers (no inbound-duty policy found: dash).
- [x] /snap-medicaid-mail-virtual-mailbox/ (queue #87). eCFR 7 CFR 273.3, 42 CFR 435.403 (versioner API needs --compressed); Texas Works A-710 (403 to curl; WebFetch OK) and B-222 (USPS doesn't forward TANF warrants or Your Texas Benefits Medicaid cards).
- [x] /hunting-fishing-license-residency-mailbox-address/ (queue #99). SD GFP resident page (90 days domicile, 180-day aggregate termination), TPWD purchase requirements (6 months, physical Texas address on documents, in-person ID since Aug 3, 2026), FWC residency page (DHSMV-verified address; declaration of domicile alternate).
- [x] /snowbird-two-state-address-virtual-mailbox/ (queue #106). Fla. Stat. 222.17 (curl OK over https), NY DTF nonresident FAQ (one domicile; certificate of domicile not enough; 184 days + permanent place of abode), USPS COA basics (15 days to 364 days; 185 + 179; 45-day reset) and forward page ($1.25 online fee).
- [~] Skipped #97, #101, #103 as near-duplicates (see items). Also: homepage cards for all five; More links from packages, shop-from-abroad, RVers, Social Security/Medicare, HealthCare.gov, Hold Mail and prescription pages.

## Data notes (2026-12-11)
- pe.usps.com Pub 52 pages and cbp.gov curl fine; atf.gov 403s to curl and WebFetch (not used). ipostal1.com do-not-ship list: WebFetch OK.

## Done (2026-12-12; all five live-verified HTTP 200 on mailboxatlas.com, no banned text)
- [x] /city-business-license-virtual-mailbox-address/ (queue #92). Huntington Beach business license FAQ (P.O. box or PMB only as mailing/service-of-process address), Fullerton PrimeWeb application (no USPS P.O. box or PMB business address), Chula Vista HdL getting-started (no "similar mailbox rental address"; home occupation permit), Albuquerque business registration FAQ (P.O. box mailing only; zoning review).
- [x] /unemployment-benefits-virtual-mailbox-address/ (queue #94). CA EDD DE 1101ID (residence address cannot be a P.O. box), IL IDES CLI001F (residential address required with a P.O. box; reason asked), PA UC-42(I) (residence address required with a PO box).
- [x] /cdl-truck-driver-virtual-mailbox-address/ (queue #105). eCFR 49 CFR 383.5 (State of domicile), 383.23, 383.71 (proof of domicile = residential address document; 30-day transfer; one license), 383.153 (mailing or residential address on CDL; Non-domiciled marking); Texas DPS residency page (CDL applicants still prove residency, 30-day rule waived).
- [x] /cash-gift-cards-virtual-mailbox/ (queue #107). Stable scan notice (cash, credit/debit/prepaid cards not scanned), VPM mailbox terms ("Currency" clause; 60-day storage), USGM terms (decline to process; no liability for cash/gift cards in misassignment) + credit-card scan help, TMB card rescan KB + pricing (postage + $2 per shipment; 30-day hold, $1/envelope/month).
- [x] /magazines-catalogs-virtual-mailbox/ (queue #108). TMB magazines KB (cover only), VPM terms (magazines, books, brochures, catalogs not scanned), Stable scan notice (bound items), USGM terms (Standard Mail incl. catalogues and "non-profit" not scanned), USPS COA basics (Periodicals 60 days; Marketing Mail only with mailer instructions) and forward page.
- [~] Skipped #102 as a near-duplicate of /virtual-mailbox-for-rvers/. Added items 115-119. Also: homepage cards for all five; More links from sales-tax, professional-license, SNAP/Medicaid, Social Security/Medicare, driver's license, RVers, debit/credit cards and junk-mail pages.

## Data notes (2026-12-12)
- usps.com/manage/premium-forwarding-service.htm is a 404; the live PFS page is usps.com/manage/forward-premium.htm (curl OK).
- USGM terms-of-service and support articles curl fine. kb.travelingmailbox.com article pages curl fine (category pages only list titles). travelingmailbox.com/pricing returns a tiny page to curl; WebFetch works.
- City license pages: Huntington Beach, Albuquerque, Fullerton and Chula Vista curl fine; lagunabeachcity.net returns 403 to curl.
- The banned-text grep matches "pending" inside words like "depending"; avoid that word on live pages.

## Done (2026-12-13; live-verified on mailboxatlas.com, no banned text)
- [x] /address-confidentiality-program-vs-virtual-mailbox/ (queue #109). Texas OAG ACP + "Using Your ACP Address" (3-4 day delay, 3-year terms, no packages/magazines/prescriptions, banks not required), CA Safe at Home main/applicants/FAQ (state, county, city agencies and courts must accept; private and federal not required; FAQ says CMRA/virtual mailbox street addresses used for business filings), WA ACP main/qualify/fit pages (RCW 40.24.050, four-year certification, up to 10-day mail delay), 6 CFR 37.17(f).
- [x] /fcc-amateur-radio-license-mailbox-address/ (queue #110). 47 CFR 97.23, 97.21, 1.5, 1.8002(b)(2) (10 business days); FCC amateur change-address page (CORES not linked to ULS); ULS License Manager help ("You may list a PO Box and/or a physical address").
- [x] /faa-aircraft-pilot-registration-mailbox-address/ (queue #111). 14 CFR 47.17 ($5/$5/$2), 47.40 (7 years), 47.45 (30 days; PO box or mailing drop needs physical address), 61.60 (pilot certificates; PO box needs residential address), 48.110 (drones: physical address, mailing address only if no mail at physical); FAA register and change-of-address pages; AC 8050-1 (08-2026) items 9-10.
- [x] /boat-registration-vessel-documentation-mailbox-address/ (queue #112). 46 CFR 67.113 (individual: "any residence"; 30 days), 67.321, 67.119; 33 CFR 174.17/174.19; NVDC Instructions and Forms (WebFetch) and Address Change Sample V1.2 ("physical address is required when using a post office box"; captured via search index because dco.uscg.mil returns 403 to curl); TPWD PWD 143 (principal residence + mailing address; $15 new resident tax; titles print 21 days after processing).
- [x] /state-id-no-fixed-address-vs-virtual-mailbox/ (queue #113). Texas DPS DL-5 (Rev. 06/2023) instructions (notarized provider letter in lieu of two documents; exemptions incl. ACP and homeless youth), CA DMV ID card page (no-fee for McKinney-Vento homeless; card mailed in 3-4 weeks), CA DMV no-fee program page for organizations (DL 933; REAL ID for unhoused), CA residency documents list (shelter letter), 6 CFR 37.11(f)/(h), 37.17(f), USPS PS 1583 ID rule.
- Also: homepage cards for all five; More links from driver's license, security/privacy, vehicle registration, RVers and voter registration pages. Added items 120-125.

## Data notes (2026-12-13)
- eCFR versioner API works with: curl --compressed "https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-N.xml?part=P&section=S" (renderer API returns 302/empty).
- dco.uscg.mil returns 403 to curl (pages and PDFs); WebFetch works for HTML pages only.
- CA DMV no-fee organizations page FAQ swaps DL 933/DL 937 once; the rest of the page and the ID card page say DL 933 = no fee, DL 937 = reduced fee. Page avoids the FAQ wording.
- NVDC's 12/21 FAQ PDF still says 10 days for a managing-owner address change; current 46 CFR 67.113(e) says 30 days (amended Dec 16, 2024). Used eCFR.
- US Global Mail pricing shows $21*/$25* under a Month/Annual toggle; pages link USGM without a price.

## Page ideas from the Search Console CTR audit (2026-12-13; ideas only, not built)
- /virtual-mailbox-near-me/: hub for the "virtual mailbox near me" intent (22 impressions, position about 10, currently landing on /virtual-mailbox-addresses/alabama/ and /georgia/). Links to every state page, with a cheapest-by-state table from the existing location data.
- /anytime-mailbox-price-changes/: dated log of Anytime Mailbox location price changes we have recorded (Arlington VA, La Jolla CA, San Francisco CA, Smyrna DE, Alpharetta GA, Mount Laurel NJ as of 2026-12-09). Targets "anytimemailbox price drop" (66 impressions, position about 9). Only list changes we actually recorded; re-check state pages first.
- /earth-class-mail-reviews/: only if it can be built from public review pages and Earth Class Mail / LegalZoom Virtual Mail's own pages ("earth class mail reviews", 10 impressions). Otherwise fold into /earth-class-mail-alternatives/.

## Done (2026-12-14; live-verified on mailboxatlas.com, no banned text)
- [x] /trademark-application-mailbox-address/ (queue #120). 37 CFR 2.2(o)-(p), 2.32(a)(2), 2.189 (eCFR versioner); TMEP 601.01, 601.01(b), 601.01(c)(i), 601.01(c)(iv)(A), 601.01(d), 601.01(e) (print view); Examination Guide 3-23; DMM 508. Opus/TMB/VPM prices re-read today.
- [x] /sam-gov-registration-virtual-mailbox-address/ (queue #121). FSD KB0058176 (WebFetch; unacceptable physical addresses incl. mailbox rentals, virtual addresses, hired RA addresses; home address of an officer instead), SAM.gov entity checklist PDF (no P.O. box physical address; mailing address may differ; public-view checkbox; "FREE to use"), GSA Stakeholder Forum validation FAQ (virtual office = where books and records are kept).
- [x] /global-entry-tsa-precheck-mailbox-address/ (queue #115). TTP FAQ via WebFetch (curl gets JS shell): Update Mail-to Address online, current address only at enrollment center, proof of residency list, card mailed 8-10 business days to 6-8 weeks, "cannot be forwarded", Card Never Received after 8 weeks, $76.75 PreCheck / $120 Global Entry; TSA PreCheck FAQ (CLEAR, IDEMIA, Telos; KTN 3-5 days, up to 60).
- [x] /selective-service-registration-mailbox-address/ (queue #116). 32 CFR 1615.1(b), 1615.4, 1621.1 (eCFR versioner); sss.gov register (Home address required), FAQ (address-field characters, penalty, embassy), verify/about (10 days until Jan 1 of year you turn 26), Teacher's Guide PDF (card in 4-6 weeks, early registration, DL registration).
- [x] /va-benefits-mail-virtual-mailbox/ (queue #118). VA.gov change-address page (what a profile change updates; home loans, life insurance, FMP separate; CHAMPVA under 18), My HealtheVet on VA.gov (no temporary addresses under Federal EHR), VA Minneapolis (from June 1, 2026; ~two weeks before travel), VA Northern Indiana (residential = catchment area); TMB pricing (10% active duty/veteran discount, WebFetch; curl 403).
- Also: homepage cards for all five; More links from LLC, small business, passport, military PCS, snowbird, voter registration, Etsy/eBay/Shopify and from-abroad pages. Added items 126-130. 114 and 117 (three states each) left queued for a night with more time; not skipped.

## Data notes (2026-12-14)
- Box has no git push credentials (gh not logged in, no helper); pushed main and gh-pages with the GitHub connector's push_files (max 4 $file args per call; run calls one at a time, parallel calls fail "not a fast forward").
- ttp.cbp.dhs.gov/faq and sss.gov/verify/update-info are JS apps for curl; WebFetch works for the TTP FAQ only.
- uspto.gov/trademarks/apply/domicile-address returns 404; use TMEP print view (tmep.uspto.gov/RDMS/TMEP/print?href=TMEP-600d1e21.html&version=current).

## Done (2026-12-15)
- [x] /dea-registration-mailbox-address/ (queue #122). DEA Registration Q&A (PO box/PMB not a registered address; PMB OK for DEA correspondence; home address = controlled premises; separate registration per state; address change; SCRA transfer), 21 CFR 1301.12, 1301.51 (no fee for modification).
- [x] /medicare-enrollment-practice-location-mailbox-address/ (queue #123). CMS-855I (05/23) sections 2D, 4B, 4C, 4D, house-call home address; CMS-855B practice-location wording; 42 CFR 424.516(d) 30/90 days.
- [x] /itin-w7-mailing-address-virtual-mailbox/ (queue #128). Instructions for Form W-7 (Rev. December 2024): line 2 "Don't use a post office box owned and operated by a private firm or company", line 3, c/o caution, documents returned/60 days, 7 or 9-11 weeks, Austin P.O. Box 149342. No affiliate links on this page because the IRS warns against private mailboxes for line 2.
- [x] /patent-application-mailbox-address/ (queue #126). 37 CFR 1.33(a), 1.63(b)(2), 1.76; MPEP 602.08(a) (residence = city and state/country; home, business or post office box OK for mailing address).
- [x] /copyright-registration-mailbox-address/ (queue #127). Copyright Office privacy FAQ, Compendium ch. 600 (claimant address, correspondent and mail-certificate sections), fee schedule ($100 PII removal per record, $60 reconsideration, $45 single / $65 standard).
- Provider prices rechecked Dec 15, 2026: Traveling Mailbox $15 Basic, $4.95 check deposit (WebFetch); Virtual Post Mail $20; US Global Mail Occasional $21 annual / $25 monthly.
- Also: homepage cards for all five; More links from trademark, professional license and from-abroad pages. Added items 131-135. #125 not built (FMCSA 403).

## Done (2026-12-16)
- [x] /credit-report-address-virtual-mailbox/ (queue #135). Experian address article (creditors report any mailing address incl. P.O. boxes; no need to notify with open accounts; 30-45 days; disputes 30, up to 45), Experian dispute form PDF (ID + utility/bank/insurance statement; addresses past two years; no charge), Equifax documents and by-mail pages (P.O. Box 740256), TransUnion editing-personal-information and mail-or-phone pages (WebFetch; curl 403), CFPB dispute page.
- [x] /fincen-boi-report-mailbox-address/ (queue #132). fincen.gov/boi (final rule effective Aug 14, 2026: U.S. companies exempt), BOI FAQ F.8 (no P.O. box), F.11, F.12, F.14, no fee, Form 4022/5102 scam alert; 31 CFR 1010.380 (eCFR versioner 2026-12-15) (a)(1)(i), (b)(1)(i)(C), (b)(1)(ii)(C), (b)(5), (c)(1).
- [x] /domain-whois-registrant-address-virtual-mailbox/ (queue #131). ICANN 2013 RAA 3.7.7.1 (7 days), 3.7.7.2 (15 days), Whois Accuracy Program Spec (UPU format validation, 15-day re-validation), Privacy/Proxy Spec 1.2-1.3; Registration Data Policy (effective Aug 21, 2025) 9.1.4-9.1.6, 9.2.2-9.2.5, 10.1.
- [x] /ffl-premises-address-vs-mailing-address/ (queue #133). 27 CFR 478.11 (business premises), 478.42 (fees), 478.47(b)(5), (c) 60 days, 478.50, 478.52 (Form 5300.38, 30 days). ATF Form 7 item 6 "CANNOT be a P.O. box", item 7 mailing address, CLEO copy and zoning certification: atf.gov returns 403 to curl and WebFetch timed out, so Form 7 wording was captured via the search index of ATF's own PDF (atf.gov/media/22541/download).
- [x] /usdot-mcs-150-mailbox-address/ (queue #125, retried). FMCSA PPOB FAQ (WebFetch works; curl 403), MCS-150 page (URS for new, free online address changes, $80/$300), 49 CFR 390.5T (PPOB, 48 hours), 390.19T (biennial schedule, deactivation). MCS-150 instruction wording for items 3-6 and 8-11 ("may be a P.O. Box") captured via the search index of FMCSA's PDF (direct PDF 403/404).
- Provider prices rechecked Dec 16, 2026: Traveling Mailbox $15 Basic (WebFetch), Virtual Post Mail $20 (curl), US Global Mail Occasional $21 annual / $25 monthly (curl).
- Also: homepage cards for all five; More links from CDL, firearms, foreign LLC, LLC, change-address, bank account, security/privacy and Etsy/eBay/Shopify pages. Added items 136-143. 114, 117, 119 and 124 (multi-state) left queued; 129, 130, 134 still queued.
- Deploy note: pushes go through the GitHub connector (no git credentials on the box); a push to main triggers .github/workflows/pages.yml, which rebuilds and force-orphans gh-pages.

## Done (2026-12-17)
- [x] /can-spam-postal-address-virtual-mailbox/ (queue #136; 16 CFR 316.2(p), 15 U.S.C. 7704, 73 FR 29654, USPS DMM 508)
- [x] /ttb-permit-premises-address-vs-mailing-address/ (queue #134; 27 CFR 19.73, 24.109, 25.62, TTB Form 5120.36 instructions, TTB Permits Online help)
- [x] /cbp-form-5106-importer-mailbox-address/ (queue #138; 19 CFR 24.5, CBP Form 5106 (06/26), CBP 5106 FAQ, CBP returned-mail bond insufficiency policy)
- [x] /fema-disaster-assistance-mailbox-address/ (queue #140; DisasterAssistance.gov damaged dwelling & current mailing address help, FEMA Online Account guide)
- [x] /sevis-address-f1-j1-virtual-mailbox/ (queue #142; 8 CFR 214.2(f)(17) & (f)(12)(ii), 22 CFR 62.10(c)(9), ICE Study in the States Address Standards & student contact guides)

## Done (2026-12-18)
- [x] /app-store-developer-address-virtual-mailbox/ (queue #141; Play Console Help: required account information 13628312, create a payments profile 7161426, trader status declaration 17594752; App Store Connect Help EU DSA trader requirements; Apple Developer Help program enrollment and D-U-N-S Number)
- [x] /fec-form-1-committee-address-virtual-mailbox/ (queue #144; FEC Form 1 revised 03/2022, FEC Form 1 instructions revised 03/22, 11 CFR 102.2)
- [x] /fda-food-facility-cosmetics-registration-mailbox-address/ (queue #145; 21 CFR 1.227, 1.230, 1.231, 1.232, FDA Food Facility Registration User Guide summary of fields, Form FDA 5066 and its instructions page, FDA MoCRA Registration and Listing guidance Dec 2024)
- [x] /sba-loan-hubzone-certification-mailbox-address/ (queue #146; SBA Form 1919 (OMB exp. 6/30/2027), 13 CFR 120.100, 126.103, 126.200, 126.306, 13 CFR part 124 (124.3, 124.401), sba.gov certifications page)
- [x] /homestead-exemption-mailing-address-virtual-mailbox/ (queue #139; Florida DOR Form DR-501 R. 12/26, PT-113 R. 08/25, Texas Comptroller Form 50-114)
- Provider prices checked Dec 18, 2026: Traveling Mailbox Basic $15/month (WebFetch), US Global Mail Occasional $21 annual / $25 monthly (WebFetch), Opus all-inclusive $99/month (WebFetch). Virtual Post Mail's virtual mailbox pricing page now lists Business $65 monthly / $45 billed annually, Premium $150 / $120, Enterprise from $800; the older $20 starting price no longer appears there, so the new pages cite the current VPM prices. Older pages still say "from $20" for VPM and should be reviewed.
- Also: homepage cards for all five; More/Related links from LLC, small business, Etsy/eBay/Shopify, SAM.gov, CBP 5106, driver's license, snowbird, bank account and check deposit pages. Added items 147-153.
