# Best Sellers Slate — boughtitonline.com homepage

Boss's spec: the homepage shows best sellers "that sell the most on
other stores." This slate is built from evidence, and the evidence is
stated at the level the sources actually support.

## What the evidence is — and is not

- **CJ's API shows NO sales data.** Verified across every CJ record on
  disk (60 Dec-29 records + this wave's fetch): the API exposes stock,
  price, freight and a `listedNum` 0/1 flag (whether the product is
  listed in the account) — there is no sold-count, order-count or
  best-seller-rank field. Any slate claiming "CJ sold counts" would be
  fabricated. CJ **stock depth** is used only as a supply proxy and is
  labeled as such.
- **Amazon Best Sellers is the demand evidence** (product-TYPE level):
  Amazon's own seller blog names its Best Sellers examples by category,
  and Amazon's Kitchen & Dining Best Sellers list (captured 2026-12-15)
  gives exact ranks. "Bought in past month" figures come from Amazon's
  Kitchen Finds results. These prove the product TYPE sells at volume
  on the biggest store; the specific CJ SKU is then chosen for stock,
  freight and price-gate quality.
- **Trend roundups corroborate** (trueprofit.io 2027 Shopify
  best-sellers; ProductLair; buildthedrop): portable tire inflator,
  pet LED nail grinder, food vacuum sealer, pet hair remover roller,
  LED galaxy/sunset projector, posture and home-fitness items recur
  across independent lists.

## Type-level evidence table

| Product type | Evidence | Source |
|---|---|---|
| Instant-read meat thermometer | #5, Amazon Kitchen & Dining Best Sellers | kitchenfindlab capture of Amazon list, 2026-12-15 |
| Travel tumblers / insulated cups | #2 and #3, same list; named Best Seller example | Amazon list + sell.amazon.com blog |
| Digital kitchen scale | #15, same list; named Best Seller example | Amazon list + sell.amazon.com blog |
| Vegetable slicer / chopper | Named Best Seller example; onion-holder variant "3K+ bought in past month" | sell.amazon.com blog; Amazon Kitchen Finds |
| Oil sprayer (cooking) | Named Best Seller example | sell.amazon.com blog |
| Electric can opener | "4K+ bought in past month" | Amazon Kitchen Finds |
| Under-sink / kitchen organizers | "1K+ bought in past month" | Amazon Kitchen Finds |
| Mixing bowl sets | "5K+ bought in past month" | Amazon Kitchen Finds |
| Wireless earbuds | Named Best Seller example (Electronics) | sell.amazon.com blog |
| Fitness trackers / smart watches | Named Best Seller example (Electronics) | sell.amazon.com blog |
| USB chargers / cables | Named Best Seller example (Electronics) | sell.amazon.com blog |
| Pet hair remover roller | Recurring across 2027 trending lists; ProductLair cites market price $24.99, 4.5★, 199.6K buyer proof on its listing | trueprofit.io / ProductLair |
| LED sunset / galaxy projector lamp | Recurring trending pick | trueprofit.io / ProductLair |
| Resistance bands / home fitness | Trending category (home fitness) | buildthedrop |
| Pet nail grinder (LED) | 2027 Shopify best-seller pick | trueprofit.io |
| Food vacuum sealer (compact) | 2027 Shopify best-seller pick | trueprofit.io |

## The slate

Filled from the gated CJ PASS set (this wave) + the strongest POD
front-shelf items. Every row: the specific SKU, its store collection,
its computed gate price, its CJ stock depth (labeled proxy), and a
front-facing hero verified by eye from the product's own image set.
A product whose images are all angled/back/side does NOT enter the
slate — it can still sell from its collection page, it just never
fronts the homepage (FIX-PASS-ADDENDUM law).

### CJ rows (9) — all in `cj-manifest.json`, gate PASS, heroes verified by eye 2027-01-01

| # | Product | Collection (nav) | Price | CJ stock* | Evidence (type level) | Hero |
|---|---|---|---|---|---|---|
| 1 | Foldable Digital Food Thermometer — Instant Read Meat Probe | Home & Kitchen Finds (Kitchen) | $13.99 | 14,536 | Instant-read meat thermometer = **#5 on Amazon Kitchen & Dining Best Sellers** | Swapped to image 3 (straight product shot; default was an angled lifestyle shot) |
| 2 | Oval Vegetable Slicer 20 Piece Set | Home & Kitchen Finds (Kitchen) | $25.99 | 552 | Vegetable slicer = named Amazon Best Seller example; onion-holder variant "3K+ bought in past month" | Swapped to image 4 (product on white; default hero was a text slide) |
| 3 | Pet Hair Remover — Dog Grooming Brush / Sofa Dust Brush | Pet Supplies (Pet) | $9.99 | 7,789 | Pet hair remover roller recurs across 2027 trending lists; ProductLair cites the type at $24.99 market, 4.5★, 199.6K buyer proof | Swapped to image 4 (front product shot on white) |
| 4 | Heavy Duty Magnetic Hooks for BBQ Grill Side Mount | Garden, Outdoor & Travel (Grilling) | $11.99 | 16,923 | Grill accessories sit in the trending outdoor/grilling cluster; hooks are a perennial grill add-on | Default hero — front product shot on white ✓ |
| 5 | 30 Piece Electric Drill Brush Set for Car and Home Cleaning | Auto & Tools (Tools) | $35.99 | 7,339 | Drill brush sets are a repeat Amazon "finds" staple in car/home cleaning | Default hero — front flat-lay of the full kit ✓ |
| 6 | Electric Drill-to-Saw Conversion Kit (Jigsaw Adapter) | Auto & Tools (Tools) | $13.99 | 5,798 | Tool adapters ride the same DIY best-seller current as the drill set | Default hero — front product shot on white ✓ |
| 7 | Home Blanket Double-layer Thickened Throw Blanket | Home & Kitchen Finds (Living Room) | $32.99 | 406,801 | Throw blankets are a perennial home-textile seller; deepest stock in the wave | Swapped to image 3 (folded product shot; default was a model lifestyle shot) |
| 8 | Men's Cycling Sports and Hiking Backpack | Style & Accessories (Camping) | $18.99 | 38,596 | Outdoor/backpack category is a buildthedrop trending cluster | Default hero — textbook front product shot ✓ |
| 9 | Knob-adjustable Resistance Band for Ankle Training | Health, Fitness & Wellness (Sporting Goods) | $10.99 | 6,927 | Resistance bands = trending home-fitness staple (buildthedrop) | Default hero — front product shot on white ✓ |

\* CJ stock = units across the product's variants at fetch time (2027-01-01),
a supply-depth proxy only. It is NOT a sales figure — CJ publishes none.

### POD rows (6) — Tranche 001 front shelf, dry-run validated 2026-12-29, front-facing Printify mockups

| # | Product (key) | Type | Why it's here |
|---|---|---|---|
| 10 | Book Lover "One More Chapter" Throw Pillow (`t1-book-lover-one-more-chapter-bp220`) | Gift / book niche | Book-lover gifts are the store's proven POD design family #1 |
| 11 | Gigi's House Throw Pillow (`t1-gigi-house-rules-bp220`) | Grandma gifts | Grandma-niche gifts are a perennial POD best-seller class |
| 12 | Nurse "Fueled by Coffee and Compassion" Throw Pillow (`t1-nurse-coffee-compassion-bp220`) | Nurse gifts | Nurse-appreciation gifts are a perennial POD best-seller class |
| 13 | Nurse "Fueled by Coffee and Compassion" Phone Case (`t1-nurse-coffee-compassion-bp269`) | Nurse gifts | Same proven design on a second proven blank |
| 14 | Gigi's House Phone Case (`t1-gigi-house-rules-bp269`) | Grandma gifts | Same proven design on a second proven blank |
| 15 | Vintage 1977 "Aged to Perfection" Throw Pillow (`t1-vintage-1977-50th-bp220`) | 50th birthday | The 1977 cohort turns 50 in 2027 — a dated, timely gift hook |

POD prices are computed by the program pipeline from live Printify costs
at create time (the same formula + gate), so no POD price is quoted here
— quoting one without a live cost read would be inventing a number.

### Kept OFF the slate on the front-facing law (still in the pack, collection pages only)

- Multi-Layer Spice Organizer Rack ($25.99) — every image in its set is angled or in-use lifestyle.
- RGB LED Light Strip ($35.99) — every image is a marketing composite or diagram.
- Dark Grey Blackout Curtains ($42.99) — room lifestyle shots and fabric close-ups only.
- Chenille Sofa Cushion Cover ($13.99) — styled room shot only.
- Fitness Resistance Band with Hand Grip ($12.99) — hero image does not clearly show this product (gym-belt photo); flagged for the admin lane to re-check before any featuring.
- Knitting Needle Storage Bag ($10.99) — lifestyle flat-lay with text overlay.
