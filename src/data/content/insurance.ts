import type { ContentPage } from './types';

const UPDATED = '2026-12-28';

const PARITY = {
  label:
    'Centers for Medicare & Medicaid Services: Mental health parity rules for health plans',
  href: 'https://www.cms.gov/marketplace/private-health-insurance/mental-health-parity-addiction-equity',
};

/**
 * One page per accepted plan. Each has to say something true and particular to
 * that plan (who runs it, whose name is on the card, how to check). Do not add
 * copays or coverage promises: those depend on the member's own plan.
 */
export const insurancePages: ContentPage[] = [
  {
    path: '/insurance/aetna',
    kind: 'insurance',
    plan: 'Aetna',
    name: 'Aetna',
    h1: 'Therapist who accepts Aetna in Fort Thomas, KY',
    seoTitle: 'Aetna Therapist in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Kelly Baker Curry, LCSW accepts Aetna for individual therapy, in person in Fort Thomas and online in Kentucky and Ohio. How to check your benefits.',
    summary: 'Using Aetna for individual therapy, and what to check first.',
    lead: 'Yes, Kelly accepts Aetna for individual therapy. You can meet in person in Fort Thomas, online from Kentucky or Ohio, or a mix of both. Your copay and deductible depend on your own Aetna plan, so check before your first session.',
    sections: [
      {
        heading: 'What Aetna plans have in common, and what they don’t',
        paragraphs: [
          'Aetna runs many different plans, and it says itself that [mental health coverage varies by employer](https://www.aetna.com/individuals-families/mental-emotional-health.html). Two people with the same logo on their cards can owe very different amounts.',
          'If yours is a high-deductible plan, you may pay the full session cost until you reach the deductible. An [HSA](/resources/therapy-cost-and-insurance) can help with that.',
        ],
      },
      {
        heading: 'How to check your Aetna therapy benefits',
        paragraphs: [
          'Sign in to your Aetna member account or call the number on the back of your card. Ask:',
        ],
        bullets: [
          'Is Kelly Baker Curry, LCSW in network for my exact plan?',
          'What do I owe for outpatient mental health visits?',
          'How much of my deductible is left this year?',
          'Is a video session covered the same way as an office visit?',
        ],
      },
      {
        heading: 'What you can use Aetna for here',
        paragraphs: [
          'Aetna can be used for [individual therapy](/services/individual-therapy), including support for [anxiety](/specialties/anxiety-therapy), [depression](/specialties/depression-therapy), and [grief](/specialties/grief-counseling). Couples, family, coparenting, and divorce support sessions are [self-pay](/fees-insurance#couples-family-insurance), whichever insurance you have.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do I need a referral to use Aetna for therapy?',
        answer:
          'It depends on the plan. Many do not ask for one, but some do. The member number on your Aetna card can tell you.',
      },
      {
        question: 'Does Kelly take every Aetna plan?',
        answer:
          'Do not assume so. Insurers can run employer, Marketplace, Medicare, and Medicaid plans under one name, each with its own network. Share your plan details with the office and confirm with Aetna before your first visit.',
      },
      {
        question: 'Does Aetna cover online therapy?',
        answer:
          'Many plans do, but the details vary. Ask Aetna whether video sessions with a therapist in private practice are covered, and at what cost.',
      },
    ],
    related: [
      '/fees-insurance',
      '/services/individual-therapy',
      '/resources/therapy-cost-and-insurance',
      '/online-therapy',
    ],
    sources: [
      {
        label: 'Aetna: Mental and emotional health',
        href: 'https://www.aetna.com/individuals-families/mental-emotional-health.html',
      },
      {
        label: 'Aetna: Find a doctor',
        href: 'https://www.aetna.com/individuals-families/find-a-doctor.html',
      },
      PARITY,
    ],
    updated: UPDATED,
  },
  {
    path: '/insurance/cigna',
    kind: 'insurance',
    plan: 'Cigna',
    name: 'Cigna',
    h1: 'Therapist who accepts Cigna in Fort Thomas, KY',
    seoTitle: 'Cigna Therapist in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Looking for a therapist who takes Cigna near Cincinnati or Northern Kentucky? Kelly Baker Curry, LCSW accepts it for individual therapy. See how it works.',
    summary: 'Using Cigna, and why your paperwork may say Evernorth.',
    lead: 'Yes, Kelly accepts Cigna for individual therapy, in person at her Fort Thomas office or online in Kentucky and Ohio. When you check your benefits, you may see the name Evernorth. That is normal.',
    sections: [
      {
        heading: 'Why Cigna may send you to Evernorth',
        paragraphs: [
          'Cigna’s mental health benefits are [run by Evernorth Behavioral Health](https://www.cigna.com/individuals-families/shop-plans/plans-through-employer/mental-health-insurance-and-substance-use-benefits). A directory listing, a letter, or a phone menu may use that name instead of Cigna. It is the same coverage.',
          'When you look for a therapist, search under behavioral or mental health, not the general doctor listings.',
        ],
      },
      {
        heading: 'What to ask Cigna before you start',
        paragraphs: [
          'For plans through an employer, Cigna says mental health care sits inside the medical plan, without a separate deductible. The amount you owe still depends on your plan. Call the number on your card and ask:',
        ],
        bullets: [
          'Is Kelly Baker Curry, LCSW in network for my plan?',
          'What is my copay or coinsurance for outpatient therapy?',
          'Have I met my medical deductible?',
          'Are video sessions covered the same way?',
        ],
      },
      {
        heading: 'Using Cigna for individual therapy',
        paragraphs: [
          'Cigna can be used for [individual therapy](/services/individual-therapy) with Kelly. People often come for [anxiety](/specialties/anxiety-therapy), [stress and burnout](/specialties/stress-and-burnout), or a [major life change](/specialties/life-transitions). Couples, family, coparenting, and divorce support sessions are [self-pay](/fees-insurance#couples-family-insurance).',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Evernorth the same as Cigna?',
        answer:
          'Evernorth Behavioral Health is the company that administers Cigna’s mental health benefits. If you have Cigna, you may deal with Evernorth for therapy.',
      },
      {
        question: 'Can I use Cigna for couples therapy?',
        answer:
          'Not at this practice. Couples therapy is self-pay. Kelly can provide a superbill if you want to ask Cigna about out-of-network reimbursement.',
      },
      {
        question: 'What if I have Cigna through an Ohio employer?',
        answer:
          'Kelly is licensed in both Ohio and Kentucky. Ask Cigna whether your plan covers an office visit in Kentucky and a video visit from Ohio in the same way.',
      },
    ],
    related: [
      '/fees-insurance',
      '/services/individual-therapy',
      '/areas-served/cincinnati-ohio',
      '/resources/what-is-a-superbill',
    ],
    sources: [
      {
        label: 'Cigna: Mental health and substance use benefits',
        href: 'https://www.cigna.com/individuals-families/shop-plans/plans-through-employer/mental-health-insurance-and-substance-use-benefits',
      },
      PARITY,
    ],
    updated: UPDATED,
  },
  {
    path: '/insurance/blue-cross-blue-shield',
    kind: 'insurance',
    plan: 'BCBS',
    name: 'Blue Cross Blue Shield',
    h1: 'Therapist who accepts Anthem Blue Cross Blue Shield in Northern Kentucky',
    seoTitle: 'Anthem BCBS Therapist in Northern Kentucky | LCSW',
    metaDescription:
      'Therapist who accepts Anthem Blue Cross Blue Shield (BCBS) in Northern Kentucky, near Cincinnati. Individual therapy in Fort Thomas or online. What to check.',
    summary: 'BCBS and Anthem in Kentucky and Ohio, and what to ask.',
    lead: 'Yes, Kelly accepts Blue Cross Blue Shield (BCBS) for individual therapy. In Kentucky and Ohio, your card will most likely say Anthem. BCBS is a group of separate local companies, so start by finding out which one issued your card, then confirm your plan with them.',
    sections: [
      {
        heading: 'Which Blue Cross Blue Shield company do you have?',
        paragraphs: [
          'In Kentucky and Ohio, Blue Cross Blue Shield plans are usually sold under the name [Anthem](https://www.anthem.com/). If your employer is based in another state, your card may come from that state’s company instead.',
          'Not sure? The national [BCBS member page](https://www.bcbs.com/member-services) can point you to the right company. It asks for your employer’s ZIP code if you get coverage through work.',
        ],
      },
      {
        heading: 'What to ask before your first session',
        paragraphs: ['Call the number on your own card and ask:'],
        bullets: [
          'Is Kelly Baker Curry, LCSW in network for my plan?',
          'If my plan is from another state, how are therapists in Kentucky covered?',
          'What will I owe for each outpatient therapy visit?',
          'Do I have to meet a deductible first?',
          'Are video sessions covered while I am in Kentucky or Ohio?',
        ],
      },
      {
        heading: 'What your plan can cover here',
        paragraphs: [
          'You can use BCBS for [individual therapy](/services/individual-therapy) with Kelly, [in person](/areas-served/northern-kentucky) or [online](/online-therapy). Couples, family, coparenting, and divorce support sessions are [self-pay](/fees-insurance#couples-family-insurance).',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Anthem the same as Blue Cross Blue Shield?',
        answer:
          'Anthem is the Blue Cross Blue Shield company for much of Kentucky and Ohio. BCBS companies in other states use other names.',
      },
      {
        question: 'I live in Ohio. Can I use BCBS at a Kentucky office?',
        answer:
          'Many plans have a way to cover care across state lines, but not all do. Ask your plan about both the Fort Thomas office and online sessions.',
      },
      {
        question: 'Does Kelly take Anthem Medicaid or Medicare plans?',
        answer:
          'Do not assume so. These plans often have separate networks. Tell the office exactly which plan you have before you book.',
      },
    ],
    related: [
      '/fees-insurance',
      '/services/individual-therapy',
      '/areas-served/northern-kentucky',
      '/resources/therapy-cost-and-insurance',
    ],
    sources: [
      {
        label: 'Blue Cross Blue Shield Association: Member services',
        href: 'https://www.bcbs.com/member-services',
      },
      PARITY,
    ],
    updated: UPDATED,
  },
  {
    path: '/insurance/unitedhealthcare',
    kind: 'insurance',
    plan: 'UnitedHealthcare',
    name: 'UnitedHealthcare',
    h1: 'Therapist who accepts UnitedHealthcare in Fort Thomas, KY',
    seoTitle: 'UnitedHealthcare Therapist in Fort Thomas KY | LCSW',
    metaDescription:
      'Kelly Baker Curry, LCSW accepts UnitedHealthcare for individual therapy in Fort Thomas, KY and online. How Optum fits in and what to check first.',
    summary: 'Using UnitedHealthcare, and where Optum and UMR come in.',
    lead: 'Yes, Kelly accepts UnitedHealthcare for individual therapy, in person in Fort Thomas and online for clients in Kentucky and Ohio. Mental health benefits on these plans are often handled by a sister company, Optum.',
    sections: [
      {
        heading: 'UnitedHealthcare and Optum',
        paragraphs: [
          'Your card may say UnitedHealthcare while your therapy benefits are managed by Optum. The two belong to the same parent company. Optum’s member site, [Live and Work Well](https://www.liveandworkwell.com/), is one place to look up mental health benefits and therapists.',
          'If a representative says they cannot see therapy benefits, ask to be transferred to behavioral health.',
        ],
      },
      {
        heading: 'Check your UnitedHealthcare benefits first',
        paragraphs: ['Have your card with you and ask:'],
        bullets: [
          'Who manages my outpatient mental health benefits?',
          'Is Kelly Baker Curry, LCSW in network for my plan?',
          'What is my cost per session, and does the deductible apply?',
          'Do any visits need approval first?',
          'Is telehealth covered at the same rate?',
        ],
      },
      {
        heading: 'What you can use it for',
        paragraphs: [
          'UnitedHealthcare can be used for [individual therapy](/services/individual-therapy), such as work on [trauma](/specialties/trauma-therapy), [self-esteem](/specialties/self-esteem-therapy), or [anxiety](/specialties/anxiety-therapy). Couples, family, coparenting, and divorce support sessions are [self-pay](/fees-insurance#couples-family-insurance).',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Optum the same as UnitedHealthcare?',
        answer:
          'They are separate businesses under the same parent, UnitedHealth Group. Optum often manages the mental health side of UnitedHealthcare plans.',
      },
      {
        question: 'Does Kelly accept all UnitedHealthcare plans?',
        answer:
          'Networks can differ between employer, Marketplace, Medicare, and Medicaid plans. Confirm yours with the number on your card before your first appointment.',
      },
      {
        question: 'My card says UMR. Is that UnitedHealthcare?',
        answer:
          'UMR is a UnitedHealthcare company that runs health plans for employers. Kelly accepts UMR too. Your own plan’s rules apply, so call the number on your UMR card to confirm before your first visit.',
      },
      {
        question: 'What if I have not met my deductible?',
        answer:
          'You may pay the plan’s full allowed amount until you do. Ask UnitedHealthcare what that amount is, so the first bill is not a surprise.',
      },
    ],
    related: [
      '/fees-insurance',
      '/services/individual-therapy',
      '/insurance/umr',
      '/online-therapy',
    ],
    sources: [
      {
        label: 'UnitedHealthcare: Find a doctor',
        href: 'https://www.uhc.com/find-a-doctor',
      },
      {
        label: 'Optum: Live and Work Well member site',
        href: 'https://www.liveandworkwell.com/',
      },
      PARITY,
    ],
    updated: UPDATED,
  },
  {
    path: '/insurance/lyra',
    kind: 'insurance',
    plan: 'Lyra',
    name: 'Lyra',
    h1: 'Lyra therapist in Fort Thomas, KY',
    seoTitle: 'Lyra Therapist in Fort Thomas KY | Kelly Baker Curry, LCSW',
    metaDescription:
      'Does your employer offer Lyra? Kelly Baker Curry, LCSW accepts Lyra for individual therapy in Fort Thomas, KY and online. Here is how to get started.',
    summary: 'A benefit through work, often with sessions at no cost to you.',
    lead: 'Yes, Kelly accepts Lyra for individual therapy. Lyra is a mental health benefit that some employers offer. It is not a regular insurance plan, so you start in a different place.',
    sections: [
      {
        heading: 'How Lyra works',
        paragraphs: [
          'You sign up through Lyra, not with your insurance card. What you pay [depends on your employer’s plan](https://www.lyrahealth.com/faqs/). Many members get a set number of therapy sessions at no cost, and some have a copay after that.',
          'Members can choose in-person or video sessions. That fits well with [how Kelly works](/online-therapy).',
        ],
      },
      {
        heading: 'Starting therapy with Lyra',
        paragraphs: ['To use your Lyra benefit with Kelly:'],
        bullets: [
          'Check your benefits site, or ask HR, whether your employer offers Lyra',
          'Create an account and see how many sessions you have',
          'Ask whether Kelly Baker Curry, LCSW is available to you',
          '[Tell the office](/contact) you plan to use Lyra',
        ],
      },
      {
        heading: 'Plan for when covered sessions end',
        paragraphs: [
          'Ask early what happens after your covered sessions. Some employers let you continue through a health plan. You can also move to [self-pay](/fees-insurance), at $150 for a 50-minute individual session. Knowing this ahead of time means the work does not have to stop suddenly.',
        ],
      },
    ],
    faq: [
      {
        question: 'Will my employer know I am in therapy?',
        answer:
          'Ask Lyra exactly what it shares with your employer. Its privacy notice explains this, and it is a fair question to ask before you sign up.',
      },
      {
        question: 'Can I use Lyra for couples therapy with Kelly?',
        answer:
          'Couples, family, coparenting, and divorce support sessions are self-pay at this practice. The benefit can be used for individual therapy.',
      },
      {
        question: 'Do I need my health insurance card for Lyra?',
        answer:
          'You start with a Lyra account. Your health plan may matter later, if your employer’s benefit continues through it.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/specialties/stress-and-burnout',
      '/fees-insurance',
      '/resources/in-person-or-online-therapy',
    ],
    sources: [
      {
        label: 'Lyra Health: Frequently asked questions',
        href: 'https://www.lyrahealth.com/faqs/',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/insurance/medben',
    kind: 'insurance',
    plan: 'MedBen',
    name: 'MedBen',
    h1: 'Therapist who accepts MedBen in Fort Thomas, KY',
    seoTitle: 'MedBen Therapist in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Kelly Baker Curry, LCSW accepts MedBen for individual therapy in Fort Thomas, KY and online in Kentucky and Ohio. What members should ask before booking.',
    summary: 'For employees whose health plan is run by MedBen.',
    lead: 'Yes, Kelly accepts MedBen for individual therapy. MedBen runs health plans on behalf of employers, so your employer’s plan sets what therapy costs you.',
    sections: [
      {
        heading: 'What MedBen does',
        paragraphs: [
          '[MedBen](https://www.medben.com/) is based in Newark, Ohio. It is an administrator, which means your employer funds the plan and MedBen handles the claims and customer service.',
          'That matters for therapy. Two MedBen members with different employers can have different copays, networks, and rules.',
        ],
      },
      {
        heading: 'Look for a second name on your MedBen card',
        paragraphs: [
          'Employer plans like these often use a separate company’s network of doctors and therapists. If there is another logo on your card, mention it to the office. It can decide whether a session counts as in network.',
        ],
      },
      {
        heading: 'What to ask MedBen',
        paragraphs: [
          'Call the number on your card, or use the [member page](https://www.medben.com/members/), and ask:',
        ],
        bullets: [
          'Which provider network does my plan use?',
          'Is Kelly Baker Curry, LCSW in it?',
          'What do I pay for outpatient mental health visits?',
          'Are video sessions covered?',
        ],
      },
    ],
    faq: [
      {
        question: 'Is MedBen an insurance company?',
        answer:
          'For most members, it is a third-party administrator. Your employer pays for claims, and MedBen processes them.',
      },
      {
        question: 'Can MedBen be used for family or couples therapy?',
        answer:
          'At this practice it can be used for individual therapy only. Couples, family, coparenting, and divorce support sessions are self-pay.',
      },
      {
        question: 'Can I see Kelly online with MedBen?',
        answer:
          'Kelly offers online sessions in Kentucky and Ohio. Ask MedBen whether your employer’s plan covers video visits.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/fees-insurance',
      '/insurance/custom-design-benefits',
      '/resources/therapy-cost-and-insurance',
    ],
    sources: [
      { label: 'MedBen: Members', href: 'https://www.medben.com/members/' },
      PARITY,
    ],
    updated: UPDATED,
  },
  {
    path: '/insurance/custom-design-benefits',
    kind: 'insurance',
    plan: 'Custom Design Benefits',
    name: 'Custom Design Benefits',
    h1: 'Therapist who accepts Custom Design Benefits near Cincinnati',
    seoTitle: 'Custom Design Benefits Therapist Near Cincinnati & NKY',
    metaDescription:
      'Kelly Baker Curry, LCSW accepts Custom Design Benefits for individual therapy, in person in Fort Thomas, KY near Cincinnati and online. What to ask first.',
    summary: 'For members of this local employer plan administrator.',
    lead: 'Yes, Kelly accepts Custom Design Benefits for individual therapy. Her Fort Thomas office is just across the river from Cincinnati, and online sessions are available in Ohio and Kentucky.',
    sections: [
      {
        heading: 'A local plan administrator',
        paragraphs: [
          '[Custom Design Benefits](https://customdesignbenefits.com/) runs self-funded health plans for employers based in Ohio, Kentucky, and Indiana. Your employer pays the claims, and Custom Design Benefits manages the plan.',
        ],
      },
      {
        heading: 'If your card says TrueCost',
        paragraphs: [
          'TrueCost is a pricing model from Custom Design Benefits. It is an alternative to a traditional insurance network, so asking “is this therapist in network?” may not give you the full answer.',
          'Ask instead how your plan pays for outpatient therapy, and whether you could owe anything beyond your copay or deductible.',
        ],
      },
      {
        heading: 'What to ask Custom Design Benefits',
        paragraphs: ['Call the number on your card and ask:'],
        bullets: [
          'Do I have a TrueCost plan or a plan with a network?',
          'How are sessions with Kelly Baker Curry, LCSW covered?',
          'What will I owe per visit?',
          'Does it matter if I am in Ohio or Kentucky for a video session?',
        ],
      },
    ],
    faq: [
      {
        question: 'Do you have an office in Cincinnati?',
        answer:
          'No. The only office is in Fort Thomas, Kentucky, across the Ohio River. Ohio residents can visit in person, meet online, or do some of each.',
      },
      {
        question:
          'Can I use Custom Design Benefits for couples or family therapy?',
        answer:
          'No. At this practice, those services are self-pay. Kelly can provide a superbill if you want to ask your plan about reimbursement.',
      },
      {
        question: 'What should I send the office before my first visit?',
        answer:
          'Tell the office you have Custom Design Benefits. The office may ask for details from your card, because benefits may need to be checked before your appointment is confirmed.',
      },
    ],
    related: [
      '/areas-served/cincinnati-ohio',
      '/services/individual-therapy',
      '/fees-insurance',
      '/insurance/medben',
    ],
    sources: [
      {
        label: 'Custom Design Benefits',
        href: 'https://customdesignbenefits.com/',
      },
      PARITY,
    ],
    updated: UPDATED,
  },
  {
    path: '/insurance/umr',
    kind: 'insurance',
    plan: 'UMR',
    name: 'UMR',
    h1: 'Therapist who accepts UMR in Northern Kentucky',
    seoTitle: 'UMR Therapist in Northern Kentucky & Cincinnati | LCSW',
    metaDescription:
      'Therapist who accepts UMR for individual therapy in Fort Thomas, KY, near Cincinnati, and online. How UMR works, and what to ask before your first visit.',
    summary: 'What UMR is, which network you have, and what to ask.',
    lead: 'Yes, Kelly accepts UMR for individual therapy, in person in Fort Thomas and online for clients in Kentucky and Ohio. UMR runs health plans for employers, so what you pay depends on the plan your employer chose.',
    sections: [
      {
        heading: 'What UMR does',
        paragraphs: [
          'UMR is a UnitedHealthcare company, but it is not an insurance plan in the usual sense. Many larger employers pay for their workers’ health care themselves and hire UMR to handle the cards, claims, and phone calls.',
          'That is why two people with UMR cards can have very different therapy benefits. Your employer sets the rules, and UMR carries them out.',
        ],
      },
      {
        heading: 'Find the network on your card',
        paragraphs: [
          'UMR works with [many provider networks](https://www.umr.com/find-a-provider). Some carry the UnitedHealthcare name, and others belong to different companies. Look for a network name or a second logo on your card, and have it ready when you call.',
          'If you sign in at umr.com first, the provider search is limited to your own network.',
        ],
      },
      {
        heading: 'What to ask UMR about therapy',
        paragraphs: ['Call the toll-free number on your card and ask:'],
        bullets: [
          'Is Kelly Baker Curry, LCSW in network for my plan?',
          'Who handles my mental health benefits, UMR or someone else?',
          'What is my copay or coinsurance for outpatient therapy?',
          'Have I met my deductible, and does it apply to therapy?',
          'Are video sessions covered in Kentucky and Ohio?',
        ],
      },
      {
        heading: 'What you can use UMR for here',
        paragraphs: [
          'UMR can be used for [individual therapy](/services/individual-therapy), including support for [anxiety](/specialties/anxiety-therapy), [depression](/specialties/depression-therapy), and [burnout](/specialties/stress-and-burnout). Couples, family, coparenting, and divorce support sessions are [self-pay](/fees-insurance#couples-family-insurance).',
        ],
      },
    ],
    faq: [
      {
        question: 'Is UMR the same as UnitedHealthcare?',
        answer:
          'UMR is owned by UnitedHealthcare, but the plans are run separately. Use the phone number and website on your UMR card, not the general UnitedHealthcare line.',
      },
      {
        question: 'Will my employer know I am in therapy?',
        answer:
          'Privacy law limits what a health plan can share with an employer. If this worries you, ask UMR what your employer can see, or ask Kelly about paying directly.',
      },
      {
        question: 'Does UMR require a referral for therapy?',
        answer:
          'It depends on your employer’s plan. Ask whether you need a referral or prior approval when you call about your benefits.',
      },
    ],
    related: [
      '/insurance/unitedhealthcare',
      '/fees-insurance',
      '/services/individual-therapy',
      '/areas-served',
    ],
    sources: [
      {
        label: 'UMR: Find a provider',
        href: 'https://www.umr.com/find-a-provider',
      },
      PARITY,
    ],
    updated: '2026-12-29',
  },
  {
    path: '/insurance/medical-mutual',
    kind: 'insurance',
    plan: 'Medical Mutual',
    name: 'Medical Mutual',
    h1: 'Therapist who accepts Medical Mutual near Cincinnati',
    seoTitle: 'Medical Mutual Therapist Near Cincinnati & NKY | LCSW',
    metaDescription:
      'Therapist who accepts Medical Mutual of Ohio for individual therapy, in Fort Thomas, KY near Cincinnati, and online. SuperMed, and what to ask your plan.',
    summary: 'Using an Ohio plan at a Northern Kentucky office.',
    lead: 'Yes, Kelly accepts Medical Mutual for individual therapy. You can meet at her office in Fort Thomas, across the river from Cincinnati, or online if you are in Ohio or Kentucky.',
    sections: [
      {
        heading: 'An Ohio insurer that reaches Northern Kentucky',
        paragraphs: [
          'Medical Mutual is an Ohio company, so members often wonder whether they can see someone in Kentucky. Medical Mutual says its [SuperMed network](https://www.medmutual.com/About-Medical-Mutual/Our-Subsidiaries) covers Ohio and three Kentucky counties: Boone, Kenton, and Campbell. Fort Thomas is in Campbell County.',
          'Not every plan uses SuperMed, so check which network is printed on your card.',
        ],
      },
      {
        heading: 'HMO or PPO: why it matters',
        paragraphs: [
          'Medical Mutual notes that its HMO plans usually do not cover care outside the network, while PPO and POS plans may cover it at a lower level. If you have an HMO, confirm that Kelly is in your network before you book.',
          'You can look her up in the [Medical Mutual provider search](https://providersearch.medmutual.com/). Logging in first shows results for your own plan.',
        ],
      },
      {
        heading: 'What to ask Medical Mutual',
        paragraphs: ['Call the number on your card and ask:'],
        bullets: [
          'Is Kelly Baker Curry, LCSW in network for my exact plan?',
          'Is her Fort Thomas, Kentucky office covered the same as an Ohio office?',
          'What will I pay for each outpatient therapy visit?',
          'Does my deductible apply first?',
          'Are video sessions covered?',
        ],
      },
      {
        heading: 'What it can cover here',
        paragraphs: [
          'You can use Medical Mutual for [individual therapy](/services/individual-therapy). Couples, family, coparenting, and divorce support sessions are [self-pay](/fees-insurance#couples-family-insurance). If you live in Ohio, there is more about [therapy for Cincinnati and Ohio clients](/areas-served/cincinnati-ohio).',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I use Medical Mutual at a Kentucky therapist’s office?',
        answer:
          'Often, yes. Medical Mutual’s SuperMed network includes Campbell County, where the office is. Confirm that your own plan uses it and that Kelly is in network.',
      },
      {
        question: 'Does Kelly take Medical Mutual Medicare Advantage?',
        answer:
          'Do not assume so. Medicare plans often have separate networks. Tell the office exactly which plan you have before you book.',
      },
      {
        question: 'Is Medical Mutual the same as Blue Cross?',
        answer:
          'No. Medical Mutual is its own company. In Ohio, Blue Cross Blue Shield plans are usually sold under the Anthem name.',
      },
    ],
    related: [
      '/areas-served/cincinnati-ohio',
      '/fees-insurance',
      '/services/individual-therapy',
      '/online-therapy',
    ],
    sources: [
      {
        label: 'Medical Mutual: SuperMed network and subsidiaries',
        href: 'https://www.medmutual.com/About-Medical-Mutual/Our-Subsidiaries',
      },
      {
        label: 'Medical Mutual: Provider search',
        href: 'https://providersearch.medmutual.com/',
      },
      PARITY,
    ],
    updated: '2026-12-29',
  },
];
