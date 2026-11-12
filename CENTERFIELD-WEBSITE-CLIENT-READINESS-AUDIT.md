# Final Phase 1 verification — 12 November 2026

**Final assessment: Ready to Share for Phase 1 client design review.** This final section supersedes the earlier audit recommendation and issue statuses below. The original audit is retained as a dated baseline; its unresolved-issue wording is historical, not the current status.

## Issues fixed

- Repaired malformed source-data characters with correct UTF-8, preserving ® and ™. Rechecked rendered body text, headings, browser titles and descriptions across all 48 pages at both widths; the final encoding scan found zero repairable malformed sequences.
- Fixed desktop hover/click conflict: mouse hover opens the menu, a subsequent pointer click keeps it open, keyboard activation toggles it, Escape closes, and mobile-width clicks toggle without desktop hover activation. Approved navigation remains Products, Services, Industries, Resources, About.
- All eight homepage category cards now lead to their actual hubs. CenterShield, SaddleTech and Hydrotex images/actions lead to their existing product details. AquaRockBag already linked correctly.
- Added View All Case Studies from the homepage project section. The listing is no longer orphaned and contains all three projects. All captured local destinations resolve to an implemented route or local file. Thank You remains intentionally unlinked while backend delivery is deferred.
- Contact selects the requested product/service automatically, including the AquaRockBag alias without a trademark. All nine products and seven services were checked individually. Unknown/general interests use Other / Not sure and retain enquiry context in the message. Service enquiry links now carry their service context.
- Required fields retain native browser validation. Copy states that this prepares an email through the visitor's email application; feedback explicitly says the enquiry has not been sent. No backend, SMTP or delivery simulation was added.
- Removed internal draft/review labels from rendered case-study pages and carousel. Preserved Kemano's historical company attribution and Bentonite's contextual-image qualification. No project outcomes or company credentials were invented.
- Limited the verified Hydrotex illustration to 225 × 186px, its native dimensions. No suitable higher-resolution version was available in the existing local assets. Whole-image fitting preserves the diagram without distortion.
- Replaced generic overview/utility subtitles with purpose-specific, factual wording. Company pages retain their approved limited copy, verified imagery, acknowledgement and working sibling links; no fabricated biographies, safety credentials or testimonials were added.
- Kept the approved layouts, palette, typography, navigation and selected service FAQ design. Phase 2 migration and launch integrations remain untouched.

## Tests performed and results

| Check | Result |
|---|---|
| All 48 pages at desktop and mobile | 96 route renderings; one H1 each, zero page-wide overflow |
| Text encoding | Zero malformed sequences in captured body/title/description strings |
| Typography | League Gothic headings and Nata Sans body confirmed across the route sweep |
| Local links and image references | Zero unknown local destinations; all 46 referenced image files exist |
| Desktop menu | Mouse hover open, click-after-hover remains open; keyboard Enter open/Escape close observed |
| Mobile menu | Main navigation and Services submenu open with mobile-width click controls |
| Contextual enquiry | All nine product and seven service selections matched correctly; AquaRockBag alias also verified |
| Required fields | Empty submit blocked, first invalid Name field focused, no success feedback |
| Resource search / filter | AquaRockBag search returned two resources; Case Study filter returned two |
| Downloads | All five resource cards produced actual browser downloads |
| Case study discovery | Homepage View All Case Studies reached the listing with three cards |
| Existing category search | Bentonite returned two matching categories; clear control restores browsing |
| Existing accordions | Homepage service panel expands; selected service FAQ switches from first to second answer |
| Existing carousel | Settled Next movement confirmed, 576 → 968px; no regression found in tested arrow operation |
| Build | npm run build passed after final source changes |
| Diff whitespace | git diff --check passed; only standard Windows line-ending notices |
| Lint / typecheck / unit-test scripts | None configured in package.json; not claimed as run or passing |

Evidence: `output/preclient-verification/pages.json`, `summary.json`, `interactions.json`, `mobile-menu.png`, `desktop-menu.png`, `service-faq.png`, `projects-final.png`. Reproducible source/link/encoding verification is in `working/verify-preclient.py`. The rendered sweep ran after the functional fixes; eight overview descriptions were refined during that sweep and checked in the mobile pass and final build.

## Remaining limitations

No blocking Phase 1 design-review issues remain from this fix list. The original Hydrotex source is still small, now deliberately shown without enlargement. Company material remains curated and brief pending approved content. The bentonite photograph remains contextual, not evidence of the historical project's identity. These limitations are presented truthfully.

Mobile interaction was tested at a mobile viewport using browser click/keyboard controls. This browser does not support synthetic touch dispatch; a physical touchscreen was not used. Full OS email-app launch/delivery was not exercised and no email was sent; mailto construction and the visible email-draft wording were inspected. This is not a claim of end-to-end backend delivery, full accessibility certification, or exhaustive every-device testing.

Full catalogue/history migration, maps/location completion, legal migration, redirects, production indexing/sitemap, analytics, VideoAsk and backend forms remain explicitly deferred. The preview remains noindex. They do not prevent review of the agreed Phase 1 designs.

---

# Original audit baseline (superseded by final verification above)

# Centerfield Supply — Website Client-Readiness Audit

**Review completed:** 12 November 2026, Africa/Lagos. Tests began 11 November.
**Target:** http://127.0.0.1:5173/ — local React/Vite preview.
**Recommendation: Not Ready Yet for an unaccompanied client review.**

## 1. Executive summary

The Phase 1 page set is present. All 48 main website pages rendered at desktop and mobile widths with one H1 and no measured page-wide horizontal overflow. Product, category, service, industry, resource, case-study, company and utility templates exist. This confirms route rendering and basic containment, not that every crop, claim and interaction is perfect.

The website has a recognisable industrial identity: League Gothic display typography, Nata Sans body text, lime actions, olive panels, sharp corners, field photography and logo motifs. The main templates share navigation, footer and enquiry patterns. About is more editorial than the compact company subpages, and some supporting modules are repetitive.

Before sending a standalone client preview, resolve these review-facing issues:

1. The Case Studies listing contains all three projects but has no incoming navigation link in the 48-page captured link graph.
2. Some product/service names contain encoding artefacts, including the filling service and Big League Bentonite text in certain rendered contexts.
3. The homepage Water Control & Drainage card goes to the quote section despite its category page existing. Specialist product links also bypass their built detail pages.
4. Contextual enquiries can populate the message while leaving the mandatory product/service choice empty.
5. Mouse click and hover menu handlers can conflict. Keyboard Enter/Escape worked; an initial mouse-driven click ended with the menu closed.
6. Some service/industry imagery remains broad application context. Improved crops do not make those photographs evidence of particular Centerfield contracts.

The later Phase 1 brief explicitly limited the catalogue to nine products and deferred full migration. The current audit brief explicitly confirms that **Solutions was intentionally removed**. Its absence is not a defect. The preceding chat assessment identifying Solutions as missing should not be used as the current sitemap assessment.

## 2. Scope, evidence and change boundary

The attached brief requested a read-only audit. The accompanying direct request additionally authorised image replacements. Only image selections, image resolution and image-fit treatment were changed during this task. Other findings were recorded without implementing fixes.

Sources reviewed:

- Current `src/` implementation and local browser renderings.
- `working/sources/blueprint-source.txt`, client asset records and handover.
- Later Phase 1 brief: `C:/Users/Nassim/.codex/attachments/8e924484-dbf7-476a-973f-e2484f70ba0e/Pasted text.txt`.
- Current audit brief: `C:/Users/Nassim/.codex/attachments/a8db63d8-976a-4492-b61a-e81cf3ae63a7/Pasted text.txt`.
- `C:/Users/Nassim/Downloads/UI Branding Assets.pdf`, subsequently authorised as the palette reference. The document is SaddleTech-branded; the user expressly approved using it across Centerfield.
- Current client media API, https://www.centerfieldsupply.ca/wp-json/wp/v2/media — 97 records returned during this review.
- Existing Phase 2 migration notes, treated as deferred work rather than completed work.

