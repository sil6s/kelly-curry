# SEO plan

## Before deploying

- [x] Set the real phone number in `src/data/practice.ts` (`PHONE`).
- [ ] Kelly reads every page in `src/data/content/` and corrects anything that does not match how she practices.
- [x] Insurance list settled: Aetna, Cigna, BCBS, UnitedHealthcare, UMR, Medical Mutual, MedBen, Custom Design Benefits, Lyra (`src/data/insurance.ts`).
- [ ] Confirm the "over 13 years" claim, the office hours, and Friday virtual sessions.

## Right after deploying

- [ ] Google Search Console: verify the domain, submit `/sitemap.xml`, request indexing for `/`, `/fees-insurance`, and the service pages.
- [ ] Bing Webmaster Tools: import from Search Console.
- [ ] Add `www.kbc-therapy.com` in Vercel and DNS, redirecting to the bare domain. It does not resolve today.

## Off-site (matters most for local rankings)

- [ ] Google Business Profile: same name, address, phone, and hours as the site. Add services, photos, and a link to the site.
- [ ] Psychology Today and TherapyFinder: listings at 337 Tower Hill Road use "Kelly Curry Thomas" and "Kelly A Thomas". If they are Kelly's, update the name, rates, and link.
- [ ] Links from places with a real connection: NKU alumni, local physicians, attorneys who refer coparenting cases, community groups.
- [ ] Do not ask clients for reviews. Social work ethics codes restrict soliciting testimonials from clients.

## Pages

| Section | Purpose |
| --- | --- |
| `/services/*` | Who is in the room (individual, couples, family, coparenting) |
| `/specialties/*` | The concern someone searches for (anxiety, grief, ...) |
| `/approach/*` | CBT, ACT, EFT |
| `/areas-served/*`, `/online-therapy` | Northern Kentucky, Cincinnati and Ohio, virtual sessions |
| `/insurance/*` | "Therapist who takes [plan]" searches |
| `/resources/*` | Questions people ask before starting |

To add a page, add an entry in `src/data/content/`. The route, metadata, structured data, and sitemap entry follow. A related link to a page that does not exist fails the build.

Avoid one page per town with the name swapped. Google treats those as doorway pages.

## Kelly to approve (added 2026-12-28)

- [ ] `/specialties/rebuilding-trust` (infidelity)
- [ ] `/specialties/blended-families`
- [ ] Seven `/insurance/*` pages: confirm she is in network with each, and which plan types (Medicare, Medicaid, Marketplace) she does not take
- [ ] "In person, online, or a mix": confirm in person Mon to Thu and online on Fridays still holds
- [ ] Six new guides in `src/data/content/posts.ts`

## Next, once Search Console shows what people search for

- Therapy for new parents
- Discernment: deciding whether to stay or separate

Only write these if Kelly wants that work.
