import type { ContentPage } from './types';

/**
 * Pages for people nearby who are ready to book. Each covers a whole side of
 * town, not a single suburb, and has to say something that is only true there.
 * Drive times are to central Fort Thomas without traffic, rounded up.
 */
const UPDATED = '2026-12-29';

export const nearbyAreas: ContentPage[] = [
  {
    path: '/areas-served/campbell-county-ky',
    kind: 'area',
    name: 'Newport & Campbell County, KY',
    h1: 'Therapist near Newport, Bellevue, and Campbell County, KY',
    seoTitle: 'Therapist Near Newport & Campbell County KY | LCSW',
    metaDescription:
      'Therapist for Newport, Bellevue, Highland Heights, Cold Spring, and Alexandria, KY. In person in Fort Thomas. Individual, couples, and coparenting therapy.',
    summary:
      'For Newport, Bellevue, Dayton, Highland Heights, Cold Spring, and Alexandria.',
    lead: 'Kelly Baker Curry, LCSW grew up in Campbell County and sees clients at her home office in Fort Thomas. From Newport, Bellevue, or Highland Heights, it is usually about a 10-minute drive. She works with adults, couples, families, and co-parents.',
    sections: [
      {
        heading: 'How far is it?',
        paragraphs: [
          'Fort Thomas sits in the middle of the northern half of the county, so most trips are short. Without traffic, allow about:',
        ],
        bullets: [
          '10 to 15 minutes from Newport, Bellevue, or Dayton',
          '10 minutes from Highland Heights or Southgate',
          '10 to 15 minutes from Cold Spring',
          '20 to 25 minutes from Alexandria',
        ],
      },
      {
        heading: 'Close to home, and still private',
        paragraphs: [
          'In a county this connected, people worry about running into someone they know. The office is a house at the top of a long driveway, not a clinic with a busy lobby.',
          'If you would still rather not be seen coming and going, you can meet [online](/online-therapy) on Fridays.',
        ],
      },
      {
        heading: 'What people come in for',
        paragraphs: [
          'Some clients come alone, for [anxiety](/specialties/anxiety-therapy), [grief](/specialties/grief-counseling), or [burnout](/specialties/stress-and-burnout). Others come as a pair, for [couples therapy](/services/couples-therapy) or [premarital counseling](/specialties/premarital-counseling). Parents who have separated come for [coparenting therapy](/services/coparenting-therapy).',
        ],
      },
      {
        heading: 'Cost and insurance',
        paragraphs: [
          'Individual therapy is $150 for 50 minutes, and Kelly accepts [Aetna](/insurance/aetna), [Cigna](/insurance/cigna), [Anthem and other Blue Cross Blue Shield plans](/insurance/blue-cross-blue-shield), [UnitedHealthcare](/insurance/unitedhealthcare), [UMR](/insurance/umr), [Medical Mutual](/insurance/medical-mutual), [MedBen](/insurance/medben), [Custom Design Benefits](/insurance/custom-design-benefits), and [Lyra](/insurance/lyra).',
          'Couples therapy is $175, family therapy is $200, and coparenting therapy or divorce support is $225. Those three are self-pay.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is there a therapist near Newport, KY who takes insurance?',
        answer:
          'Yes. Kelly’s office is in Fort Thomas, about 10 to 15 minutes from Newport, and she accepts several insurance plans for individual therapy. Check your own plan before the first visit.',
      },
      {
        question: 'Can I come before or after work?',
        answer:
          'In-person sessions run Monday to Thursday, 9am to 6pm. If those hours are hard, ask about a Friday video session.',
      },
      {
        question: 'Do you see NKU students and staff?',
        answer:
          'Kelly works with adults, and Highland Heights is about 10 minutes away. She is also a three-time NKU graduate.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/services/couples-therapy',
      '/fees-insurance',
      '/areas-served/northern-kentucky',
    ],
    sources: [],
    updated: UPDATED,
  },
  {
    path: '/areas-served/covington-fort-mitchell-ky',
    kind: 'area',
    name: 'Covington & Fort Mitchell, KY',
    h1: 'Therapist near Covington, Fort Mitchell, and Kenton County, KY',
    seoTitle: 'Therapist Near Covington & Fort Mitchell KY | LCSW',
    metaDescription:
      'Therapist for Covington, Fort Mitchell, Fort Wright, and Edgewood, KY. Private home office in Fort Thomas or online. Couples and individual therapy.',
    summary:
      'For Covington, Fort Mitchell, Fort Wright, Edgewood, and Crestview Hills.',
    lead: 'If you live in Kenton County, you can see Kelly Baker Curry, LCSW in person in Fort Thomas, about 15 minutes from Covington and 20 from Fort Mitchell without traffic. You can also meet online, or do some of each.',
    sections: [
      {
        heading: 'Why drive across the Licking River?',
        paragraphs: [
          'There are therapists in Kenton County, and one of them may suit you. People who choose Kelly often want something particular: one therapist who stays with them, a house in place of a clinic, or someone who works with couples and co-parents as well as individuals.',
          'A little distance can help too. A few quiet minutes in the car, before and after, gives you time to arrive and time to settle before you walk back into your own kitchen.',
        ],
      },
      {
        heading: 'Making a weekly drive realistic',
        paragraphs: [
          'Weekly therapy only works if you can keep it up. A few things that help:',
        ],
        bullets: [
          'Pick a midday or early afternoon time, when the interstates are lighter',
          'Alternate: one session in Fort Thomas, the next by video on a Friday',
          'As a couple, choose the time first and the format second',
          'Ask for the same slot each week, so it becomes routine',
        ],
      },
      {
        heading: 'Couples and co-parents in Kenton County',
        paragraphs: [
          'If you are comparing options for couples therapy, this guide to [marriage counseling in Northern Kentucky](/resources/marriage-counseling-northern-kentucky) covers what to ask and what it costs.',
          'If you are separated and one of you lives in Campbell County and the other in Kenton, Fort Thomas can serve as neutral ground for [coparenting therapy](/services/coparenting-therapy).',
        ],
      },
      {
        heading: 'Cost and insurance',
        paragraphs: [
          'A 50-minute individual session is $150, and [several insurance plans are accepted](/fees-insurance). Couples therapy is $175, family therapy is $200, and coparenting therapy or divorce support is $225, all self-pay.',
        ],
      },
    ],
    faq: [
      {
        question: 'Does Kelly have a Covington office?',
        answer:
          'No. The only office is in Fort Thomas, about 15 minutes from Covington without traffic. Online sessions are also available.',
      },
      {
        question: 'Can we do couples therapy online from Kenton County?',
        answer:
          'Yes. Kelly offers video sessions on Fridays for couples who are in Kentucky or Ohio at the time.',
      },
      {
        question: 'Which insurance plans are accepted?',
        answer:
          'For individual therapy: Aetna, Cigna, Blue Cross Blue Shield, UnitedHealthcare, UMR, Medical Mutual, MedBen, Custom Design Benefits, and Lyra. Couples, family, coparenting, and divorce support sessions are self-pay.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/services/individual-therapy',
      '/resources/in-person-or-online-therapy',
      '/areas-served/northern-kentucky',
    ],
    sources: [],
    updated: UPDATED,
  },
  {
    path: '/areas-served/florence-union-ky',
    kind: 'area',
    name: 'Florence & Boone County, KY',
    h1: 'Therapy for Florence, Union, and Boone County, KY',
    seoTitle: 'Therapist for Florence, Union & Boone County KY | LCSW',
    metaDescription:
      'Therapy for Florence, Union, Burlington, and Hebron, KY. Meet online from home, or in person in Fort Thomas. Individual, couples, and coparenting therapy.',
    summary:
      'For Florence, Union, Burlington, and Hebron, mostly online with visits when you want them.',
    lead: 'From Boone County, many people will find online therapy the easier choice, with an office visit when it matters. Kelly Baker Curry, LCSW offers both. Fort Thomas is about 25 minutes from Florence and 35 from Union without traffic.',
    sections: [
      {
        heading: 'A plan that fits the distance',
        paragraphs: [
          'Driving from Union to Fort Thomas and back takes over an hour. Every week, that is a lot to ask of a full schedule. Some ways to make it work:',
        ],
        bullets: [
          'Start in person, so you can get a feel for each other, then move online',
          'Meet by video most Fridays, and come in for the sessions that feel bigger',
          'Stay online the whole time, if you have a private place to talk',
        ],
      },
      {
        heading: 'Therapy around a family schedule',
        paragraphs: [
          'If your week is built around practices, homework, and two commutes, therapy tends to fall to the bottom of the list. A video session takes 50 minutes, with no sitter for the drive.',
          'Parents often come for [stress and burnout](/specialties/stress-and-burnout), for a marriage that has turned into logistics, or for a [blended family](/specialties/blended-families) that is still finding its feet. Kelly is a mother of three and a former teacher, so the school calendar needs no explaining.',
        ],
      },
      {
        heading: 'When it is worth the drive',
        paragraphs: [
          'Some work goes better in the same room: a hard conversation between partners, a first session after a [breach of trust](/specialties/rebuilding-trust), or any time that home is not private enough to speak freely. In-person sessions are Monday to Thursday, 9am to 6pm.',
        ],
      },
      {
        heading: 'Cost and insurance',
        paragraphs: [
          'Fees are the same online and in person: $150 for individual therapy, $175 for couples, $200 for families, and $225 for co-parents. [Insurance](/fees-insurance) can be used for individual therapy. Ask your plan whether it covers video sessions.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is online therapy private enough if my family is home?',
        answer:
          'It can be. Headphones, a closed door, and a fan or white noise outside it help a lot. Some people take sessions from a parked car.',
      },
      {
        question: 'Do I have to come to Fort Thomas at all?',
        answer:
          'Not necessarily. Many clients can meet online the whole time. Kelly will tell you if she thinks meeting in person would serve you better.',
      },
      {
        question: 'Does Kelly offer couples therapy for Florence, KY couples?',
        answer:
          'Yes, online on Fridays or in person in Fort Thomas. A 50-minute session is $175.',
      },
    ],
    related: [
      '/online-therapy',
      '/services/couples-therapy',
      '/services/individual-therapy',
      '/areas-served/northern-kentucky',
    ],
    sources: [],
    updated: UPDATED,
  },
  {
    path: '/areas-served/cincinnati-east-side',
    kind: 'area',
    name: 'Hyde Park & East Cincinnati',
    h1: 'Therapist near Hyde Park, Mt. Lookout, and Anderson Township',
    seoTitle: 'Therapist Near Hyde Park & Anderson, Cincinnati | LCSW',
    metaDescription:
      'Private-practice therapist about 20 minutes from Hyde Park, Mt. Lookout, and Anderson Township. Licensed in Ohio and Kentucky. In person or online.',
    summary:
      'For Hyde Park, Mt. Lookout, Oakley, and Anderson, about 20 minutes away.',
    lead: 'The east side of Cincinnati is closer to Fort Thomas than it looks. Hyde Park, Mt. Lookout, and Anderson Township are each about 20 minutes away without traffic. Kelly Baker Curry is licensed in Ohio and Kentucky, so you can come to the office, meet online from home, or mix the two.',
    sections: [
      {
        heading: 'Getting there from the east side',
        paragraphs: [
          'From Anderson, I-275 crosses the river right by Fort Thomas. From Hyde Park, Oakley, or Mt. Lookout, you can head downtown and take I-471 south. Both routes keep you out of the I-71/75 bridge traffic on the west side of downtown.',
          'At the end is a house at the top of a wooded driveway, not a medical building.',
        ],
      },
      {
        heading: 'What you get with a small practice',
        paragraphs: [
          'You see Kelly every time. There is no matching system, and you are not passed to whoever has an opening. Kelly keeps her practice small on purpose.',
          'She is warm and also direct. If you have tried therapy where someone nodded for an hour, you may notice the difference.',
        ],
      },
      {
        heading: 'Couples, co-parents, and individuals',
        paragraphs: [
          'East side couples can read more about [couples therapy for Cincinnati couples](/areas-served/couples-therapy-cincinnati). If you are raising children across two homes, see [coparenting therapy for Cincinnati parents](/areas-served/coparenting-therapy-cincinnati).',
          'For yourself, Kelly works with [anxiety](/specialties/anxiety-therapy), [grief](/specialties/grief-counseling), [burnout](/specialties/stress-and-burnout), [divorce](/specialties/divorce-counseling), and [life transitions](/specialties/life-transitions).',
        ],
      },
      {
        heading: 'Fees and Ohio insurance plans',
        paragraphs: [
          'Individual therapy is $150 for 50 minutes. Kelly accepts [several plans](/fees-insurance), including [Anthem](/insurance/blue-cross-blue-shield), [Medical Mutual](/insurance/medical-mutual), and [Custom Design Benefits](/insurance/custom-design-benefits). If your plan is from an Ohio employer, ask whether it covers a Kentucky office as well as video sessions.',
          'Couples therapy is $175, family therapy is $200, and coparenting therapy or divorce support is $225, all self-pay.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can an Ohio resident see a therapist in Kentucky?',
        answer:
          'Yes. Kelly is licensed in both states, so you can come to the Fort Thomas office or meet online from Ohio.',
      },
      {
        question: 'Is there an office in Hyde Park or Anderson?',
        answer:
          'No. The only office is in Fort Thomas, about 20 minutes from either one without traffic.',
      },
      {
        question: 'Will my Ohio insurance work in Fort Thomas?',
        answer:
          'It may, for individual therapy. Plans treat out-of-state offices differently, so call the number on your card and ask about both in-person and video sessions.',
      },
    ],
    related: [
      '/areas-served/couples-therapy-cincinnati',
      '/areas-served/cincinnati-ohio',
      '/services/individual-therapy',
      '/fees-insurance',
    ],
    sources: [],
    updated: UPDATED,
  },
  {
    path: '/areas-served/couples-therapy-cincinnati',
    kind: 'area',
    name: 'Couples Therapy for Cincinnati',
    h1: 'Couples therapy and marriage counseling for Cincinnati couples',
    seoTitle: 'Couples Therapy Cincinnati | Marriage Counseling, LCSW',
    metaDescription:
      'Couples therapy and marriage counseling for Cincinnati couples, in person just across the river or online in Ohio. $175 per session. Licensed in OH and KY.',
    summary:
      'Marriage counseling just across the river, or online anywhere in Ohio. $175 a session.',
    lead: 'Kelly Baker Curry works with Cincinnati couples in two ways: in person at her quiet home office in Fort Thomas, about 15 minutes from downtown without traffic, or by video anywhere in Ohio. A 50-minute session is $175, and neither of you needs a diagnosis.',
    checklist: {
      title: 'You might be ready for couples therapy if',
      items: [
        'You have had the same fight so often you could do both parts',
        'You are kind to each other, and not close',
        'There has been an affair, or a secret that came out',
        'You disagree about children, money, or family, and it has stalled',
        'You are engaged and want to start well',
        'One of you is unsure about staying',
      ],
    },
    sections: [
      {
        heading: 'What happens in the room',
        paragraphs: [
          'You will each get to say how things look from your side, without being interrupted. Then Kelly helps you find the pattern: what one of you does when you are hurt, how the other takes it, and how fast it goes from there.',
          'She draws on [emotionally focused therapy](/approach/emotionally-focused-therapy). The aim is for the two of you to notice the pattern sooner, say what is underneath it, and find your way back to each other without days of silence.',
          'She will not pick a side. She will be direct with both of you.',
        ],
      },
      {
        heading: 'Neutral ground, a short drive away',
        paragraphs: [
          'Leaving the city for an hour can help. You are out of the house, away from work, and somewhere neither of you has argued before. From downtown, it is a straight run down I-471.',
          'If you are coming from two different workplaces, you can meet there.',
        ],
      },
      {
        heading: 'Online couples therapy in Ohio',
        paragraphs: [
          'Kelly holds an Ohio license (LISW), so you can meet by video on Fridays from anywhere in the state. Sit side by side at one screen if you can. If one of you travels, ask about joining from separate places. You each need to be in Ohio or Kentucky during the session.',
          'Meeting in person is often better when arguments run hot. Kelly will tell you what she recommends.',
        ],
      },
      {
        heading: 'Why couples therapy here is self-pay',
        paragraphs: [
          'Insurance generally pays to treat one person’s diagnosis. Paying directly means nobody has to be labeled the patient, and your sessions can be about the relationship. If you want to check your out-of-network benefits, Kelly can provide a [superbill](/resources/what-is-a-superbill), though many plans do not reimburse couples work.',
        ],
      },
      {
        heading: 'If you do not feel safe',
        paragraphs: [
          'Couples therapy is not the right place to start if you are afraid of your partner. The [National Domestic Violence Hotline](https://www.thehotline.org/) can help you think through what to do, at any hour, at 1-800-799-7233.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much does couples therapy cost in Cincinnati?',
        answer:
          'Prices vary by provider. In a few local listings checked in December 2026, couples rates ran from about $150 to $240 a session. Kelly charges $175 for 50 minutes.',
      },
      {
        question: 'Do we have to live in Kentucky?',
        answer:
          'No. Kelly is licensed in Ohio and Kentucky. Ohio couples can come to the office or meet online.',
      },
      {
        question: 'Do you offer evening or weekend couples sessions?',
        answer:
          'In-person sessions are Monday to Thursday, 9am to 6pm, and video sessions are on Fridays. Ask about late afternoon openings.',
      },
      {
        question: 'What if only one of us wants to come?',
        answer:
          'You can start with individual therapy. It can help you decide what you want and how to talk to your partner about it.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/specialties/rebuilding-trust',
      '/specialties/premarital-counseling',
      '/resources/ask-your-partner-to-try-couples-therapy',
    ],
    sources: [],
    updated: UPDATED,
  },
  {
    path: '/areas-served/coparenting-therapy-cincinnati',
    kind: 'area',
    name: 'Coparenting Therapy for Cincinnati',
    h1: 'Coparenting therapy for Cincinnati and Northern Kentucky parents',
    seoTitle: 'Coparenting Therapy & Counseling Cincinnati | LCSW, OH & KY',
    metaDescription:
      'Coparenting counseling for Cincinnati and Northern Kentucky parents, with one therapist licensed in both states. In person or online. $225 per session.',
    summary:
      'One therapist licensed in both states, for parents on either side of the river.',
    lead: 'When parents separate around Cincinnati, one of them often ends up on the other side of the river. Kelly Baker Curry is licensed in Ohio and Kentucky, so you can work with one coparenting therapist wherever each of you lives. A 50-minute session is $225.',
    checklist: {
      title: 'Coparenting counseling can help when',
      items: [
        'A simple schedule change takes 30 messages',
        'Your child has started keeping secrets between homes',
        'You cannot agree on school, screens, or a new partner',
        'Handoffs leave everyone tense',
        'You have a court order, and still argue about what it means day to day',
        'You used to manage well, and something has changed',
      ],
    },
    sections: [
      {
        heading: 'Two states, one conversation',
        paragraphs: [
          'Therapists are licensed state by state. If one parent is in Ohio and the other in Kentucky, a therapist with only one license may not be able to meet with you both online. Kelly holds both.',
          'The two states also use different words. Ohio courts usually say “shared parenting,” and Kentucky courts say “joint custody.” Your attorney can explain what your order requires. Coparenting therapy is about how the two of you carry it out.',
        ],
      },
      {
        heading: 'What you will work on',
        paragraphs: [
          'Sessions are practical and stay on your child. You might leave with:',
        ],
        bullets: [
          'One agreed way to send messages, and how soon to answer',
          'A handoff routine that your child can count on',
          'The short list of rules that will match in both homes',
          'A way to raise a problem without reopening the relationship',
          'A plan for the next hard thing, such as holidays or a new school',
        ],
      },
      {
        heading: 'If you cannot be in the same room',
        paragraphs: [
          'You can meet by video on Fridays, and you can ask about joining from separate places. Some parents start online because it feels calmer, and meet in person later. Fort Thomas is neutral ground, and the office has no crowded waiting room.',
          'If direct contact always goes badly, [parallel parenting](/resources/parallel-parenting-vs-coparenting) may be a better goal, and Kelly can help you set that up.',
        ],
      },
      {
        heading: 'What coparenting therapy is not',
        paragraphs: [
          'It is not mediation, a custody evaluation, legal advice, or testimony for either side. If a judge has ordered a certain service, show the order to your attorney and ask whether coparenting therapy meets it before you book.',
          'If there has been abuse, speak with an attorney or advocate before you agree to joint sessions.',
        ],
      },
      {
        heading: 'Why Kelly',
        paragraphs: [
          'Before opening her practice, Kelly was a special education teacher and worked in school counseling and mental health court. She has seen what conflict between adults looks like from a child’s desk, and she keeps the conversation there.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much does coparenting counseling cost?',
        answer:
          'A 50-minute session with Kelly is $225. It is self-pay. Ask the office how payment can work when two parents are involved.',
      },
      {
        question: 'Can we meet online if we live in different states?',
        answer:
          'Yes, as long as each of you is in Ohio or Kentucky during the session. Ask when you reach out, so the office can set it up.',
      },
      {
        question: 'What if my co-parent says no?',
        answer:
          'You can start with individual therapy. Changing your own side of the exchange, such as what you answer and how fast, can lower the temperature.',
      },
      {
        question: 'Is it for parents who were never married?',
        answer:
          'Yes. It is for any two people who are raising a child from separate homes.',
      },
    ],
    related: [
      '/services/coparenting-therapy',
      '/resources/coparenting-in-northern-kentucky',
      '/resources/parallel-parenting-vs-coparenting',
      '/specialties/divorce-counseling',
    ],
    sources: [],
    updated: UPDATED,
  },
];

export const divorceCounseling: ContentPage = {
  path: '/specialties/divorce-counseling',
  kind: 'specialty',
  name: 'Divorce Support',
  h1: 'Divorce support and counseling in Fort Thomas, KY',
  seoTitle: 'Divorce Support & Counseling in Northern Kentucky | LCSW',
  metaDescription:
    'Divorce support in Fort Thomas, KY and online in Kentucky and Ohio, with an LCSW. Help before, during, and after a divorce or separation. Self-pay.',
  summary: 'Support for you before, during, and after a divorce or separation.',
  lead: 'Divorce support is for you while a marriage or long relationship is ending. It gives you a steady place to grieve, make decisions with a clearer head, and work out who you are on the other side. Kelly sees adults in Fort Thomas and online in Kentucky and Ohio.',
  checklist: {
    title: 'You may be',
    items: [
      'Trying to decide whether to leave, and going in circles',
      'Shocked by a decision you did not make',
      'Holding it together for your children and falling apart at night',
      'Relieved, and feeling guilty about it',
      'Dreading every message from your ex',
      'Months past the divorce, and still not yourself',
    ],
  },
  sections: [
    {
      heading: 'Help at each stage',
      paragraphs: [
        'What you need changes as you go. Early on, it may be help thinking clearly about whether to stay. In the middle, it may be getting through a week that has a court date in it. Afterward, it is often grief, loneliness, and the odd quiet of a house on the nights your children are away.',
        'You can start at any point.',
      ],
    },
    {
      heading: 'What you might work on',
      paragraphs: [
        'You and Kelly will choose what matters most first. That may include:',
      ],
      bullets: [
        'Grieving the marriage, and the future you had planned',
        'Making big decisions when you are not in a panic',
        'Staying calm in front of your children, and knowing [what to tell them](/resources/talking-to-children-about-separation)',
        'Setting limits with your ex, by text and in person',
        'Handling friends, family, and everyone’s opinions',
        'Rebuilding [your sense of yourself](/specialties/self-esteem-therapy)',
      ],
    },
    {
      heading: 'Divorce support, couples therapy, or coparenting therapy?',
      paragraphs: [
        'If you both want to work on the relationship, or decide its future together, look at [couples therapy](/services/couples-therapy). If the relationship is over and you share children, [coparenting therapy](/services/coparenting-therapy) is for the two of you as parents. Divorce support is yours alone.',
      ],
    },
    {
      heading: 'What a therapist cannot do for you',
      paragraphs: [
        'Kelly does not give legal or financial advice, and she does not evaluate custody. You will want an attorney for that. Therapy can help you walk into those meetings rested, clear, and less likely to agree to something only to make the feeling stop.',
      ],
    },
    {
      heading: 'Cost and insurance',
      paragraphs: [
        'Divorce support is self-pay and is not billed to insurance. It is $225 for a 50-minute session, the same as coparenting therapy. Insurance can only be used for [individual therapy](/services/individual-therapy). If you are not sure which one fits, [ask the office](/contact) before you book.',
      ],
    },
  ],
  faq: [
    {
      question: 'Does insurance cover divorce support?',
      answer:
        'Not at this practice. Divorce support is self-pay. Insurance is accepted for individual therapy only.',
    },
    {
      question: 'Should I start divorce support before or after I file?',
      answer:
        'Either is fine. Starting before can help you decide with more care. Starting after can help you get through it and recover.',
    },
    {
      question: 'Will my therapist testify in my divorce?',
      answer:
        'Do not count on it. Therapy is for your care, and it is separate from legal evaluation. If court is likely, talk with your attorney and raise it with Kelly at the start.',
    },
    {
      question: 'Is it normal to grieve a divorce I wanted?',
      answer:
        'Yes. You can be sure of the decision and still miss the person, the house, or the life you thought you would have.',
    },
    {
      question: 'Can I do divorce support online?',
      answer:
        'Yes. Video sessions are held on Fridays for clients in Kentucky or Ohio. Make sure you have a private place to talk, especially if you still share a home.',
    },
  ],
  related: [
    '/services/coparenting-therapy',
    '/services/individual-therapy',
    '/specialties/life-transitions',
    '/resources/coparenting-in-northern-kentucky',
  ],
  sources: [
    {
      label: 'American Psychological Association: Divorce and child custody',
      href: 'https://www.apa.org/topics/divorce-child-custody',
    },
  ],
  updated: UPDATED,
};