The latest clarification removing Solutions overrides the older draft sitemap. The latest approved roles/experience copy overrides conflicting older handover descriptions.

### What was actually tested

- All 48 main routes opened in the browser with requested viewport settings of 1440 × 1000 desktop and 390 × 844 mobile. Effective DOM widths are preserved in JSON; browser scaling can make these differ slightly from requested dimensions.
- Final measurements after image changes: `output/client-readiness/final-desktop.json` and `final-mobile.json`.
- Detailed page text, headings, image sizes and links: `rendered.json` and `mobile.json` in that folder, captured before or during the image work.
- Twelve representative routes captured at desktop and mobile, plus both mega menus, mobile navigation and the custom 404.
- Full-page captures were repeated after scrolling through sections so scroll-reveal effects could activate. Blank sections in early jump-scroll captures were not treated as missing content.
- Resource/category searches, document filters, one actual card download, carousel Next, an accordion, keyboard menus, native empty-form validation and a case listing/detail journey were exercised.
- No email was sent, no production configuration changed, no stock licence purchased and no enquiry backend connected.

Actual touch hardware, screen readers, every keyboard journey, every carousel boundary and email-app delivery were not tested. The seven design-only destinations are inventoried from routing source, not included in the current 48-page browser sweep. These limits should accompany the report when shared with another reviewer.

## 3. Structure and sitemap alignment

| Branch | Pages | Phase 1 coverage |
|---|---:|---|
| Home | 1 | Implemented |
| Products | 18 | Overview, eight hubs, nine representative products |
| Services | 8 | Overview plus seven details |
| Industries | 7 | Overview plus six details, retaining `/sectors/` |
| Case Studies | 4 | Listing and three projects |
| About | 6 | Story, Team, Partnerships, Safety, Careers, Community |
| Resources | 1 | Five genuine documents |
| Contact / utility | 3 | Contact, Privacy Policy, Thank You |
| **Main pages** | **48** | Limited-content page set present |

Products overview leads to category hubs and selected products. Some product URLs intentionally retain legacy prefixes, such as `/pipeline-integrity/bentonite/` and `/containment/water-pumps/`. This is URL retention, not necessarily miscategorisation. Breadcrumbs show only Home → Current Page, omitting intermediate conceptual parents.

Services and Industries have overview/detail relationships and cross-links into product categories. About has an index and company subpages with sibling cards. Resource cards download PDFs. Homepage project cards reach case details. The Case Studies listing reaches all three details but is itself an orphan in the captured graph.

### Missing, duplicated, orphaned and deferred

- `/case-studies/` has zero incoming links: an unintended discovery gap.
- `/thank-you/` has zero incoming links: expected while there is no delivery-confirmed backend flow. It must not imply successful delivery.
- No duplicate main route paths were found. The bentonite category and product detail are different roles, although homepage linking blurs them.
- The recorded Phase 2 checklist contains 34 additional legacy product routes. These are not Phase 1 omissions. Reconcile that list with the existing product-post inventory before migrating; posts and curated representatives need not map one-to-one.
- Wider environmental subcategories, product inventory, historical documents and stories remain deferred.
- No XML sitemap is present in `public/`. `robots.txt` disallows crawling and HTML carries noindex/nofollow, appropriate for this preview. Final sitemap/canonical/indexing/redirect work belongs to launch.
- The intentionally removed Solutions branch must not be reintroduced without a new decision.

### Design-only destinations

The seven additional destinations are `/design-studies/`, `/service-design-studies/`, `/design-explorations/`, and four `/design-explorations/concept-1` through `concept-4` alternatives. The section studies route has nine groups and 62 concepts; query strings and hashes do not make these 62 extra website pages. Keep comparison pages outside client navigation and a future public sitemap.

Unknown routes render a custom 404. `/not-a-real-page/` was opened and its recovery heading and Page Not Found title verified. Production HTTP 404 status remains a hosting check.

## 4. Navigation and mega menus

### Desktop system

The utility bar contains the positioning line, phone and sales email. The sticky white header has a linked logo, Products, Services, Industries, Resources, About and a lime quote action. A desktop phone link also appears. Homepage quote actions target `#quote`; inner-page header quote links use Contact.

Services and Industries use compact 700px panels, not full-width menus. Each has a 220px olive feature column, photograph, short heading and overview link alongside a numbered destination list. A lime top rule, restrained shadow, chevron rotation and opacity/vertical transition provide the industrial treatment.

- Services feature: `crew.webp`, “Good products. Great backup.” Seven service destinations.
- Industries feature: `kemano.webp`, “Built around your industry.” Six sector destinations.
- Products, Resources and About are direct navigation links, not mega menus.
- Hover entry opens; leaving schedules closure after 160ms. Click toggles. Escape closes and restores focus. Closed panels are inert.
- Browser Enter opened both panels; Escape closed. A mouse click ended closed, consistent with hover opening immediately before the click toggles closed. This needs a coordinated interaction fix.

The complete service/industry labels and destinations are in the inventory below and generated from the same data as their listing pages.

### Mobile system

At 1100px the header uses a navigation toggle. Mega menus become inline lists, hiding the feature-image columns. The main navigation opened, and Services expanded by keyboard with seven links and no page overflow. A mouse-emulated click again ended closed. Actual touch-device operation was not proven and should be tested independently.

### Footer and page discovery

The footer contains the logo, sales-email link, address/phone, the five main navigation links, LinkedIn, Instagram, Careers, Community, Treaty 8 acknowledgment, privacy and Back to Top. It uses the current year. It omits a Case Studies listing link. Team, Partnerships and Safety are available through About rather than a dropdown.

Reconciliation found **zero local links to unknown routes or missing local files** among captured pages. This does not establish that every destination is appropriate, nor certify external links. The missing Case Studies entry and homepage quote shortcuts are discovery issues despite valid URLs.

## 5. Actual design system and consistency

- Fonts: self-hosted League Gothic uppercase display text and Nata Sans body/UI; font-display swap.
- Core palette: black `#0A0A0A`, lime `#9DD732`, olive `#525838`, off-white `#FAFAFA`, white, grey `#ABABAB`, light greys `#EDEDED`/`#F8F8F8`. Some old hard-coded muted greens and hover tints remain; the system is not fully tokenised.
- Typography: general headings roughly 46–76px, bespoke heroes 48–95px, body mainly 15–20px, small metadata/eyebrows around 10–13px. Page overrides mean there is no single universal scale.
- Containers: maximum width 1440px with fluid side gutter `clamp(24px,5vw,88px)`. Desktop section spacing commonly 85–110px, reduced on mobile.
- Grids: overview cards generally 3/2/1 columns; selected mosaics use a wide first item. Two-column editorial introductions and image/copy splits recur.
- Main breakpoints: 1100px navigation, 1024px inner cards, 1000px some company layouts, 767px primary mobile; some 390/360px refinements.
- Buttons: sharp lime rectangles and dark copy/icons; legacy text links with bottom rules remain in some modules. Resource cards have overlapping lime download squares. Focus styles exist, without a complete accessibility certification.
- Imagery: large field photographs, inset olive hero panels, clipped top-right corners, overlaps and logo motifs. Technical/packaging images now use whole-image fitting where cropping would hide information.
- Motion: brief page arrival, IntersectionObserver reveals, hover image zoom/icon translation and smooth anchors. Reduced-motion bypasses exist in CSS/effects. No blocking preloader.

The site reads as one brand. About is noticeably longer/more editorial than the other company pages. Service and industry templates repeat supporting cards, and utility pages have large heroes relative to short content. These are refinements, not missing templates.

## 6. Templates and actual content order

All main templates share header/footer. Generic inner pages use an image background and olive inset copy panel. About uses its own related editorial implementation.

