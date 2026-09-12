# Topic Selection — Batch 2026-09-12

## Method

- Primary demand signal: Search Console impressions / queries supplied by editor
- Cannibalization check against 59 existing `content/articles` packages
- Score dimensions (0–5 each, max 50): GSC relevance, intent clarity, foreigner curiosity, daily-life fit, differentiation, cluster/internal-link, long-tail SEO, fact-checkability, Japanese perspective, future demand
- Threshold: prioritize ≥45; reject near-duplicates of existing intents

## Existing articles: reinforce, do NOT spin off

| Query / theme | Action | Target page |
|---|---|---|
| itadakimasu meaning / pronunciation / prayer | Improve existing | why-japanese-people-say-itadakimasu |
| why do japanese people bow / respect bow | Improve / cluster, no new bow spin | why-japanese-people-bow-instead-of-shaking-hands |
| masks / pollen / after covid | Cluster already covered | mask articles |
| packaging japan / plastic | Improve | packaging + plastic packaging |
| trash cans / bins | Improve | why-japanese-streets-often-have-no-trash-cans |
| tipping | Improve | why-japanese-people-rarely-tip-at-restaurants |
| free water/tea (230 imp, ~7 pos, 0 clicks) | **Priority title/meta/CTR fix** | why-japanese-restaurants-often-give-free-water-or-tea |
| konbini late / everything opens late | Improve | why-japanese-convenience-stores-are-open-so-late |
| toilets advanced | Covered | bathrooms + toilet buttons |
| houses so small | Covered | why-japanese-houses-are-so-small |
| eat while walking | Covered | why-japanese-people-rarely-eat-while-walking |
| copy machines at konbini | Covered inside services article | why-japanese-convenience-stores-have-so-many-services |
| genkan / shoes / slippers as standalone | Covered | shoes everywhere + homes feel different |
| separate toilet/bath / soak baths | Covered | bathrooms advanced |

## Rejected candidates (overlap / thin intent)

- Take off shoes / genkan / indoor slippers alone
- Toilet buttons / baths-vs-showers alone
- Konbini copy machines as sole article
- More bowing micro-articles (sorry/thank-you already exist)
- Platform “marked lines” alone (overlaps queue article)
- “Cities feel safe at night” as primary (stereotype / hard facts risk without careful framing — deferred)

## Selected 20 (status target: `review`)

| # | Slug | Title | Cluster | Score | Primary intent |
|---|---|---|---|---:|---|
| 1 | why-japanese-restaurants-say-irasshaimase | Why Do Japanese Restaurants Say “Irasshaimase”? | Food | 47 | Meaning + why staff shout greeting |
| 2 | why-japanese-restaurants-give-you-oshibori | Why Do Japanese Restaurants Give You a Wet Towel? | Food | 46 | Oshibori ritual at table |
| 3 | why-japanese-restaurants-serve-so-many-small-dishes | Why Do Japanese Restaurants Serve So Many Small Dishes? | Food | 45 | Ichiju-issai / set meal plating |
| 4 | why-japanese-supermarkets-have-so-many-prepared-foods | Why Do Japanese Supermarkets Have So Many Prepared Foods? | Shopping | 46 | Sozai / evening rush food |
| 5 | why-japanese-trains-have-women-only-cars | Why Do Japanese Trains Have Women-Only Cars? | Transportation | 48 | Joshi-senyo rules & history |
| 6 | why-japanese-train-stations-have-tactile-paving | Why Do Japanese Train Stations Have Tactile Paving? | Transportation | 46 | Tenji blocks accessibility |
| 7 | why-japanese-streets-have-so-many-utility-poles | Why Do Japanese Streets Have So Many Utility Poles? | Streets | 45 | Overhead wires / burial lag |
| 8 | why-japanese-schools-have-shoe-lockers | Why Do Japanese Schools Have Shoe Lockers? | School | 46 | Uwabaki / indoor shoes |
| 9 | why-japanese-schools-serve-kyushoku | Why Do Japanese Schools Serve Kyushoku? | School | 47 | School lunch system |
| 10 | why-japanese-students-wear-uniforms | Why Do Japanese Students Wear Uniforms? | School | 45 | Seifuku persistence |
| 11 | why-japanese-people-still-use-hanko | Why Do Japanese People Still Use Hanko? | Everyday admin | 45 | Personal seals vs signatures |
| 12 | why-japanese-cashiers-ask-about-point-cards | Why Do Japanese Cashiers Ask About Point Cards So Often? | Shopping | 45 | Point economy at register |
| 13 | why-japanese-hotels-provide-yukata-and-slippers | Why Do Japanese Hotels Provide Yukata and Slippers? | Travel | 44 | Inn hospitality kit |
| 14 | why-japanese-train-stations-have-so-many-signs | Why Do Japanese Train Stations Have So Many Signs? | Transportation | 46 | Wayfinding density |
| 15 | why-japanese-people-exchange-business-cards-so-carefully | Why Do Japanese People Exchange Business Cards So Carefully? | Work/Social | 45 | Meishi etiquette |
| 16 | why-japanese-onsen-and-sento-have-so-many-rules | Why Do Japanese Onsen and Sento Have So Many Rules? | Bathing | 47 | Public bath etiquette |
| 17 | why-japanese-people-use-ic-cards-everywhere | Why Do Japanese People Use IC Cards Everywhere? | Transportation | 46 | Suica/Pasmo daily use |
| 18 | why-japanese-trains-are-quiet | Why Are Japanese Trains So Quiet? | Transportation | 46 | Quiet car culture (draft complete) |
| 19 | why-japanese-people-say-ittekimasu-and-tadaima | Why Do Japanese People Say “Ittekimasu” and “Tadaima”? | Home/Social | 45 | Leaving/returning greetings |
| 20 | why-japanese-department-stores-have-depachika | Why Do Japanese Department Stores Have Huge Basement Food Halls? | Shopping/Food | 47 | Depachika phenomenon |

## Cluster plan (new → existing links)

- Food: water/tea, noren, tip, itadakimasu, eat-while-walking, konbini food
- Transportation: lines, on-time, announcements, escalators, phone, sleep, sidewalks, bikes
- School: students clean schools
- Shopping: cash tray, cash use, packaging, drugstore, konbini services
- Home: homes different, shoes, bathrooms, laundry, houses small
- Social: sumimasen, daijoubu, yoroshiku, gifts, bowing hub

## Human gate

All 20 ship with `status: review` (noindex). Do not set `published` without human approval.
