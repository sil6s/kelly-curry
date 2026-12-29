import type { ContentPage } from './types';

/**
 * Longer local guides. Phone numbers, laws, and group schedules were checked
 * against the linked sources on the date below. Recheck them twice a year.
 */
const UPDATED = '2026-12-29';

export const guides: ContentPage[] = [
  {
    path: '/resources/coparenting-in-northern-kentucky',
    kind: 'article',
    name: 'Coparenting after divorce in Northern Kentucky',
    h1: 'Coparenting after divorce in Northern Kentucky: a practical guide',
    seoTitle: 'Coparenting in Northern Kentucky: A Guide for Parents',
    metaDescription:
      'Coparenting after divorce or separation in Northern Kentucky: how equal parenting time works, what to put in a plan, and who can help when you are stuck.',
    summary:
      'Equal parenting time, what to put in a plan, and who can help in Campbell and Kenton counties.',
    lead: 'Good coparenting does not require you to like each other. It takes a clear schedule, a calm way to trade information, and an agreed way to settle the things you see differently. This guide covers how that works for parents in Northern Kentucky, and where to turn when it is not working.',
    sections: [
      {
        heading: 'Where Kentucky law starts',
        paragraphs: [
          'Kentucky courts begin from a presumption that joint custody and equally shared parenting time are in a child’s best interests. Either parent can present evidence that something else would be better. The wording is in [KRS 403.270](https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=57567).',
          'When equal time does not fit, the law asks the court to build a schedule that gives the child as much time with each parent as their welfare allows.',
          'Domestic violence changes this. The presumption does not apply to a parent who has a domestic violence order entered against them, and the law sets further limits when a court finds repeated abuse. That section, [KRS 403.315](https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=57568), was updated in July 2026, so older articles may be out of date.',
          'This is background, not legal advice. A family law attorney can tell you how it applies to you.',
        ],
      },
      {
        heading: 'What the local family courts say',
        paragraphs: [
          'Campbell and Kenton counties each have their own family court rules, and both sets linked here took effect in 2026. A few details are useful to know:',
        ],
        bullets: [
          'In Campbell County, the [Family Court Division III rules](https://www.kycourts.gov/Courts/Rules%20of%20Practice/C17FAMILYRULES.pdf) say parents may be ordered to try mediation. They also point parents to the state’s model time-sharing guidelines, which cover holidays, summer break, birthdays, and late pickups.',
          'In Kenton County, the [Family Court rules](https://www.kycourts.gov/Courts/Rules%20of%20Practice/C16FAMILYRULES.pdf) allow for mediation by court staff at no charge for parents who cannot afford it, when the court refers them.',
          'If you have been told to take a parenting class, ask your attorney or the clerk which one your judge accepts before you pay for it.',
        ],
      },
      {
        heading: 'What to put in your coparenting plan',
        paragraphs: [
          'Court orders usually cover the big things. Most arguments are about the small ones. It helps to write down what you will do about:',
        ],
        bullets: [
          'Handoffs: where, what time, and how long to wait before you call',
          'Schedule changes: how much notice, and whether missed time is made up',
          'School: who gets emails, who signs forms, and how you both attend events',
          'Health: who books appointments, and how you tell each other about medicine or illness',
          'Money outside of child support, such as sports fees, field trips, and phones',
          'Holidays and summer, with dates chosen early',
          'Screens, bedtimes, and the few rules that matter enough to match in both homes',
          'New partners: when the children meet them, and how you will tell each other',
          'How you will settle it when you disagree',
        ],
      },
      {
        heading: 'Choosing a schedule your child can live with',
        paragraphs: [
          'Equal time can be arranged in several ways. Some families trade full weeks. Others use a 2-2-3 pattern, where children spend two days with one parent, two with the other, and then a three-day weekend that alternates. Another common pattern is 5-5-2-2, which keeps the same weeknights in the same home.',
          'Shorter stretches mean less time apart from either parent, and more handoffs. Longer stretches mean fewer handoffs, and more missing each other. Your child’s age, the drive between homes, and your work hours all matter.',
          'School geography counts here too. A handoff that looks simple on paper can be hard at 7:30 in the morning if one of you lives in Alexandria and the other lives across the river. Try the drive before you agree to it.',
        ],
      },
      {
        heading: 'Make the handoff boring',
        paragraphs: [
          'Children often remember the handoffs. Keep them short and friendly, and leave money, court, and grievances out of them. If seeing each other goes badly, let school be the handoff: one parent drops off in the morning, and the other picks up in the afternoon.',
          'Try not to ask for a report when your child comes home. “I’m glad you’re here” is plenty. These [coparenting communication tips](/resources/coparenting-communication-tips) can help with everything that happens by text.',
        ],
      },
      {
        heading: 'Who can help when you are stuck',
        paragraphs: [
          'Several kinds of professionals work with separated parents, and it is easy to mix them up:',
        ],
        bullets: [
          'A family law attorney gives legal advice and represents one of you.',
          'A mediator is neutral and helps you reach an agreement on specific issues.',
          'A parenting coordinator helps parents in ongoing conflict carry out an existing order.',
          'A coparenting therapist helps you change how you communicate, so that agreements hold up in daily life.',
          'An individual therapist helps you with your own stress, grief, or anger, even if your co-parent never takes part.',
        ],
      },
      {
        heading: 'When coparenting is not the right goal',
        paragraphs: [
          'Some parents cannot talk without a fight, however hard one of them tries. In that case, less contact may be kinder to your child. Read about [parallel parenting and how it differs from coparenting](/resources/parallel-parenting-vs-coparenting).',
          'If there has been abuse, please do not start with joint sessions. The [Ion Center](https://ioncenter.org/) runs a free, confidential 24-hour hotline for Northern Kentucky at (859) 491-3335, and can talk with you about safety.',
        ],
      },
      {
        heading: 'Coparenting therapy in Fort Thomas',
        paragraphs: [
          'Kelly Baker Curry, LCSW offers [coparenting therapy](/services/coparenting-therapy) in person in Fort Thomas and online for parents in Kentucky or Ohio. Sessions are structured and stay on your child and what needs to be decided. Before private practice she was a special education teacher and worked in school counseling and mental health court.',
          'It is not mediation, legal advice, or a custody evaluation. A 50-minute session is $225 and is self-pay.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Kentucky a 50/50 custody state?',
        answer:
          'Kentucky law presumes that joint custody and equal parenting time are best for a child, but a judge can decide otherwise based on the evidence. The presumption does not apply to a parent who has a domestic violence order entered against them.',
      },
      {
        question: 'Does the other parent have to agree to coparenting therapy?',
        answer:
          'Coparenting therapy works best with both parents. If yours will not take part, individual therapy can still help you communicate calmly and hold steady boundaries.',
      },
      {
        question: 'Can we do coparenting therapy if one of us lives in Ohio?',
        answer:
          'Yes. Kelly is licensed in Kentucky and Ohio, so online sessions are an option for parents in either state. Ask about joining from separate places when you reach out.',
      },
      {
        question: 'Is coparenting therapy the same as a court parenting class?',
        answer:
          'No. A parenting class teaches general skills to a group. Coparenting therapy works on your own situation. If a judge has ordered a class, check that whatever you sign up for meets the order.',
      },
    ],
    related: [
      '/services/coparenting-therapy',
      '/resources/parallel-parenting-vs-coparenting',
      '/resources/talking-to-children-about-separation',
      '/specialties/blended-families',
    ],
    sources: [
      {
        label: 'Kentucky Revised Statutes 403.270: custody',
        href: 'https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=57567',
      },
      {
        label:
          'Kentucky Revised Statutes 403.315: domestic violence and custody',
        href: 'https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=57568',
      },
      {
        label: 'Campbell County Family Court rules (2026)',
        href: 'https://www.kycourts.gov/Courts/Rules%20of%20Practice/C17FAMILYRULES.pdf',
      },
      {
        label: 'Kenton County Family Court rules (2026)',
        href: 'https://www.kycourts.gov/Courts/Rules%20of%20Practice/C16FAMILYRULES.pdf',
      },
    ],
    updated: UPDATED,
  },

  {
    path: '/resources/parallel-parenting-vs-coparenting',
    kind: 'article',
    name: 'Parallel parenting vs. coparenting',
    h1: 'Parallel parenting vs. coparenting: which one fits your family?',
    seoTitle: 'Parallel Parenting vs Coparenting: Which Fits Your Family?',
    metaDescription:
      'Parallel parenting limits contact between parents in high conflict. Coparenting relies on teamwork. Compare the two, see examples, and learn how to choose.',
    summary:
      'How the two differ, what each looks like day to day, and how to choose.',
    lead: 'Coparenting means working together: you talk often, share decisions, and keep some rules the same in both homes. Parallel parenting means working separately: each of you parents in your own way during your own time, with very little direct contact. Coparenting suits parents who can talk calmly. Parallel parenting is for when they cannot.',
    checklist: {
      title: 'Parallel parenting may fit better if',
      items: [
        'Most conversations turn into arguments, even small ones',
        'Your child has started carrying messages or managing your moods',
        'Calls and handoffs leave one or both of you shaken for hours',
        'You have tried to cooperate, and it keeps falling apart',
        'You disagree about nearly everything, but you are each safe and capable parents',
        'You need distance before you can work together',
      ],
    },
    sections: [
      {
        heading: 'The difference in daily life',
        paragraphs: [
          'The words can sound abstract, so here is how each one handles the same week:',
        ],
        bullets: [
          'A doctor’s visit. Coparents may both go. In parallel parenting, one parent goes and sends a short written summary.',
          'A soccer game. Coparents might share a bench. Parallel parents sit apart or take turns.',
          'Bedtime. Coparents aim for something similar. Parallel parents each set their own.',
          'A schedule change. Coparents text and sort it out. Parallel parents follow the written plan, with changes requested in writing.',
          'A teacher conference. Coparents go together. Parallel parents book separate times.',
        ],
      },
      {
        heading: 'What parallel parenting gives your child',
        paragraphs: [
          'The point is to keep both parents in your child’s life while keeping your child out of the conflict. Two homes with different rules can feel odd to adults. Most children can learn that Mom’s house and Dad’s house work differently, much as they learn that school and home do.',
          'What is much harder on children is living in the middle of a fight that does not end. If less contact between you means less tension around them, that is a real gain.',
        ],
      },
      {
        heading: 'What it costs',
        paragraphs: [
          'Parallel parenting has limits. Information can fall through the gaps, especially about health, friendships, and school. Your child may feel they have two separate lives. It also takes a more detailed plan than coparenting does, because you will not be talking things through as they come up.',
        ],
      },
      {
        heading: 'How to set up a parallel parenting plan',
        paragraphs: [
          'The less you talk, the more the plan has to say. Try to cover:',
        ],
        bullets: [
          'Exact times and places for handoffs, and what happens if someone is late',
          'One written channel for messages, such as email or a coparenting app that keeps a record',
          'What counts as an emergency, and how you will reach each other when there is one',
          'How quickly each of you will answer a message that is not urgent',
          'Who makes which decisions about school, health, and activities',
          'A shared calendar, so neither of you relies on your child for news',
          'Who goes to which events, or how you will share the space',
          'Backup caregivers you both accept',
        ],
      },
      {
        heading: 'Messages that keep the peace',
        paragraphs: [
          'Write as if a teacher might read it. Keep to one topic, state the facts, and ask for one thing.',
          'Instead of “You forgot her inhaler again, like always,” try “Her inhaler was not in the bag today. Please send it to school with her tomorrow.” There are more examples in these [coparenting communication tips](/resources/coparenting-communication-tips).',
          'Not every message needs a reply. If there is no question about your child in it, you may be able to leave it alone.',
        ],
      },
      {
        heading: 'Moving from parallel parenting to coparenting',
        paragraphs: [
          'For some families, parallel parenting is a stage. Time passes, the hurt settles, and working together gets easier. For others it stays the best arrangement until the children are grown. Both can be good outcomes.',
          'Signs you may be ready for more contact include handoffs that no longer raise your pulse, a few months of messages without a fight, and being able to hear good news about the other home. Add one thing at a time, such as a short monthly call, and see how it goes.',
        ],
      },
      {
        heading: 'If you do not feel safe',
        paragraphs: [
          'Parallel parenting is a tool for conflict. It is not a safety plan for abuse. If you are afraid of your co-parent, talk with an attorney or an advocate about protection first. The [National Domestic Violence Hotline](https://www.thehotline.org/) is open all day, every day, at 1-800-799-7233. In Northern Kentucky, the [Ion Center](https://ioncenter.org/) hotline is (859) 491-3335.',
        ],
      },
      {
        heading: 'Where therapy fits',
        paragraphs: [
          '[Coparenting therapy](/services/coparenting-therapy) can help you set up either arrangement: what you will discuss, how, and what each of you decides alone. If only one of you is willing, [individual therapy](/services/individual-therapy) can help you stop taking the bait and recover after hard exchanges.',
          'Kelly sees parents in person in Fort Thomas and online in Kentucky and Ohio. If you live nearby, this [guide to coparenting in Northern Kentucky](/resources/coparenting-in-northern-kentucky) covers local courts and help.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is parallel parenting bad for children?',
        answer:
          'Not in itself. It is meant to shield children from conflict while both parents stay involved. Coparenting gives children more consistency when parents can manage it calmly. When they cannot, less contact between parents may be easier on everyone.',
      },
      {
        question: 'Can a judge order parallel parenting?',
        answer:
          'Courts can set detailed schedules and rules for how parents communicate. What is possible depends on your state and your case, so ask a family law attorney.',
      },
      {
        question: 'What if my co-parent will not follow the plan?',
        answer:
          'Keep your side of it, keep messages in writing, and keep a simple record of dates. If a court order is being ignored, speak with your attorney about your options.',
      },
      {
        question: 'Do we need the same rules in both homes?',
        answer:
          'No. It helps to agree on safety, health, and school. Children can usually manage different bedtimes and chores if each home is predictable.',
      },
    ],
    related: [
      '/services/coparenting-therapy',
      '/resources/coparenting-in-northern-kentucky',
      '/resources/coparenting-communication-tips',
      '/services/family-therapy',
    ],
    sources: [
      {
        label: 'Cleveland Clinic: Parallel parenting',
        href: 'https://health.clevelandclinic.org/parallel-parenting',
      },
      {
        label:
          'Association of Family and Conciliation Courts: Family Resources',
        href: 'https://www.afccnet.org/Resource-Center/Family-Resources',
      },
    ],
    updated: UPDATED,
  },

  {
    path: '/resources/marriage-counseling-northern-kentucky',
    kind: 'article',
    name: 'Marriage counseling in Northern Kentucky',
    h1: 'Marriage counseling in Northern Kentucky: how to find the right fit',
    seoTitle: 'Marriage Counseling in Northern Kentucky: How to Choose',
    metaDescription:
      'Looking for marriage counseling in Northern Kentucky? What it costs, who offers it, what to ask before you book, and what the first sessions are like.',
    summary:
      'What it costs, which license to look for, and what to ask before you book.',
    lead: 'To find marriage counseling in Northern Kentucky, look for a licensed therapist who sees couples regularly, ask how they work and what they charge, and have both partners agree on the choice. Most couples can sort this out with two or three short calls. Here is what to ask, what to expect, and when to choose something else.',
    checklist: {
      title: 'Couples often look for help when',
      items: [
        'The same argument keeps coming back under new names',
        'You talk about schedules and children, and little else',
        'One of you has stopped bringing things up',
        'Trust has been broken, or feels shaky',
        'A baby, a move, a job, or a loss has changed things between you',
        'One of you has started to wonder about leaving',
      ],
    },
    sections: [
      {
        heading: 'Marriage counseling or couples therapy?',
        paragraphs: [
          'In practice, people use the two names for the same thing. “Marriage counseling” is what many people search for, and “couples therapy” is what many therapists call it. You do not need to be married for either one.',
          'Two related services are worth knowing about. [Premarital counseling](/specialties/premarital-counseling) is for couples planning a wedding. [Coparenting therapy](/services/coparenting-therapy) is for parents who are no longer together.',
        ],
      },
      {
        heading: 'Who offers it, and what the letters mean',
        paragraphs: [
          'Several licenses allow a therapist to work with couples in Kentucky. You will often see:',
        ],
        bullets: [
          'LMFT: licensed marriage and family therapist, whose training centers on relationships',
          'LCSW: licensed clinical social worker, trained in therapy and in how family and community shape a person',
          'LPCC: licensed professional clinical counselor',
          'Psychologist: a doctoral-level clinician who may offer therapy and testing',
          'Clergy and faith-based counselors, who may or may not hold a state license',
        ],
      },
      {
        heading: 'Questions to ask before you book',
        paragraphs: [
          'The license tells you less than the answers to a few questions. Good therapists expect to be asked:',
        ],
        bullets: [
          'How much of your work is with couples?',
          'What approach do you use, and what does a session look like?',
          'How do you handle it if one of us tells you something privately?',
          'What happens if one of us is unsure about staying?',
          'What do you charge, how long is a session, and do you take insurance for couples?',
          'Do you have evening, daytime, or online times that we could both make?',
          'Are you licensed in the state where we will be sitting?',
        ],
      },
      {
        heading: 'What it costs around here',
        paragraphs: [
          'Prices vary with training, session length, and setting, so ask each office directly. At this practice in Fort Thomas, a 50-minute couples session is $175.',
          'Plan on paying yourself. Health plans usually pay to treat a diagnosed condition in one person, and most do not cover sessions for relationship problems alone. Here is a fuller answer on [whether insurance covers couples therapy](/resources/does-insurance-cover-couples-therapy).',
          'If cost is the obstacle, ask your employer whether its assistance program (EAP) includes couples sessions, and look at this list of [low-cost mental health help in Northern Kentucky](/resources/mental-health-resources-northern-kentucky).',
        ],
      },
      {
        heading: 'What the first few sessions are like',
        paragraphs: [
          'Early sessions are for the story: how you met, what has been hard, what you have tried, and what each of you hopes will change. You may not agree on any of that. You do not have to.',
          'After that, the work moves to the pattern between you. Perhaps one of you pushes for an answer while the other shuts down, and each makes the other worse. Once you can both see the loop, you can practice stepping out of it. Kelly draws on [emotionally focused therapy](/approach/emotionally-focused-therapy) for this.',
          'You should not leave feeling that the therapist picked a winner. If you do, say so at the next session.',
        ],
      },
      {
        heading: 'How to tell whether it is helping',
        paragraphs: [
          'You will still argue. Look for smaller changes: arguments that end sooner, an apology that comes the same day, a hard subject raised without dread. If several sessions go by and neither of you can name anything different, bring it up. The plan may need to change, or the therapist may not be the right one.',
        ],
      },
      {
        heading: 'In person or online',
        paragraphs: [
          'Meeting in person gives you neutral ground and time together in the car, which some couples find useful and others find very quiet. Online sessions make sense when work hours clash or finding a sitter is the thing that stops you.',
          'If you live in Northern Kentucky and one of you works in Cincinnati, check that your therapist is licensed in both states. For online therapy, what matters is [where you are sitting during the session](/online-therapy).',
        ],
      },
      {
        heading: 'When marriage counseling is not the right start',
        paragraphs: [
          'If you are afraid of your partner, start alone. The [National Domestic Violence Hotline](https://www.thehotline.org/resources/should-i-go-to-couples-therapy-with-my-abusive-partner/) advises against couples therapy with an abusive partner, because what you say in the session can be used against you later. You can reach them at 1-800-799-7233, or call the [Ion Center](https://ioncenter.org/) in Northern Kentucky at (859) 491-3335.',
          'If your partner will not come, you can still begin. This guide compares [individual and couples therapy](/resources/individual-or-couples-therapy), and this one covers [how to ask your partner](/resources/ask-your-partner-to-try-couples-therapy).',
        ],
      },
      {
        heading: 'Working with Kelly in Fort Thomas',
        paragraphs: [
          'Kelly Baker Curry, LCSW offers [couples therapy](/services/couples-therapy) at her home office in Fort Thomas, Monday to Thursday, and online on Fridays for couples in Kentucky or Ohio. You can come in undecided, after a [breach of trust](/specialties/rebuilding-trust), or because things are fine and you want to keep them that way.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is marriage counseling in Northern Kentucky?',
        answer:
          'It varies by provider, so ask before you book. At Kelly Baker Curry’s practice in Fort Thomas, a 50-minute couples session is $175, self-pay.',
      },
      {
        question: 'How long does marriage counseling take?',
        answer:
          'There is no set length. Some couples come for a few months, and others stay longer. It depends on what you are working through and how long it has been going on.',
      },
      {
        question: 'Can marriage counseling help if one of us wants to leave?',
        answer:
          'It can help you talk about that honestly and decide with more care. Tell the therapist at the start that one of you is unsure, because it changes how the work begins.',
      },
      {
        question: 'Do we need to be married?',
        answer:
          'No. Dating, engaged, and long-term partners are all welcome in couples therapy.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/specialties/rebuilding-trust',
      '/resources/ask-your-partner-to-try-couples-therapy',
      '/areas-served/northern-kentucky',
    ],
    sources: [
      {
        label:
          'National Domestic Violence Hotline: couples therapy with an abusive partner',
        href: 'https://www.thehotline.org/resources/should-i-go-to-couples-therapy-with-my-abusive-partner/',
      },
    ],
    updated: UPDATED,
  },

  {
    path: '/resources/grief-support-northern-kentucky',
    kind: 'article',
    name: 'Grief support in Northern Kentucky',
    h1: 'Grief support in Northern Kentucky: groups, counseling, and help for children',
    seoTitle: 'Grief Support Groups & Counseling in Northern Kentucky',
    metaDescription:
      'Grief support groups and counseling in Northern Kentucky: local groups for spouses, parents, adults, and children, with phone numbers and how to choose.',
    summary:
      'Local groups for spouses, parents, and children, and how to choose between a group and counseling.',
    lead: 'A good first call for grief support in Northern Kentucky is St. Elizabeth, which runs seven monthly adult groups at its Community Grief Center in Edgewood. The groups are open to the public, and your loved one does not need to have been in hospice. Call (859) 301-4611 to start. Below are those groups, other local options, and help deciding what you need.',
    sections: [
      {
        heading: 'St. Elizabeth grief groups for adults',
        paragraphs: [
          'These groups were listed on the [St. Elizabeth website](https://www.stelizabeth.com/medical-services/hospice/grief-support/adult-support-groups/) in December 2026. They meet by appointment, and a coordinator will want to talk with you before you join. Call (859) 301-4611 to confirm times.',
        ],
        bullets: [
          'Navigating Grief, for any adult who has lost someone: second Tuesday, 6 to 7:30pm',
          'Spouse Loss, for a husband, wife, or partner: fourth Tuesday, 6 to 7:30pm',
          'Widow’s Life Support Group, for women: third Wednesday, 3 to 4:30pm',
          'Men’s Huddle, for men whose partner has died: third Friday, 9 to 10:30am',
          'Parent Loss for Adults: second Wednesday, 6 to 7:30pm',
          'Adult Daughters, for women who have lost a parent: first Wednesday, 3 to 4:30pm',
          'HOPE, for parents who have lost a child of any age: third Tuesday, 6 to 7:30pm',
        ],
      },
      {
        heading: 'Other grief support nearby',
        paragraphs: [
          'Smaller groups change more often than their web pages do. Call before you go.',
        ],
        bullets: [
          '[Linnemann Funeral Homes](https://linnemannfuneralhomes.com/grief-and-support/support-groups/) offers a free six-week group for people who have lost a spouse, in spring and fall, and keeps a list of other groups in the area. Call (859) 727-1250.',
          'HEARTS, for pregnancy and infant loss, is listed at Florence United Methodist Church. Call (859) 371-7961.',
          '[GriefShare](https://www.griefshare.org/) is a Christian program held at churches. Its website lets you search by zip code.',
        ],
      },
      {
        heading: 'Grief support for children and teens',
        paragraphs: [
          'Children grieve in short bursts. They may cry, then ask what is for dinner. They often do well with other children who have also lost someone, because nobody has to explain.',
        ],
        bullets: [
          'St. Elizabeth offers grief support for children and teens. A group for ages 5 to 16 meets at the same time as Navigating Grief, so a parent can attend their own group. Call (859) 301-4611.',
          '[Fernside](https://fernside.org/) in Cincinnati runs a program for ages 3 to 18 and their parents or guardians, twice a month from September to May. Its sites are on the Ohio side, so ask about joining from Kentucky. Call (513) 246-9140.',
          'Your child’s school counselor can keep an eye on them during the day and tell teachers what they need to know.',
        ],
      },
      {
        heading: 'A group or a counselor?',
        paragraphs: [
          'A group gives you company. You hear your own thoughts come out of someone else’s mouth, and you feel less strange. It suits people who take comfort in others, and most groups cost little or nothing.',
          'Counseling gives you privacy and time. It may suit you better if:',
        ],
        bullets: [
          'Your relationship with the person was complicated',
          'The death was sudden or violent, or you keep seeing it in your mind',
          'You also have anxiety, depression, or an older loss that this one has stirred up',
          'You find yourself looking after everyone else in a group',
          'What you are grieving is not a death, such as a divorce or an estrangement',
        ],
      },
      {
        heading: 'You can do both',
        paragraphs: [
          'Many people do, or start with one and move to the other. If a group feels like too much in the first few weeks, that is not a sign it will never help. Try again in a couple of months.',
        ],
      },
      {
        heading: 'When grief needs more help',
        paragraphs: [
          'Grief has no deadline, and hard days years later are ordinary. Still, for some people it does not ease. The American Psychiatric Association describes [prolonged grief disorder](https://www.psychiatry.org/patients-families/prolonged-grief-disorder) as intense grief that continues nearly every day, at least a year after a death for adults and at least six months for children and teens.',
          'You do not have to wait that long to ask for help. Reach out sooner if you cannot manage work or home, if you are drinking more to get through the evening, or if you feel that life is not worth living. If you are thinking about suicide, call or text 988 at any hour.',
        ],
      },
      {
        heading: 'Grief counseling in Fort Thomas',
        paragraphs: [
          'Kelly Baker Curry, LCSW offers [grief counseling](/specialties/grief-counseling) for adults in Fort Thomas and online in Kentucky and Ohio. You can talk about the person, or about the paperwork, or about nothing much until you are ready. A 50-minute individual session is $150, and she accepts [several insurance plans](/fees-insurance) for individual therapy.',
          'If you are reading this for someone else, here is [how to support someone who is grieving](/resources/supporting-someone-who-is-grieving).',
        ],
      },
    ],
    faq: [
      {
        question:
          'Does my loved one need to have been in St. Elizabeth Hospice?',
        answer:
          'No. St. Elizabeth says its grief support is open to the public and is not limited to families who used hospice care.',
      },
      {
        question: 'How soon after a death should I join a grief group?',
        answer:
          'There is no set time. Some people want company right away, and others need a few months. The group coordinator can help you judge whether now is a good time.',
      },
      {
        question: 'Does insurance cover grief counseling?',
        answer:
          'It may cover individual therapy, depending on your plan and whether you have a condition it treats. Call the number on your card and ask about outpatient mental health benefits.',
      },
    ],
    related: [
      '/specialties/grief-counseling',
      '/resources/supporting-someone-who-is-grieving',
      '/resources/grief-during-the-holidays',
      '/resources/mental-health-resources-northern-kentucky',
    ],
    sources: [
      {
        label: 'St. Elizabeth: Adult grief support groups',
        href: 'https://www.stelizabeth.com/medical-services/hospice/grief-support/adult-support-groups/',
      },
      {
        label: 'Fernside: Family program',
        href: 'https://fernside.org/programs-and-services/family-program/',
      },
      {
        label: 'American Psychiatric Association: Prolonged grief disorder',
        href: 'https://www.psychiatry.org/patients-families/prolonged-grief-disorder',
      },
    ],
    updated: UPDATED,
  },

  {
    path: '/resources/mental-health-resources-northern-kentucky',
    kind: 'article',
    name: 'Mental health resources in Northern Kentucky',
    h1: 'Mental health resources in Northern Kentucky: crisis lines, free, and low-cost help',
    seoTitle: 'Mental Health Resources in Northern Kentucky: Free & Low Cost',
    metaDescription:
      'Mental health help in Northern Kentucky: crisis lines, walk-in urgent care in Covington, free counseling, sliding-scale care, and support groups.',
    summary:
      'Crisis lines, walk-in care, free counseling, and support groups in one place.',
    lead: 'If you or someone else is in immediate danger, call 911. For a mental health crisis, call or text 988 at any hour, or call NorthKey’s 24-hour Northern Kentucky line at (859) 438-4357. For everything that is less urgent, this page lists local places to get help, including free and low-cost ones. Details were checked in December 2026.',
    sections: [
      {
        heading: 'Help right now',
        paragraphs: [
          'These lines are free to call. You do not have to be suicidal to use a crisis line, and you can call because you are worried about someone else.',
        ],
        bullets: [
          '[988 Suicide and Crisis Lifeline](https://988lifeline.org/): call or text 988, all day, every day',
          '[NorthKey crisis line](https://www.northkey.org/services/crisis-and-urgent-care/): (859) 438-4357, which spells GET-HELP, all day, every day',
          '[Ion Center](https://ioncenter.org/), for partner violence, sexual violence, and stalking: (859) 491-3335, all day, every day',
          '[National Domestic Violence Hotline](https://www.thehotline.org/): 1-800-799-7233, or text START to 88788',
        ],
      },
      {
        heading: 'Walk-in mental health care in Covington',
        paragraphs: [
          'NorthKey runs a behavioral health urgent care at 502 Farrell Drive in Covington. You can walk in, all ages are seen, and you do not need insurance. Posted hours are Monday to Thursday, 8:30am to 7pm, and Friday, 8:30am to 5pm.',
          'It is a good choice when something cannot wait weeks for an appointment but is not a 911 emergency.',
        ],
      },
      {
        heading: 'Free counseling',
        paragraphs: [
          'Mental Health America of Northern Kentucky and Southwest Ohio has a [pro bono counseling program](https://mhankyswoh.org/probono/) with licensed volunteers and master’s-level trainees. It is short term, up to about 12 sessions.',
          'It is for adults who are uninsured, underinsured, unemployed, or unable to afford counseling, and who live in Boone, Kenton, Campbell, Carroll, or Gallatin County in Kentucky, or Hamilton County in Ohio. It is not set up for serious mental illness, or when substance use is the main concern. Call (859) 431-1077.',
        ],
      },
      {
        heading: 'Low-cost and Medicaid care',
        paragraphs: [
          '[NorthKey Community Care](https://www.northkey.org/) is the community mental health center for Boone, Campbell, Carroll, Gallatin, Grant, Kenton, Owen, and Pendleton counties. It treats mental health and substance use, accepts Medicaid and Medicare, and has a sliding scale. The main number is (859) 578-3200.',
        ],
      },
      {
        heading: 'Support groups for you and your family',
        paragraphs: [
          '[NAMI Northern Kentucky](https://naminky.org/) runs support groups for people living with mental illness and separate ones for family and friends. Its Family-to-Family class is free and runs for eight sessions. Call (859) 392-1730.',
          'If you have lost someone, see this guide to [grief support in Northern Kentucky](/resources/grief-support-northern-kentucky).',
        ],
      },
      {
        heading: 'Finding a private therapist',
        paragraphs: [
          'If you have insurance or can pay for sessions, a private practice gives you more choice about who you see and when. To keep the search short:',
        ],
        bullets: [
          'Call the member number on your card and ask about outpatient mental health benefits and your copay.',
          'Pick three therapists who work with your concern, and contact all three the same day.',
          'Ask about openings, fees, and whether they are in network with your exact plan.',
          'If a therapist is full, ask who they would send a friend to.',
        ],
      },
      {
        heading: 'If cost is the problem',
        paragraphs: [
          'Ask about a sliding scale, sessions every other week, or an employee assistance program through work. If your plan has out-of-network benefits, a [superbill](/resources/what-is-a-superbill) may get you some money back. You also have a right to a written estimate, covered in this guide to [therapy cost and insurance](/resources/therapy-cost-and-insurance).',
        ],
      },
      {
        heading: 'Which one should you call first?',
        paragraphs: ['If you are not sure where to begin:'],
        bullets: [
          'You feel unsafe or might hurt yourself: 988 or 911',
          'You need to be seen this week: NorthKey urgent care',
          'You have no insurance and need someone to talk to: the pro bono program',
          'You love someone with a mental illness: NAMI Northern Kentucky',
          'You have insurance or can pay, and want ongoing therapy: a private therapist',
        ],
      },
      {
        heading: 'About this page',
        paragraphs: [
          'This list is kept by the practice of Kelly Baker Curry, LCSW, in Fort Thomas, which offers [individual, couples, family, and coparenting therapy](/services). The practice is not affiliated with the organizations above and is not a crisis service. If a number here is wrong, please [let the office know](/contact).',
        ],
      },
    ],
    faq: [
      {
        question: 'Where can I get free counseling in Northern Kentucky?',
        answer:
          'Mental Health America of Northern Kentucky and Southwest Ohio offers free short-term counseling to adults who qualify in several local counties. Call (859) 431-1077. NAMI Northern Kentucky also offers a free family class.',
      },
      {
        question: 'Is there a mental health urgent care in Northern Kentucky?',
        answer:
          'Yes. NorthKey has a behavioral health urgent care at 502 Farrell Drive in Covington. You can walk in, and you do not need insurance.',
      },
      {
        question: 'What happens when I call 988?',
        answer:
          'You are connected with a trained crisis counselor who listens, helps you think about staying safe, and can point you to local help. It is free and confidential.',
      },
      {
        question: 'Can I call if I am worried about someone else?',
        answer:
          'Yes. You can call or text 988 for advice about a friend or family member. If they are in immediate danger, call 911.',
      },
    ],
    related: [
      '/resources/how-to-choose-a-therapist',
      '/resources/therapy-cost-and-insurance',
      '/resources/lcsw-psychologist-or-psychiatrist',
      '/areas-served/northern-kentucky',
    ],
    sources: [
      {
        label: 'NorthKey: Crisis and urgent care',
        href: 'https://www.northkey.org/services/crisis-and-urgent-care/',
      },
      {
        label:
          'Mental Health America of Northern Kentucky and Southwest Ohio: Pro bono counseling',
        href: 'https://mhankyswoh.org/probono/',
      },
      { label: 'NAMI Northern Kentucky', href: 'https://naminky.org/' },
      { label: '988 Lifeline', href: 'https://988lifeline.org/' },
    ],
    updated: UPDATED,
  },
];
