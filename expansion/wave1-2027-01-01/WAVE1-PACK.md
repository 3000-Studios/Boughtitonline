# Wave-1 Bulk Pack — boughtitonline.com Expansion (staged 2027-01-01)

Everything in this folder is STAGED. Nothing in this pack is live.
The pack pushes in bulk when the Boss's admin lane opens (Shopify admin
session, currently blocked on his authenticator code) and he says ready.

## What is in the pack

| Part | Source | File | State |
|---|---|---|---|
| Tranche 001 — 50 POD items | Printify (shop 29213924) | `../tranche-001/manifest-tranche-001.json` | Dry-run validated 2026-12-29 |
| Tranche 002 — POD expansion | Printify (shop 29213924) | `../tranche-002/manifest-tranche-002-validated.json` | Dry-run validated 2027-01-01 (validated subset; see summary) |
| CJ Wave-1 — category fill | CJ via Legion-egress fetch | `cj-manifest.json` | v2 gates + 2027-01-01 sanity law applied; only PASS items are in the manifest |
| Unified index | all of the above | `wave1-index.csv` / `wave1-summary.json` | One row per SKU: title, source, collection, nav category, hero image, landed cost, computed price, gate verdict |
| Best Sellers slate | CJ PASS set + POD front shelf | `BEST-SELLERS-SLATE.md` | Homepage curation, front-facing heroes verified by eye |

## Gate law applied to every item (no exceptions)

1. Price formula (Boss order 2026-12-05, pipeline/pricing.py):
   price = round-up-to-.99( (cost + freight + $0.30) / 0.921 )
   → ≥5% net after Shopify Payments 2.9% + $0.30. Equivalent to the
   (landed cost + fees) / 0.95 form in PRICE-AUDIT.md §3.
2. Sanity law (PRICE-AUDIT.md §3 + §7, standing since 2027-01-01):
   - price ≥ $90.00 → QUARANTINED (never ships without the Boss)
   - non-apparel / non-furniture price > $60 → HELD for review
   - sticker / decal price > $9.99 → HELD for review
   - variants > 100 → HELD (Shopify classic per-product limit)
3. CJ v2 gates (LISTING-GATES.json): ≥4 images, ≥150-word description,
   same-run stock evidence on every variant, explicit freight evidence
   (missing freight is never treated as $0), per-variant SKU, weight > 0,
   category mapped into the store taxonomy.
4. Homepage law (FIX-PASS-ADDENDUM.md): any product featured on the
   homepage uses a FRONT-FACING hero image only. Slate heroes were
   verified by eye; angled/back/side heroes were swapped within the
   product's own image set or the product left the slate.

## Execution runbook (admin lane, in order)

1. Reconnect the Shopify connector / open the admin session
   (Boss's authenticator code — separate lane holds this).
2. Verify the target collections exist on ath0bu-tg (the 12 CJ taxonomy
   collections + nav categories). Create any missing collection in
   admin BEFORE importing — products must land where they belong.
3. POD tranches (idempotent, safe to re-run):
   **Printify is fully pre-approved (Boss order 2027-01-01 08:33 ET:
   "Always allow anything Printify")** — connect, browse, create,
   publish, sync: no approval stop anywhere in this step. The money
   law still holds: no paid Printify plan or paid feature, ever.
   The only thing this step still waits on is the Shopify connector
   (step 1) for the enrich/verify half — that is a connector blocker,
   not an approval blocker.
   FIRST finish the Tranche 002 dry-run if it is still going
   (`pipeline.py run --manifest ../tranche-002/manifest-tranche-002.json --dry-run`,
   log `../tranche-002/dry-run-2027-01-01.log`), then rebuild the
   validated manifest + index
   (`wave1-expansion/build_wave1_pack.py`) so every validated item is in.
   `cd ~/workspace/shopify-20000-program/pipeline`
   `python3 pipeline.py run --manifest ../tranche-001/manifest-tranche-001.json`
   `python3 pipeline.py run --manifest ../tranche-002/manifest-tranche-002-validated.json`
4. CJ wave: re-point the legacy runner guard FIRST — the Dec-28 pilot
   runner (`shopify-10000-program/cj-pipeline/run_pilot.py`) hard-refuses
   boughtitonline.com by design. Use the v2 runner
   (`shopify-migration/repurpose/cj-population/pipeline-v2/run_live_v2.py`)
   against `cj-manifest.json` with this folder's `cj-state.json`.
   Re-verify stock + freight at run time; CJ numbers age.
5. Read-back verify: product count per collection vs `wave1-index.csv`;
   spot-check 10 prices against the index; confirm zero items priced
   ≥ $90 and zero stickers > $9.99.
6. Duplicate sweep: title-core match against the live catalogue
   (the wave builders already exclude every title-core used in prior
   waves/tranches — the sweep is the second check, not the first).
7. Install the free inventory apps per INVENTORY-APPS.md (CJ app first,
   then Collective, DSers, Trendsi, Modalyst; Syncee conditional).
   Free plans only; decline every paid trial.

## Held / quarantined

See `cj-sanity-overlay.json` (per-item verdict + reason) and
`wave1-summary.json` (counts). Held items are reviewable stock, not
garbage: a held item ships only after a human looks at its price/cost
evidence. Quarantined items (≥ $90) never ship without the Boss.
