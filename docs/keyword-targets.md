# Keyword targets

Started 2026-12-29. Priorities are judgment calls based on fit, how close the searcher is to booking, and what showed up in a few sample searches. They are not search volumes. Check them against Search Console once it has data.

One page per search intent. If a page already covers a phrase, improve that page instead of adding another.

## Focus: paying clients (set 2026-12-29)

Put pages for people ready to book ahead of general articles. Free-help content supports trust and links, but it is not the priority.

| Target phrases                                              | Page                                           | Pays by           |
| ----------------------------------------------------------- | ---------------------------------------------- | ----------------- |
| couples therapy cincinnati, marriage counseling cincinnati  | `/areas-served/couples-therapy-cincinnati`     | Self-pay, $175    |
| coparenting therapy / counseling cincinnati                 | `/areas-served/coparenting-therapy-cincinnati` | Self-pay, $225    |
| divorce counseling northern kentucky                        | `/specialties/divorce-counseling`              | $150 or insurance |
| therapist hyde park cincinnati, therapist anderson township | `/areas-served/cincinnati-east-side`           | Either            |
| therapist newport ky, bellevue, cold spring, alexandria     | `/areas-served/campbell-county-ky`             | Either            |
| therapist covington ky, fort mitchell                       | `/areas-served/covington-fort-mitchell-ky`     | Either            |
| therapist florence ky, union ky                             | `/areas-served/florence-union-ky`              | Either            |
| anthem therapist northern kentucky                          | `/insurance/blue-cross-blue-shield`            | Insurance         |
| umr therapist northern kentucky / cincinnati                | `/insurance/umr`                               | Insurance         |
| medical mutual therapist cincinnati                         | `/insurance/medical-mutual`                    | Insurance         |

UMR and Medical Mutual confirmed as accepted on 2026-12-29. Next step: add Cigna and Blue Cross Blue Shield to the structured insurance list on Psychology Today, where only the profile text mentions them.

## Tier 1: people ready to book

| Target phrases                                                                | Page                                               | Status                                                                  |
| ----------------------------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| therapist fort thomas ky, counseling fort thomas ky                           | `/`                                                | Live                                                                    |
| couples therapy fort thomas, marriage counseling fort thomas ky               | `/services/couples-therapy`                        | Title updated to include marriage counseling                            |
| marriage counseling northern kentucky, couples counseling nky                 | `/resources/marriage-counseling-northern-kentucky` | New                                                                     |
| coparenting therapy, coparenting counseling near me / cincinnati / nky        | `/services/coparenting-therapy`                    | Live. Best opening: sample search found almost no dedicated local pages |
| northern kentucky therapist, therapist near newport / bellevue / covington ky | `/areas-served/northern-kentucky`                  | Live, now links to local guides                                         |
| anxiety therapist, grief counseling, trauma therapy + fort thomas / nky       | `/specialties/*`                                   | Live                                                                    |
| therapist that takes [plan] northern kentucky                                 | `/insurance/*`                                     | Live                                                                    |

## Tier 2: local help, earns links and trust

| Target phrases                                                            | Page                                                   | Status |
| ------------------------------------------------------------------------- | ------------------------------------------------------ | ------ |
| grief support groups northern kentucky, grief counseling nky              | `/resources/grief-support-northern-kentucky`           | New    |
| free counseling northern kentucky, mental health urgent care covington ky | `/resources/mental-health-resources-northern-kentucky` | New    |
| coparenting northern kentucky, 50/50 custody kentucky                     | `/resources/coparenting-in-northern-kentucky`          | New    |

## Tier 3: wider questions

| Target phrases                                                                  | Page                                           | Status |
| ------------------------------------------------------------------------------- | ---------------------------------------------- | ------ |
| parallel parenting vs coparenting                                               | `/resources/parallel-parenting-vs-coparenting` | New    |
| does insurance cover couples therapy, what is a superbill, lcsw vs psychologist | existing guides                                | Live   |

## Next pages (need Kelly's yes first)

| Idea                                     | Target phrases                                       | Question for Kelly                                    |
| ---------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------- |
| Discernment: stay or separate            | discernment counseling cincinnati                    | Does she offer it, and has she trained in it?         |
| Therapy for new parents                  | postpartum therapist northern kentucky               | Does she want this work?                              |
| Reunification therapy                    | reunification therapy cincinnati / northern kentucky | TherapyFinder lists it at $185. Does she still do it? |
| Therapy for teachers                     | therapist for teachers, teacher burnout              | Former teacher, so a real point of difference         |
| Caregivers of aging parents              | caregiver stress therapy                             | Does she see many?                                    |
| First-generation and Appalachian clients | first generation college student therapy             | Fits her own story. Would she write some of it?       |

## Do not do

- One page per town with the name swapped. Google treats these as doorway pages.
- Several pages for the same phrase ("marriage counselor", "marriage therapist").

## Upkeep

Recheck phone numbers, group times, and Kentucky law in `src/data/content/guides.ts` every six months.