| Template | Main sequence after hero | Exceptions / limitations |
|---|---|---|
| Home | Proof bar → specification image → products/search/mosaic → industry matrix → ARB feature → bentonite → specialist products → services → project carousel → documents → team → quote | Search filters categories, not full catalogue. Several links bypass details. |
| Product | Application intro → formats → gallery → technical brief → related categories → enquiry | ARB adds guidance package; bentonite logo; Hydrotex diagram is very small. |
| Category | Curated products → application split → support-service cards → enquiry | One/two products can be intentional Phase 1 coverage. |
| Service | Practical intro → three planning points with images → gallery → two FAQ disclosures → enquiry | Shared imagery is sometimes broad context. |
| Industry | Project-conditions intro → categories → services → enquiry | No invented industry-specific case studies. |
| Case study | Context/source/image → gallery → related products/support → enquiry | Draft notes on Elora/Kemano; historical attribution retained. Bentonite only verified scope. |
| Resources | Intro → search/type/application controls → result count → five download cards | No separate product or solution dropdown. |
| About | Positioning → figures → principles → photo essay → people → partnerships → acknowledgment → company index → boxed CTA | Record/timeline designs remain studies awaiting selection. |
| Company | Foundation image/copy/CTA/integrated acknowledgment → More About sibling cards | Approved bios, safety specifics and stories limited. |
| Contact | Location/contact → email-draft form | Maps, complete Edmonton details and office hours absent. |
| Privacy | Brief explanation → existing published policy link | Not complete migrated legal policy. |
| Thank You | Email-draft explanation → Contact | Not connected to confirmed submission. |

## 7. Authorised image review and changes

### Original problem

The specification photograph was 1288 × 952 (1.35:1) in an approximately 1281 × 500 frame (2.56:1). Cover fitting discarded about half the original height and cut off the crew's heads. Several inner heroes similarly used portrait/square product photographs in wide frames. Conversely, tall company panels cropped people from wide group photographs.

### Changes made in this task

- Specification now uses the client's Supply Yard, 1600 × 533 (3:1), a much closer frame match with no people to crop.
- Homepage hero and the ARB distribution feature use a landscape image of staged AquaRockBag units instead of tight people/narrower photographs.
- Homepage pipeline and bentonite product photography uses better-framed client images. Specialist SaddleTech uses an existing landscape yard demonstration.
- The 320 × 240 installed SaddleTech asset was replaced by the existing 1000 × 1000 version of the installed-product photograph.
- Dedicated landscape hero choices were added for 22 inner routes in `src/hero-images.js`. Detailed galleries retain product/project evidence. Updated hero alt text describes application context.
- Packaging, technical illustration and catalogue gallery fitting protects complete product details.
- Team-group images in tall company panels use containment to preserve the people at the edges.

All newly downloaded photographs came from the client's current website. Some existing client banner files already contain a dark treatment. These are context images, not claims about a particular contract or employee. No Shutterstock assets were needed, generated, licensed or added during this task.

Source records and exact URLs are in `output/client-readiness/image-provenance.json`. Asset sizes and sources are tabulated in the appendix. Existing `x/st-013.webp` and `x/yard-067.webp` were already client-library images in the project.

### Remaining image limitations

- Hydrotex's manufacturer illustration is only 225 × 186px. Containment protects it but cannot recover missing detail. Obtain approved higher-resolution product imagery rather than treating generic concrete stock as proof.
- Some product/service/industry heroes are application context, not the exact named product. Water-management or stabilisation context must not be represented as proof of a particular pump or mat installation.
- Safety Fence has construction context rather than a verified dedicated fence photo.
- No verified named portraits for Tiffany, Dustin or Mark were established; stock faces were not assigned to them.
- The 200,000-bag project has no verified project photograph. Its truck image remains labelled contextual; the new landscape hero is also context.
- Resource covers deliberately crop as editorial previews per the latest design request; complete PDFs remain available.
- Mobile backgrounds behind tall hero copy can still crop landscapes heavily. Separately art-directed mobile sources would improve these further.

## 8. Functionality and observed results

| Journey | Result | Evidence / limits |
|---|---|---|
| All main routes | Working render | 48/48, desktop/mobile, one H1, no global overflow. |
| Products/category navigation | Valid destinations | Captured links resolve; not every link clicked individually. |
| Category search “bentonite” | Working | Two matching categories; clear restores grid. Not full catalogue search. |
| Service accordion | Working | Mobile Concrete expanded; panel not hidden. |
| Resource search “AquaRockBag” | Working | Two documents, including metadata match. |
| Case Study filter | Working | Two results. |
| Reclamation application filter | Working | Two results. |
| Product Overview card | Working download | Actual browser download created `Downloads/product-overview.pdf`. |
| All five PDFs | Valid HTTP/file checks | All HTTP 200, `%PDF-` signatures. Only one actual card download exercised. |
| Case listing → Bentonite | Working | Three listing cards; clicked through to Bentonite detail. |
| Carousel Next | Working tested move | Scroll offset changed 184 → 576px. Wrap boundaries, drag and real touch not freshly tested. |
| Keyboard mega menus | Working | Enter opens both; Escape closes. |
| Mouse mega-menu click | Needs refinement | Initial click ended closed; hover/click conflict plausible from source. |
| Mobile navigation | Partly verified | Main panel and keyboard-expanded Services captured; actual touch unproven. |
| Contextual Contact `?interest=AquaRockBag` | Partly working | Message receives context but required dropdown remains empty. |
| Empty form | Native blocking works | Invalid Name field focused; no success message. |
| Valid email preparation | Source-only inspection | mailto construction exists; valid submit, app launch and delivery not exercised. |
| Backend submission / uploads | Deferred | No direct backend or upload control. |
| 404 | Client fallback works | Unknown route shows recovery content; production HTTP status unverified. |
| Phone/social/policy links | Present | Calls/messages not initiated; external destinations not exhaustively followed. |

Raw observations: `functionality.json`, `pdf-check.json`, `link-check.json` in `output/client-readiness/`.

## 9. Findings by severity

No critical data-loss or security failure was established. The following Important findings should be resolved before an unaccompanied preview. Deferred launch work is not inflated into a Phase 1 design blocker.

| ID / severity | URL | Explanation / evidence | Recommended fix |
|---|---|---|---|
| I01 Important | `/pipeline-integrity/bentonite/`, `/products/bentonite/`, `/services/filling/` and related cards | Encoding artefacts. Filling-service source has extra U+00C2 before the registered symbol; Big League rendered text has malformed characters in some contexts. | Repair UTF-8 sources and verify names in headings, titles, menus and cards. Preserve real trademark symbols. |
| I02 Important | `/case-studies/` | Zero incoming listing links in captured graph. Details still accessible. | Add listing entry under Resources, project section or footer. |
| I03 Important | `/#products` | Water Control goes to quote despite built category. Bentonite category-labelled card bypasses hub. | Link category cards to their hubs, keeping enquiry separately. |
| I04 Important | `/#specialized-products` | CenterShield/SaddleTech/Hydrotex link to quote rather than built detail pages. | Provide clear detail links alongside enquiry actions. |
| I05 Important | `/contact/?interest=AquaRockBag` | Context appears in textarea; required dropdown blank. | Map products to supported options or initialise product-aware form state. |
| I06 Important | Shared header | Mouse click ended closed; hover and click both change state. | Reconcile pointer/click handlers and test mouse/keyboard/touch. |
| I07 Important | `/products/hydrotex-mat/`, homepage specialist products | Low-resolution manufacturer diagram enlarged. | Obtain approved larger image or smaller technical treatment. |
| I08 Important | `/about/team/`, `/about/safety/`, `/about/partnerships/` | Designed but sparse; biographies/specialties and specific safety information not established. | Obtain approved content or explicitly explain limited-content review scope. Do not invent credentials. |
| M01 Minor | Inner pages | Breadcrumbs omit parents. | Add category/section ancestors while retaining URLs. |
| M02 Minor | `/about/` | Longer and different rhythm from company pages; previous record/principles layout remains. | Apply only chosen concepts and harmonise page rhythm. |
| M03 Minor | Privacy / Thank You | Large generic heroes and generic utility subtitle. | Consider compact purpose-specific utility treatment. |
| M04 Minor | Elora / Kemano / carousel | Visible draft/review labels can distract; attribution is necessary. | Obtain approval status; move internal review labels into review notes where approved, preserving attribution. |
| M05 Minor | Shared CSS | Some old muted greens and custom tints remain. | Consolidate tokens and check dark/light contrast comprehensively. |
| M06 Minor | Services / industries | Repeated support cards and contextual imagery reduce specificity. | Curate approved page-specific scenes and modules. |
| D01 Deferred | Contact | Delivery backend, attachments and spam controls absent. | Integrate/test at launch. |
| D02 Deferred | Catalogue/resources | Remaining products, historical documents/stories not migrated. | Continue Phase 2 source-preserving migration. |
| D03 Deferred | Hosting/indexing | Sitemap, llms.txt, redirects, analytics/Meta/VideoAsk, production 404 verification outstanding. | Complete launch plan; keep preview noindex. |
| D04 Deferred | Contact/legal | Edmonton address/maps/hours and complete policy absent. | Obtain verified details and approved legal copy. |

## 10. Screenshot evidence and QA interpretation

All evidence lives under `output/client-readiness/`. Screenshot links and exact route notes follow in the appendix. Twelve representative page types/routes were captured at both widths, along with `mega-services.png`, `mega-industries.png`, `mobile-navigation.png`, `404.png` and `specification-after.png`.

Final route checks found no page-wide overflow. This is not a claim that all device/browser combinations are flawless. Reduced-motion implementation was inspected but not toggled through an OS setting. Actual touch, screen-reader traversal, delivery success and every carousel wrap remain untested.

## 11. Deferred migration and launch checklist

1. Reconcile/migrate the wider catalogue and remaining resources with verified associations.
2. Preserve approved URL paths or activate reviewed one-to-one redirects. Do not restore Solutions without a new request.
3. Obtain approved team/safety/company material and high-resolution technical imagery.
4. Complete yard details/maps/hours and privacy policy.
5. Integrate submission, spam protection, attachments and truthful confirmed thank-you behaviour; verify delivery with authorised test messages.
6. Review VideoAsk, lead generation, Meta/analytics, consent and llms.txt. None is claimed functional now.
7. Add launch XML sitemap, metadata/canonicals and indexing rules; exclude comparison pages and inappropriate utilities.
8. Test production direct-path loads, caching, HTTP 404s, downloads, actual touch, reduced motion and accessibility journeys.
9. Confirm licences for any future stock additions. None were added in this task.

## 12. Recommendation

**Not Ready Yet for a standalone client-preview handoff.** The agreed limited-content Phase 1 inventory is present and the authorised image fixes improve presentation. This is not a recommendation to import the full catalogue before design review.

First address naming/encoding, Case Studies discovery, category/product destinations, menu click behaviour and contextual enquiry selection. Then recheck those journeys and provide a short handoff explaining the curated catalogue, email-draft form and pending approvals. Deferred production integrations should remain separate from client-facing design defects.


## Appendix A. Complete main-page inventory

All rows rendered at both desktop and mobile, with one H1 and no measured global overflow in the final checks. Status does not imply complete content or production readiness.

| Page title | URL | Type / conceptual parent | Status |
|---|---|---|---|
| Centerfield Supply | [/](http://127.0.0.1:5173/) | home / Home | Renders |
| AquaRockBag® | [/products/aquarockbag/](http://127.0.0.1:5173/products/aquarockbag/) | product / Products | Renders |
| Big League Bentonite™ | [/pipeline-integrity/bentonite/](http://127.0.0.1:5173/pipeline-integrity/bentonite/) | product / Products | Renders |
| CenterShield™ Pipeline Rockguard | [/pipeline-integrity/centershield-rockguard/](http://127.0.0.1:5173/pipeline-integrity/centershield-rockguard/) | product / Products | Renders |
| SaddleTech™ Pipeline Bag Weights | [/pipeline-integrity/saddletech-bag-weights/](http://127.0.0.1:5173/pipeline-integrity/saddletech-bag-weights/) | product / Products | Renders |
| Hydrotex® Mat | [/products/hydrotex-mat/](http://127.0.0.1:5173/products/hydrotex-mat/) | product / Products | Renders |
| Geogrids | [/stabilization/geogrids/](http://127.0.0.1:5173/stabilization/geogrids/) | product / Products | Renders |
| Water Pumps | [/containment/water-pumps/](http://127.0.0.1:5173/containment/water-pumps/) | product / Products | Renders |
| Lost Circulation Materials | [/downhole/lcm/](http://127.0.0.1:5173/downhole/lcm/) | product / Products | Renders |
| Safety Fence | [/construction/safety-fence/](http://127.0.0.1:5173/construction/safety-fence/) | product / Products | Renders |
| Pipeline Integrity | [/products/pipeline-integrity/](http://127.0.0.1:5173/products/pipeline-integrity/) | category / Products | Renders |
| Big League Bentoniteâ„¢ | [/products/bentonite/](http://127.0.0.1:5173/products/bentonite/) | category / Products | Renders |
| Environmental | [/products/environmental/](http://127.0.0.1:5173/products/environmental/) | category / Products | Renders |
| Reinforcement & Stabilization | [/products/stabilization/](http://127.0.0.1:5173/products/stabilization/) | category / Products | Renders |
| Water Control & Drainage | [/products/water-control-drainage/](http://127.0.0.1:5173/products/water-control-drainage/) | category / Products | Renders |
| Specialty Containment | [/products/containment/](http://127.0.0.1:5173/products/containment/) | category / Products | Renders |
| Down Hole | [/products/downhole/](http://127.0.0.1:5173/products/downhole/) | category / Products | Renders |
| Construction & Safety | [/products/construction-safety/](http://127.0.0.1:5173/products/construction-safety/) | category / Products | Renders |
| Dust Control | [/services/dust-control/](http://127.0.0.1:5173/services/dust-control/) | service / Services | Renders |
| Bag Weight, Meter Bag & AquaRockBagÂ® Filling | [/services/filling/](http://127.0.0.1:5173/services/filling/) | service / Services | Renders |
| Hydroseeding, Heliseeding & Broadcast Seeding | [/services/hydroseeding-heliseeding/](http://127.0.0.1:5173/services/hydroseeding-heliseeding/) | service / Services | Renders |
| Mobile Concrete | [/services/concrete/](http://127.0.0.1:5173/services/concrete/) | service / Services | Renders |
| Install Coordination | [/services/install-coordination/](http://127.0.0.1:5173/services/install-coordination/) | service / Services | Renders |
| Rentals | [/services/rentals/](http://127.0.0.1:5173/services/rentals/) | service / Services | Renders |
| Environmental Consultations | [/services/environmental-consultations/](http://127.0.0.1:5173/services/environmental-consultations/) | service / Services | Renders |
| Oil & Gas | [/sectors/oil-gas/](http://127.0.0.1:5173/sectors/oil-gas/) | industry / Industries | Renders |
| Pipeline | [/sectors/pipeline/](http://127.0.0.1:5173/sectors/pipeline/) | industry / Industries | Renders |
| Civil Earthworks | [/sectors/civil-earthworks/](http://127.0.0.1:5173/sectors/civil-earthworks/) | industry / Industries | Renders |
| Mining | [/sectors/mining/](http://127.0.0.1:5173/sectors/mining/) | industry / Industries | Renders |
| Forestry | [/sectors/forestry/](http://127.0.0.1:5173/sectors/forestry/) | industry / Industries | Renders |
| Rail | [/sectors/rail/](http://127.0.0.1:5173/sectors/rail/) | industry / Industries | Renders |
| Our story | [/about/](http://127.0.0.1:5173/about/) | company / About | Renders |
| Our team | [/about/team/](http://127.0.0.1:5173/about/team/) | company / About | Renders |
| Indigenous partnerships | [/about/partnerships/](http://127.0.0.1:5173/about/partnerships/) | company / About | Renders |
| Safety | [/about/safety/](http://127.0.0.1:5173/about/safety/) | company / About | Renders |
| Careers | [/about/careers/](http://127.0.0.1:5173/about/careers/) | company / About | Renders |
| Community / #PitchingIn | [/about/community/](http://127.0.0.1:5173/about/community/) | company / About | Renders |
| Elora Gorge | [/case-studies/elora-gorge/](http://127.0.0.1:5173/case-studies/elora-gorge/) | case / Case Studies | Renders |
| Kemano T2 | [/case-studies/kemano-t2/](http://127.0.0.1:5173/case-studies/kemano-t2/) | case / Case Studies | Renders |
| Bentonite Supply Project | [/case-studies/bentonite-supply/](http://127.0.0.1:5173/case-studies/bentonite-supply/) | case / Case Studies | Renders |
| Products | [/products/](http://127.0.0.1:5173/products/) | overview / Root / utility | Renders |
| Services | [/services/](http://127.0.0.1:5173/services/) | overview / Root / utility | Renders |
| Industries | [/sectors/](http://127.0.0.1:5173/sectors/) | overview / Root / utility | Renders |
| Resources | [/resources/](http://127.0.0.1:5173/resources/) | overview / Root / utility | Renders |
| Case Studies | [/case-studies/](http://127.0.0.1:5173/case-studies/) | overview / Case Studies | Renders |
| Contact | [/contact/](http://127.0.0.1:5173/contact/) | overview / Root / utility | Renders |
| Privacy Policy | [/privacy-policy/](http://127.0.0.1:5173/privacy-policy/) | overview / Root / utility | Renders |
| Thank You | [/thank-you/](http://127.0.0.1:5173/thank-you/) | overview / Root / utility | Renders |

## Appendix B. Screenshot index

| Route / template | Desktop | Mobile |
|---|---|---|
| [/](http://127.0.0.1:5173/) | [Desktop](output/client-readiness/desktop-home.png) | [Mobile](output/client-readiness/mobile-home.png) |
| [/products/aquarockbag/](http://127.0.0.1:5173/products/aquarockbag/) | [Desktop](output/client-readiness/desktop-products-aquarockbag.png) | [Mobile](output/client-readiness/mobile-products-aquarockbag.png) |
| [/products/environmental/](http://127.0.0.1:5173/products/environmental/) | [Desktop](output/client-readiness/desktop-products-environmental.png) | [Mobile](output/client-readiness/mobile-products-environmental.png) |
| [/services/filling/](http://127.0.0.1:5173/services/filling/) | [Desktop](output/client-readiness/desktop-services-filling.png) | [Mobile](output/client-readiness/mobile-services-filling.png) |
| [/sectors/rail/](http://127.0.0.1:5173/sectors/rail/) | [Desktop](output/client-readiness/desktop-sectors-rail.png) | [Mobile](output/client-readiness/mobile-sectors-rail.png) |
| [/case-studies/bentonite-supply/](http://127.0.0.1:5173/case-studies/bentonite-supply/) | [Desktop](output/client-readiness/desktop-case-studies-bentonite-supply.png) | [Mobile](output/client-readiness/mobile-case-studies-bentonite-supply.png) |
| [/resources/](http://127.0.0.1:5173/resources/) | [Desktop](output/client-readiness/desktop-resources.png) | [Mobile](output/client-readiness/mobile-resources.png) |
| [/about/](http://127.0.0.1:5173/about/) | [Desktop](output/client-readiness/desktop-about.png) | [Mobile](output/client-readiness/mobile-about.png) |
| [/about/careers/](http://127.0.0.1:5173/about/careers/) | [Desktop](output/client-readiness/desktop-about-careers.png) | [Mobile](output/client-readiness/mobile-about-careers.png) |
| [/contact/](http://127.0.0.1:5173/contact/) | [Desktop](output/client-readiness/desktop-contact.png) | [Mobile](output/client-readiness/mobile-contact.png) |
| [/privacy-policy/](http://127.0.0.1:5173/privacy-policy/) | [Desktop](output/client-readiness/desktop-privacy-policy.png) | [Mobile](output/client-readiness/mobile-privacy-policy.png) |
| [/thank-you/](http://127.0.0.1:5173/thank-you/) | [Desktop](output/client-readiness/desktop-thank-you.png) | [Mobile](output/client-readiness/mobile-thank-you.png) |

Additional evidence: [corrected specification](output/client-readiness/specification-after.png), [Services menu](output/client-readiness/mega-services.png), [Industries menu](output/client-readiness/mega-industries.png), [mobile navigation](output/client-readiness/mobile-navigation.png), [404](output/client-readiness/404.png), [client image sheet](output/client-readiness/image-sheet.jpg), [wide source candidates](output/client-readiness/candidate-originals.jpg).

## Appendix C. New client-image provenance

| Local image | Original dimensions | Current client source |
|---|---|---|
| `bentonite-wide.webp` | 1500 x 785 | [Media 10339](https://www.centerfieldsupply.ca/wp-content/uploads/2026/09/Trench-plug-2-bags-1-1.jpg) |
| `supply-yard.webp` | 1600 x 533 | [Media 10288](https://www.centerfieldsupply.ca/wp-content/uploads/2026/09/supply-yard.jpg) |
| `arb-wide.webp` | 2080 x 1170 | [Media 9868](https://www.centerfieldsupply.ca/wp-content/uploads/2026/08/Copy-of-IMG_0375-1.jpg) |
| `hero-services-site-stabilization.webp` | 1920 x 600 | [Media 8808](https://www.centerfieldsupply.ca/wp-content/uploads/2025/12/hero-services-site-stabilization.jpg) |
| `hero-services-dust-control.webp` | 1920 x 600 | [Media 8801](https://www.centerfieldsupply.ca/wp-content/uploads/2025/12/hero-services-dust-control.jpg) |
| `hero-services-hydro-heli-seeding.webp` | 1920 x 600 | [Media 8796](https://www.centerfieldsupply.ca/wp-content/uploads/2025/12/hero-services-hydro-heli-seeding.jpg) |
| `hero-services-environmental.webp` | 1920 x 600 | [Media 8788](https://www.centerfieldsupply.ca/wp-content/uploads/2025/12/hero-services-environmental.jpg) |
| `hero-sectors-rail.webp` | 1920 x 600 | [Media 8398](https://www.centerfieldsupply.ca/wp-content/uploads/2025/12/hero-sectors-rail.jpg) |
| `hero-sectors-forestry.webp` | 1920 x 600 | [Media 8394](https://www.centerfieldsupply.ca/wp-content/uploads/2025/12/hero-sectors-forestry.jpg) |

The 2080 x 1170 ARB source was optimised to 1920 x 1080 locally. Other downloaded dimensions were retained. Source provenance does not establish that a photograph belongs to the 200,000-bag project.

## Appendix D. Page-by-page section order and exceptions

Heading order below is captured from the actual DOM, with repeated headings deduplicated for readability. The hero source is from the final desktop pass. Other image lists are the baseline audit capture; the authorised replacements are separately recorded in section 7 and `src/hero-images.js`. Read the representative screenshots alongside these notes.

### Centerfield Supply — `/`

- **Purpose/type:** home. **Final hero:** `/images/arb-wide.webp`.
- **Content heading order:** The right solution has to work beyond the page. → Whatever the challenge.Find your solution. → Pipeline Integrity → Big League Bentonite™ → Environmental → Reinforcement & Stabilization → Water Control & Drainage → Specialty Containment → Down Hole → Construction & Safety → Built aroundyour industry. → Oil & Gas → Pipeline → Civil Earthworks → Mining → Forestry → Rail → Put availablerock to work. → Expert guidance. Built in. → The right bentonite.The right support. → Built fortougher challenges. → CenterShield™ → SaddleTech™ → HYDROTEX Mat → Good products.Great backup. → Dust Control → Bag Weight, Meter Bag & AquaRockBag® Filling → Hydroseeding, Heliseeding & Broadcast Seeding → Mobile Concrete → Install Coordination → Rentals → Environmental Consultations → Real projects.Real conditions. → Bentonite Supply Project200,000 bags coordinated. → Elora GorgeA stronger foundation. → Kemano T2A practical approach. → Get intothe details. → Close to the work.In your corner. → Partnership built in. → Tell us whatyou’re working on..
- **Baseline content images:** `/images/centershield.webp`, `/images/crew.webp`, `/images/saddletech.webp`, `/images/bentonite.webp`, `/images/arb.webp`, `/images/category-reinforcement.webp`, `/images/category-water.webp`, `/images/category-containment.webp`, `/images/category-downhole.webp`, `/images/hero.webp`, `/images/kemano.webp`, `/images/bigleague-logo.webp`, `/images/bentonite-supply.webp`, `/images/hydrotex.webp`, `/images/elora-field.webp`, `/images/arb-brochure-cover.webp`, `/images/product-overview-cover.webp`, `/images/services-overview-cover.webp`, `/images/team.webp`.
- **Review notes:** Water Control and specialist links bypass built pages. Search filters categories. Carousel repeats three projects for the 3.5-card composition.

### AquaRockBag® — `/products/aquarockbag/`

- **Purpose/type:** product. **Final hero:** `/images/arb-wide.webp`.
- **Content heading order:** Start withthe application. → Where it works → Options for your project. → Prime → Max → Bio → Expert guidance.Built into every project. → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Environmental → Let’s work throughyour project..
- **Baseline content images:** `/images/catalogue-aquarockbag-1.webp`, `/images/catalogue-aquarockbag-2.webp`, `/images/catalogue-aquarockbag-4.webp`, `/images/hero.webp`, `/images/arb.webp`, `/images/elora-field.webp`.
- **Review notes:** Guidance included at no additional cost; materials, filling, delivery and installation quoted separately. Source gallery retained.

### Big League Bentonite™ — `/pipeline-integrity/bentonite/`

- **Purpose/type:** product. **Final hero:** `/images/bentonite-wide.webp`.
- **Content heading order:** Start withthe application. → Where it works → Options for your project. → 50 lb bags → Bulk bags and bulk supply → Multiple grades and sizing options → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Big League Bentoniteâ„¢ → Specialty Containment → Down Hole → Let’s work throughyour project..
- **Baseline content images:** `/images/catalogue-bentonite-0.webp`, `/images/bigleague-logo.webp`, `/images/catalogue-bentonite-1.webp`, `/images/bentonite-supply.webp`, `/images/bentonite.webp`, `/images/category-containment.webp`, `/images/category-downhole.webp`.
- **Review notes:** Preserve contextual photo attribution. Historical supply scope does not establish customer, date, outcome or verified project imagery.

### CenterShield™ Pipeline Rockguard — `/pipeline-integrity/centershield-rockguard/`

- **Purpose/type:** product. **Final hero:** `/images/centershield.webp`.
- **Content heading order:** Start withthe application. → Where it works → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Pipeline Integrity → Let’s work throughyour project..
- **Baseline content images:** `/images/centershield.webp`, `/images/crew.webp`, `/images/saddletech.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### SaddleTech™ Pipeline Bag Weights — `/pipeline-integrity/saddletech-bag-weights/`

- **Purpose/type:** product. **Final hero:** `/images/x/st-013.webp`.
- **Content heading order:** Start withthe application. → Where it works → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Pipeline Integrity → Let’s work throughyour project..
- **Baseline content images:** `/images/catalogue-saddletech-bag-weights-0.webp`, `/images/saddletech.webp`, `/images/crew.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Hydrotex® Mat — `/products/hydrotex-mat/`

- **Purpose/type:** product. **Final hero:** `/images/hero-services-site-stabilization.webp`.
- **Content heading order:** Start withthe application. → Where it works → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Environmental → Reinforcement & Stabilization → Let’s work throughyour project..
- **Baseline content images:** `/images/hydrotex.webp`, `/images/arb.webp`, `/images/category-reinforcement.webp`.
- **Review notes:** Low-resolution manufacturer illustration is a remaining quality limitation despite whole-image fitting.

### Geogrids — `/stabilization/geogrids/`

- **Purpose/type:** product. **Final hero:** `/images/category-reinforcement.webp`.
- **Content heading order:** Start withthe application. → Where it works → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Reinforcement & Stabilization → Let’s work throughyour project..
- **Baseline content images:** `/images/category-reinforcement.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Water Pumps — `/containment/water-pumps/`

- **Purpose/type:** product. **Final hero:** `/images/category-water.webp`.
- **Content heading order:** Start withthe application. → Where it works → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Water Control & Drainage → Let’s work throughyour project..
- **Baseline content images:** `/images/catalogue-water-pumps-0.webp`, `/images/category-water.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Lost Circulation Materials — `/downhole/lcm/`

- **Purpose/type:** product. **Final hero:** `/images/hero-services-environmental.webp`.
- **Content heading order:** Start withthe application. → Where it works → Material overview → Get the fit right. → Project requirements → Technical information → Related product categories. → Down Hole → Let’s work throughyour project..
- **Baseline content images:** `/images/category-downhole.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Safety Fence — `/construction/safety-fence/`

- **Purpose/type:** product. **Final hero:** `/images/hero.webp`.
- **Content heading order:** Start withthe application. → Where it works → Product & application gallery → Get the fit right. → Project requirements → Technical information → Related product categories. → Construction & Safety → Let’s work throughyour project..
- **Baseline content images:** `/images/hero.webp`.
- **Review notes:** Photograph is construction context rather than a verified fence product close-up.

### Pipeline Integrity — `/products/pipeline-integrity/`

- **Purpose/type:** category. **Final hero:** `/images/saddletech.webp`.
- **Content heading order:** Materials forthe work ahead. → CenterShield™ Pipeline Rockguard → SaddleTech™ Pipeline Bag Weights → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/saddletech.webp`, `/images/centershield.webp`, `/images/catalogue-saddletech-bag-weights-0.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Big League Bentoniteâ„¢ — `/products/bentonite/`

- **Purpose/type:** category. **Final hero:** `/images/bentonite-wide.webp`.
- **Content heading order:** Materials forthe work ahead. → Big League Bentonite™ → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/bentonite.webp`, `/images/catalogue-bentonite-0.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Preserve contextual photo attribution. Historical supply scope does not establish customer, date, outcome or verified project imagery.

### Environmental — `/products/environmental/`

- **Purpose/type:** category. **Final hero:** `/images/arb-wide.webp`.
- **Content heading order:** Materials forthe work ahead. → AquaRockBag® → Hydrotex® Mat → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/arb.webp`, `/images/catalogue-aquarockbag-1.webp`, `/images/hydrotex.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Reinforcement & Stabilization — `/products/stabilization/`

- **Purpose/type:** category. **Final hero:** `/images/category-reinforcement.webp`.
- **Content heading order:** Materials forthe work ahead. → Hydrotex® Mat → Geogrids → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/category-reinforcement.webp`, `/images/hydrotex.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Water Control & Drainage — `/products/water-control-drainage/`

- **Purpose/type:** category. **Final hero:** `/images/category-water.webp`.
- **Content heading order:** Materials forthe work ahead. → Water Pumps → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/category-water.webp`, `/images/catalogue-water-pumps-0.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Specialty Containment — `/products/containment/`

- **Purpose/type:** category. **Final hero:** `/images/category-containment.webp`.
- **Content heading order:** Materials forthe work ahead. → Big League Bentonite™ → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/category-containment.webp`, `/images/catalogue-bentonite-0.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Down Hole — `/products/downhole/`

- **Purpose/type:** category. **Final hero:** `/images/hero-services-environmental.webp`.
- **Content heading order:** Materials forthe work ahead. → Big League Bentonite™ → Lost Circulation Materials → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/category-downhole.webp`, `/images/catalogue-bentonite-0.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Construction & Safety — `/products/construction-safety/`

- **Purpose/type:** category. **Final hero:** `/images/hero.webp`.
- **Content heading order:** Materials forthe work ahead. → Safety Fence → Selection startswith your site. → Support beyond the product. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/hero.webp`, `/images/saddletech.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Dust Control — `/services/dust-control/`

- **Purpose/type:** service. **Final hero:** `/images/hero-services-dust-control.webp`.
- **Content heading order:** Practical support.Field-focused planning. → What to work through. → Roads, leases and rights-of-way → Soil piles and active work sites → Confirm application requirements and location → Applications & project context → Before we get to site. → Let’s work throughyour project..
- **Baseline content images:** `/images/crew.webp`, `/images/centershield.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links.

### Bag Weight, Meter Bag & AquaRockBagÂ® Filling — `/services/filling/`

- **Purpose/type:** service. **Final hero:** `/images/x/yard-067.webp`.
- **Content heading order:** Practical support.Field-focused planning. → What to work through. → Bag format and fill material → Project quantities and scheduling → Delivery and installation coordination → Applications & project context → Before we get to site. → Let’s work throughyour project..
- **Baseline content images:** `/images/saddletech.webp`, `/images/crew.webp`, `/images/arb.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links.

### Hydroseeding, Heliseeding & Broadcast Seeding — `/services/hydroseeding-heliseeding/`

- **Purpose/type:** service. **Final hero:** `/images/hero-services-hydro-heli-seeding.webp`.
- **Content heading order:** Practical support.Field-focused planning. → What to work through. → Disturbed and remote sites → Difficult-to-access areas → Site-specific establishment requirements → Applications & project context → Before we get to site. → Let’s work throughyour project..
- **Baseline content images:** `/images/kemano.webp`, `/images/hero.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links.

### Mobile Concrete — `/services/concrete/`

- **Purpose/type:** service. **Final hero:** `/images/hero-services-site-stabilization.webp`.
- **Content heading order:** Practical support.Field-focused planning. → What to work through. → Third-party supplied mobile concrete → Project requirements and coordination → Discuss location and availability → Applications & project context → Before we get to site. → Let’s work throughyour project..
- **Baseline content images:** `/images/hydrotex.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links.

### Install Coordination — `/services/install-coordination/`

- **Purpose/type:** service. **Final hero:** `/images/hero.webp`.
- **Content heading order:** Practical support.Field-focused planning. → What to work through. → Product requirements and logistics → Installation planning → Communication between project teams → Applications & project context → Before we get to site. → Let’s work throughyour project..
- **Baseline content images:** `/images/hero.webp`, `/images/crew.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links.

### Rentals — `/services/rentals/`

- **Purpose/type:** service. **Final hero:** `/images/supply-yard.webp`.
- **Content heading order:** Practical support.Field-focused planning. → What to work through. → Generators and heaters only → Confirm requirements and availability → Project location and duration → Applications & project context → Before we get to site. → Let’s work throughyour project..
- **Baseline content images:** `/images/crew.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links.

### Environmental Consultations — `/services/environmental-consultations/`

- **Purpose/type:** service. **Final hero:** `/images/hero-services-environmental.webp`.
- **Content heading order:** Practical support.Field-focused planning. → What to work through. → Site conditions and practical options → Erosion and sediment control → Environmental product selection → Applications & project context → Before we get to site. → Let’s work throughyour project..
- **Baseline content images:** `/images/elora-field.webp`, `/images/category-containment.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links.

### Oil & Gas — `/sectors/oil-gas/`

- **Purpose/type:** industry. **Final hero:** `/images/centershield.webp`.
- **Content heading order:** Built aroundyour project conditions. → Find the right materials. → Pipeline Integrity → Big League Bentoniteâ„¢ → Specialty Containment → Connect the planto the field. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/centershield.webp`, `/images/saddletech.webp`, `/images/bentonite.webp`, `/images/category-containment.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated category/service links; no invented industry-specific case study. Project specificity is limited.

### Pipeline — `/sectors/pipeline/`

- **Purpose/type:** industry. **Final hero:** `/images/saddletech.webp`.
- **Content heading order:** Built aroundyour project conditions. → Find the right materials. → Pipeline Integrity → Big League Bentoniteâ„¢ → Down Hole → Connect the planto the field. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/saddletech.webp`, `/images/bentonite.webp`, `/images/category-downhole.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated category/service links; no invented industry-specific case study. Project specificity is limited.

### Civil Earthworks — `/sectors/civil-earthworks/`

- **Purpose/type:** industry. **Final hero:** `/images/category-reinforcement.webp`.
- **Content heading order:** Built aroundyour project conditions. → Find the right materials. → Environmental → Reinforcement & Stabilization → Water Control & Drainage → Connect the planto the field. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/category-reinforcement.webp`, `/images/arb.webp`, `/images/category-water.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated category/service links; no invented industry-specific case study. Project specificity is limited.

### Mining — `/sectors/mining/`

- **Purpose/type:** industry. **Final hero:** `/images/category-containment.webp`.
- **Content heading order:** Built aroundyour project conditions. → Find the right materials. → Big League Bentoniteâ„¢ → Reinforcement & Stabilization → Specialty Containment → Connect the planto the field. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/category-containment.webp`, `/images/bentonite.webp`, `/images/category-reinforcement.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated category/service links; no invented industry-specific case study. Project specificity is limited.

### Forestry — `/sectors/forestry/`

- **Purpose/type:** industry. **Final hero:** `/images/hero-sectors-forestry.webp`.
- **Content heading order:** Built aroundyour project conditions. → Find the right materials. → Environmental → Reinforcement & Stabilization → Connect the planto the field. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/kemano.webp`, `/images/arb.webp`, `/images/category-reinforcement.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated category/service links; no invented industry-specific case study. Project specificity is limited.

### Rail — `/sectors/rail/`

- **Purpose/type:** industry. **Final hero:** `/images/hero-sectors-rail.webp`.
- **Content heading order:** Built aroundyour project conditions. → Find the right materials. → Environmental → Reinforcement & Stabilization → Water Control & Drainage → Connect the planto the field. → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Install Coordination → Environmental Consultations → Let’s work throughyour project..
- **Baseline content images:** `/images/category-water.webp`, `/images/arb.webp`, `/images/category-reinforcement.webp`, `/images/saddletech.webp`, `/images/hero.webp`, `/images/elora-field.webp`.
- **Review notes:** Curated category/service links; no invented industry-specific case study. Project specificity is limited.

### Our story — `/about/`

- **Purpose/type:** company. **Final hero:** `/images/building.webp`.
- **Content heading order:** What looks right on paper doesn’t always hold up in the field. We work in the space between the two. → Experience you can measure. → Proof. Practicality. Partnership. → Proof → Practicality → Partnership → The people behind the product. → Partnershipbuilt in. → More about Centerfield. → Tell us whatyou’re working on..
- **Baseline content images:** `/images/building.webp`, `/images/centershield.webp`, `/images/team-chat.webp`, `/images/crew.webp`, `/images/team-office.webp`, `/images/team.webp`, `/images/kemano.webp`, `/images/hero.webp`.
- **Review notes:** Editorial page preserves figures, roles, partnership and acknowledgment. Record/timeline concepts remain unselected studies.

### Our team — `/about/team/`

- **Purpose/type:** company. **Final hero:** `/images/team.webp`.
- **Content heading order:** The people behind the product. → Respect for the land and its people. → More about Centerfield. → Our story → Indigenous partnerships → Safety → Careers → Community / #PitchingIn.
- **Baseline content images:** `/images/team.webp`, `/images/kemano.webp`, `/images/hero.webp`, `/images/crew.webp`.
- **Review notes:** Foundation integrates acknowledgment. Sibling links follow. Approved biographies/stories/safety specifics remain limited.

### Indigenous partnerships — `/about/partnerships/`

- **Purpose/type:** company. **Final hero:** `/images/kemano.webp`.
- **Content heading order:** Partnership built in. → Respect for the land and its people. → More about Centerfield. → Our story → Our team → Safety → Careers → Community / #PitchingIn.
- **Baseline content images:** `/images/kemano.webp`, `/images/team.webp`, `/images/hero.webp`, `/images/crew.webp`.
- **Review notes:** Foundation integrates acknowledgment. Sibling links follow. Approved biographies/stories/safety specifics remain limited.

### Safety — `/about/safety/`

- **Purpose/type:** company. **Final hero:** `/images/hero.webp`.
- **Content heading order:** Plan around the realities of the site. → Respect for the land and its people. → More about Centerfield. → Our story → Our team → Indigenous partnerships → Careers → Community / #PitchingIn.
- **Baseline content images:** `/images/hero.webp`, `/images/team.webp`, `/images/kemano.webp`, `/images/crew.webp`.
- **Review notes:** Foundation integrates acknowledgment. Sibling links follow. Approved biographies/stories/safety specifics remain limited.

### Careers — `/about/careers/`

- **Purpose/type:** company. **Final hero:** `/images/crew.webp`.
- **Content heading order:** Bring practical experience to the team. → Respect for the land and its people. → More about Centerfield. → Our story → Our team → Indigenous partnerships → Safety → Community / #PitchingIn.
- **Baseline content images:** `/images/crew.webp`, `/images/team.webp`, `/images/kemano.webp`, `/images/hero.webp`.
- **Review notes:** Foundation integrates acknowledgment. Sibling links follow. Approved biographies/stories/safety specifics remain limited.

### Community / #PitchingIn — `/about/community/`

- **Purpose/type:** company. **Final hero:** `/images/team.webp`.
- **Content heading order:** Close to our communities. → Respect for the land and its people. → More about Centerfield. → Our story → Our team → Indigenous partnerships → Safety → Careers.
- **Baseline content images:** `/images/team.webp`, `/images/kemano.webp`, `/images/hero.webp`, `/images/crew.webp`.
- **Review notes:** Foundation integrates acknowledgment. Sibling links follow. Approved biographies/stories/safety specifics remain limited.

### Elora Gorge — `/case-studies/elora-gorge/`

- **Purpose/type:** case. **Final hero:** `/images/elora-field.webp`.
- **Content heading order:** Project context. → The work in the field → Products & technical support. → AquaRockBag® → Let’s work throughyour project..
- **Baseline content images:** `/images/elora-field.webp`, `/images/hero.webp`, `/images/arb.webp`, `/images/catalogue-aquarockbag-1.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Kemano T2 — `/case-studies/kemano-t2/`

- **Purpose/type:** case. **Final hero:** `/images/kemano.webp`.
- **Content heading order:** Project context. → The work in the field → Products & technical support. → Environmental → Let’s work throughyour project..
- **Baseline content images:** `/images/kemano.webp`, `/images/arb.webp`.
- **Review notes:** Curated Phase 1 design implemented. Broader inventory/content deferred. No unique rendering failure detected in route measurements.

### Bentonite Supply Project — `/case-studies/bentonite-supply/`

- **Purpose/type:** case. **Final hero:** `/images/bentonite-wide.webp`.
- **Content heading order:** Project context. → Bentonite supply context → Products & technical support. → Big League Bentonite™ → Let’s work throughyour project..
- **Baseline content images:** `/images/bentonite-supply.webp`, `/images/catalogue-bentonite-0.webp`.
- **Review notes:** Preserve contextual photo attribution. Historical supply scope does not establish customer, date, outcome or verified project imagery.

### Products — `/products/`

- **Purpose/type:** overview. **Final hero:** `/images/supply-yard.webp`.
- **Content heading order:** Find your next step. → Pipeline Integrity → Big League Bentoniteâ„¢ → Environmental → Reinforcement & Stabilization → Water Control & Drainage → Specialty Containment → Down Hole → Construction & Safety.
- **Baseline content images:** `/images/crew.webp`, `/images/saddletech.webp`, `/images/bentonite.webp`, `/images/arb.webp`, `/images/category-reinforcement.webp`, `/images/category-water.webp`, `/images/category-containment.webp`, `/images/category-downhole.webp`, `/images/hero.webp`.
- **Review notes:** Overview provides working destination cards. Check source-data encoding before client review.

### Services — `/services/`

- **Purpose/type:** overview. **Final hero:** `/images/x/yard-067.webp`.
- **Content heading order:** Find your next step. → Dust Control → Bag Weight, Meter Bag & AquaRockBagÂ® Filling → Hydroseeding, Heliseeding & Broadcast Seeding → Mobile Concrete → Install Coordination → Rentals → Environmental Consultations.
- **Baseline content images:** `/images/hero.webp`, `/images/crew.webp`, `/images/saddletech.webp`, `/images/kemano.webp`, `/images/hydrotex.webp`, `/images/elora-field.webp`.
- **Review notes:** Shared planning/gallery/FAQ template. Imagery can be broad context. Check the filling-service encoding in cross-links. Overview provides working destination cards. Check source-data encoding before client review.

### Industries — `/sectors/`

- **Purpose/type:** overview. **Final hero:** `/images/supply-yard.webp`.
- **Content heading order:** Find your next step. → Oil & Gas → Pipeline → Civil Earthworks → Mining → Forestry → Rail.
- **Baseline content images:** `/images/centershield.webp`, `/images/saddletech.webp`, `/images/category-reinforcement.webp`, `/images/category-containment.webp`, `/images/kemano.webp`, `/images/category-water.webp`.
- **Review notes:** Curated category/service links; no invented industry-specific case study. Project specificity is limited.

### Resources — `/resources/`

- **Purpose/type:** overview. **Final hero:** `/images/supply-yard.webp`.
- **Content heading order:** Get into the details. → AquaRockBag® brochure → Centerfield Product Overview → Environmental services overview → Elora Gorge case study → Kemano T2 case study.
- **Baseline content images:** `/images/crew.webp`, `/images/arb-brochure-cover.webp`, `/images/product-overview-cover.webp`, `/images/services-overview-cover.webp`, `/images/elora.webp`, `/images/kemano.webp`.
- **Review notes:** Five real PDFs. Search/type/application filters tested; product/solution dropdowns absent.

### Case Studies — `/case-studies/`

- **Purpose/type:** overview. **Final hero:** `/images/elora-field.webp`.
- **Content heading order:** Real projects. Real conditions. → Elora Gorge → Kemano T2 → Bentonite Supply Project.
- **Baseline content images:** `/images/elora-field.webp`, `/images/kemano.webp`, `/images/bentonite-supply.webp`.
- **Review notes:** Three projects present. No incoming listing link found.

### Contact — `/contact/`

- **Purpose/type:** overview. **Final hero:** `/images/team.webp`.
- **Content heading order:** Start a conversation. → Grande Prairie + Edmonton → Tell us whatyou’re working on..
- **Baseline content images:** `/images/team.webp`.
- **Review notes:** Empty submission blocked. Valid email delivery not tested. Mandatory selection context gap confirmed.

### Privacy Policy — `/privacy-policy/`

- **Purpose/type:** overview. **Final hero:** `/images/team.webp`.
- **Content heading order:** Your information..
- **Baseline content images:** `/images/team.webp`.
- **Review notes:** Short preview explanation links to current published policy; full legal migration deferred.

### Thank You — `/thank-you/`

- **Purpose/type:** overview. **Final hero:** `/images/crew.webp`.
- **Content heading order:** Keep the conversation going..
- **Baseline content images:** `/images/crew.webp`.
- **Review notes:** No incoming link expected without confirmed backend flow. Must not imply delivery success.


## Final image-source refinement

The pump hero now retains the actual pump photograph with whole-image fitting, rather than substituting a culvert photograph. Down Hole uses the client’s 1920 × 600 downhole banner (media 8948), and Mobile Concrete uses the client’s 1920 × 600 concrete banner (media 8784). These additional source records are in image-provenance.json. This avoids presenting water-drainage or road-stabilisation context as the named product/service. Earlier baseline image lists and JSON captures remain labelled baseline.

## Subsequent design-study addition

After the main audit, the user requested seven additional Applications and seven 50/50 FAQ concepts. They were added to the existing service-design-studies route, increasing it from nine groups/62 concepts to eleven groups/76 concepts. Main-site templates were not replaced. All seven FAQ disclosures were exercised and equal desktop columns measured. Mobile page containment and text layout were checked for both groups. Evidence is in output/context-studies/. The main-site findings above continue to apply.
