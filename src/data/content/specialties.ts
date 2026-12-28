import type { ContentPage } from './types';

const NIMH_THERAPY = {
  label: 'National Institute of Mental Health: Psychotherapies',
  href: 'https://www.nimh.nih.gov/health/topics/psychotherapies',
};
const UPDATED = '2026-12-28';

export const specialties: ContentPage[] = [
  {
    path: '/specialties/anxiety-therapy',
    kind: 'specialty',
    name: 'Anxiety Therapy',
    h1: 'Anxiety therapy in Fort Thomas, KY',
    seoTitle: 'Anxiety Therapist in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Anxiety therapy in Fort Thomas, KY and online in Kentucky and Ohio. Practical support for worry, overthinking, panic, and social anxiety with an LCSW.',
    summary:
      'Support for worry, overthinking, panic, and the avoidance that keeps anxiety going.',
    lead: 'Anxiety therapy helps you understand what sets your worry off, respond to it differently, and stop organizing your life around avoiding it. Kelly works with adults in person in Fort Thomas and online across Kentucky and Ohio.',
    checklist: {
      title: 'Anxiety can look like',
      items: [
        'Replaying conversations or planning for every possible outcome',
        'Trouble falling asleep because your mind will not settle',
        'A tight chest, racing heart, or upset stomach under stress',
        'Avoiding people, places, or decisions that bring up fear',
        'Needing reassurance that does not last',
        'Looking fine to everyone else while feeling on edge',
      ],
    },
    sections: [
      {
        heading: 'When worry becomes something to get help with',
        paragraphs: [
          'Everyone worries. It is worth talking to someone when the worry is hard to control, shows up most days, or starts making choices for you: the invitation you turn down, the email you rewrite six times, the drive you will not take.',
          'You do not need a diagnosis, or a crisis, to begin. Many people start therapy because they are tired of managing anxiety alone.',
        ],
      },
      {
        heading: 'How Kelly works with anxiety',
        paragraphs: [
          'Avoidance brings quick relief, and it also teaches your mind that the feared thing really was dangerous. Much of anxiety work is noticing that loop and loosening it at a pace you can tolerate.',
          'Kelly draws from [Cognitive Behavioral Therapy (CBT)](/approach/cognitive-behavioral-therapy) and [Acceptance and Commitment Therapy (ACT)](/approach/acceptance-and-commitment-therapy). In practice, that may mean:',
        ],
        bullets: [
          'Mapping what triggers anxiety and what you do next',
          'Testing anxious predictions against what actually happens',
          'Making room for discomfort without letting it decide for you',
          'Building grounding skills you can use outside the session',
          'Looking at the relationships and pressures that feed the worry',
        ],
      },
      {
        heading: 'What the first few sessions are like',
        paragraphs: [
          'You begin with [what is happening now](/resources/first-therapy-session) and how it affects your days. Together you choose what to focus on first. Kelly is warm and also direct, so you can expect honest reflection rather than only a listening ear.',
        ],
      },
    ],
    faq: [
      {
        question: 'What type of therapy is used for anxiety?',
        answer:
          'Cognitive behavioral therapy is one of the most studied approaches for anxiety, and acceptance-based approaches such as ACT are also used. Kelly draws from both and adapts the work to you.',
      },
      {
        question: 'Can I do anxiety therapy online?',
        answer:
          'Virtual sessions may be available if you are located in Kentucky or Ohio at the time of your appointment, depending on fit and scheduling.',
      },
      {
        question: 'Does Kelly prescribe anxiety medication?',
        answer:
          'No. Kelly is a licensed clinical social worker and provides talk therapy. For medication questions, speak with your primary care provider or a psychiatric prescriber. Many people use therapy and medication together.',
      },
      {
        question: 'How long does anxiety therapy take?',
        answer:
          'It depends on your goals, history, and what else is going on. Most clients begin with weekly sessions, and you and Kelly review progress as you go.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/approach/cognitive-behavioral-therapy',
      '/specialties/stress-and-burnout',
      '/resources/panic-attack-or-anxiety',
    ],
    sources: [
      {
        label: 'National Institute of Mental Health: Anxiety Disorders',
        href: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
      },
      NIMH_THERAPY,
    ],
    service: 'individual',
    updated: UPDATED,
  },
  {
    path: '/specialties/depression-therapy',
    kind: 'specialty',
    name: 'Depression Therapy',
    h1: 'Depression therapy in Fort Thomas, KY',
    seoTitle: 'Depression Therapy in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Depression therapy in Fort Thomas, KY and online in Kentucky and Ohio. Steady, practical support for low mood, numbness, and loss of motivation.',
    summary:
      'Steady support for low mood, numbness, exhaustion, and losing interest in things you cared about.',
    lead: 'Depression therapy offers a steady place to understand what has gone flat or heavy, and small, realistic ways to begin moving again. Kelly sees adults in Fort Thomas and online across Kentucky and Ohio.',
    checklist: {
      title: 'Depression can look like',
      items: [
        'Low, empty, or numb feelings that do not lift',
        'Losing interest in people or things you used to enjoy',
        'Sleeping or eating much more, or much less, than usual',
        'Harsh self-criticism or guilt',
        'Difficulty concentrating or making simple decisions',
        'Irritability, or pulling away from people you love',
      ],
    },
    sections: [
      {
        heading: 'More than a bad week',
        paragraphs: [
          'Sadness usually moves. Depression tends to stay. [The National Institute of Mental Health describes it](https://www.nimh.nih.gov/health/topics/depression) as symptoms present most of the day, nearly every day, for at least two weeks. If that sounds familiar, it is a good reason to talk with a professional.',
          'Depression also argues against getting help. It says nothing will work, or that others need it more. You do not have to feel hopeful to start.',
        ],
      },
      {
        heading: 'How Kelly works with depression',
        paragraphs: [
          'When everything takes effort, advice to "just get out more" can feel insulting. Kelly begins with what is actually possible this week and builds from there.',
        ],
        bullets: [
          'Finding small actions that reconnect you with what matters',
          'Noticing and [questioning self-critical thinking](/approach/cognitive-behavioral-therapy)',
          'Making sense of [losses](/specialties/grief-counseling), relationships, or stress underneath the mood',
          'Working through isolation and strained communication',
        ],
      },
      {
        heading: 'If you are thinking about suicide',
        paragraphs: [
          'Please do not wait for an appointment. Call or text 988 to reach the Suicide and Crisis Lifeline at any hour, call 911, or go to the nearest emergency room. This practice does not provide emergency care.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can therapy help with depression without medication?',
        answer:
          'Talk therapy is an established treatment for depression. Some people use therapy alone and others combine it with medication. A medical provider can help you weigh medication options.',
      },
      {
        question: 'What if I do not have the energy for therapy?',
        answer:
          'That is common, and it can be part of what you talk about. Goals can start very small, and virtual sessions may be an option if getting to the office feels like too much.',
      },
      {
        question: 'Should I see a doctor too?',
        answer:
          'It is a good idea. Some medical conditions and medications can cause symptoms that look like depression, so a checkup is a sensible step alongside therapy.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/specialties/grief-counseling',
      '/specialties/self-esteem-therapy',
      '/approach/cognitive-behavioral-therapy',
    ],
    sources: [
      {
        label: 'National Institute of Mental Health: Depression',
        href: 'https://www.nimh.nih.gov/health/topics/depression',
      },
      {
        label: '988 Suicide and Crisis Lifeline',
        href: 'https://988lifeline.org/',
      },
    ],
    service: 'individual',
    updated: UPDATED,
  },
  {
    path: '/specialties/grief-counseling',
    kind: 'specialty',
    name: 'Grief Counseling',
    h1: 'Grief counseling in Fort Thomas, KY',
    seoTitle: 'Grief Counseling in Fort Thomas KY | Kelly Baker Curry, LCSW',
    metaDescription:
      'Grief counseling in Fort Thomas, KY and online in Kentucky and Ohio. A patient, honest place to talk about death, loss, and life after it.',
    summary:
      'A patient, honest place to talk about a death, a loss, or a life that has changed.',
    lead: 'Grief counseling gives you room to talk honestly about who or what you lost, without being hurried toward "closure." Kelly offers it in Fort Thomas and online for adults in Kentucky and Ohio.',
    checklist: {
      title: 'You may be grieving',
      items: [
        'The death of a partner, parent, child, sibling, or friend',
        'A relationship or marriage that has ended',
        'A pregnancy loss or a future you had planned on',
        'Someone who is still living but no longer the same',
        'A job, home, community, or role that shaped who you were',
        'A complicated relationship you never got to resolve',
      ],
    },
    sections: [
      {
        heading: 'There is no correct way to do this',
        paragraphs: [
          'Grief can arrive as sadness, anger, relief, guilt, numbness, or all of them in one afternoon. It does not move through tidy stages, and it often returns around anniversaries, holidays, and ordinary songs in the grocery store.',
          'Needing support does not mean you are grieving badly. Sometimes [the people around you are grieving too](/services/family-therapy), or they have gone back to normal, and you need somewhere the loss can still be spoken about.',
        ],
      },
      {
        heading: 'How Kelly works with grief',
        paragraphs: [
          'Kelly does not try to fix grief or talk you out of it. The work follows your pace and may include:',
        ],
        bullets: [
          'Telling the story of the loss as many times as it needs telling',
          'Making room for feelings that seem unacceptable or contradictory',
          'Preparing for hard dates and family gatherings',
          'Working out how to stay connected to the person while life continues',
          'Talking about how the loss has changed other relationships',
        ],
      },
      {
        heading: 'When grief stays stuck',
        paragraphs: [
          'For some people, intense grief continues to interfere with daily life long after a death. Clinicians call this [prolonged grief disorder](https://www.psychiatry.org/patients-families/prolonged-grief-disorder), and for adults it is considered only after at least a year. If your grief feels unchanged or unlivable, it is worth talking to a professional at any point. You do not need to wait.',
        ],
      },
    ],
    faq: [
      {
        question: 'How soon after a loss should I start grief counseling?',
        answer:
          'There is no required waiting period. Some people come within weeks and others after many years. The right time is when you want support with it.',
      },
      {
        question: 'Is grief counseling only for a death?',
        answer:
          'No. People also grieve divorce, estrangement, illness, infertility, job loss, and other changes.',
      },
      {
        question: 'Can our family come together after a loss?',
        answer:
          'Yes. Family therapy can help when people in the same family are grieving in different ways. Family therapy is self-pay.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/services/family-therapy',
      '/specialties/life-transitions',
      '/resources/grief-during-the-holidays',
    ],
    sources: [
      {
        label: 'American Psychological Association: Grief',
        href: 'https://www.apa.org/topics/grief',
      },
      {
        label: 'American Psychiatric Association: Prolonged Grief Disorder',
        href: 'https://www.psychiatry.org/patients-families/prolonged-grief-disorder',
      },
    ],
    service: 'individual',
    updated: UPDATED,
  },
  {
    path: '/specialties/trauma-therapy',
    kind: 'specialty',
    name: 'Trauma Therapy',
    h1: 'Trauma-informed therapy in Fort Thomas, KY',
    seoTitle: 'Trauma Therapy in Fort Thomas KY | Kelly Baker Curry, LCSW',
    metaDescription:
      'Trauma-informed therapy in Fort Thomas, KY and online in Kentucky and Ohio. Careful, paced support for how past experiences affect life now.',
    summary:
      'Careful, paced support for how past experiences still shape your reactions and relationships.',
    lead: 'Trauma-informed therapy helps you understand how past experiences still affect your body, beliefs, and relationships, without forcing you to retell everything before you are ready. Kelly works with adults in Fort Thomas and online in Kentucky and Ohio.',
    checklist: {
      title: 'Trauma may show up as',
      items: [
        'Feeling on guard even when you are safe',
        'Memories, dreams, or sensations that intrude',
        'Avoiding reminders, conversations, or closeness',
        'Shutting down or going numb during conflict',
        'Reactions that feel bigger than the moment',
        'Believing that what happened was your fault',
      ],
    },
    sections: [
      {
        heading: 'Safety and pace come first',
        paragraphs: [
          'You decide what to share and when. Early sessions often focus on getting to know each other, noticing what overwhelms you, and building ways to steady yourself. Details can wait, and some people find they do not need to go through every one.',
          'Before private practice, [Kelly worked in Mental Health Court](/about), a setting that called for close attention to trauma, accountability, and crisis. That experience shapes the grounded way she works today.',
        ],
      },
      {
        heading: 'What the work can include',
        paragraphs: [
          'Kelly uses a relational and cognitive processing approach, which looks at how past experiences shape the way you see yourself and relate to others.',
        ],
        bullets: [
          'Connecting present reactions to earlier experiences',
          'Examining beliefs about blame, trust, and worth',
          'Practicing grounding when your body goes on alert',
          'Setting boundaries that help you feel safer with people',
        ],
      },
      {
        heading: 'If you want a specific trauma protocol',
        paragraphs: [
          'Some people look for a structured treatment such as [EMDR or prolonged exposure](https://www.ptsd.va.gov/understand_tx/tx_basics.asp). If that is what you want, say so when you reach out. Kelly can talk honestly about whether her approach is a fit or whether another provider would serve you better.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do I have to talk about the trauma in detail?',
        answer:
          'No. You control what you share and when. Useful work can happen around how the experience affects you now.',
      },
      {
        question: 'Do I need a PTSD diagnosis to start?',
        answer:
          'No. Many people have been affected by difficult experiences without meeting criteria for post-traumatic stress disorder.',
      },
      {
        question: 'Can trauma affect my relationship?',
        answer:
          'Yes. It can influence trust, closeness, and conflict. Individual therapy, couples therapy, or both may be useful depending on the situation.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/specialties/anxiety-therapy',
      '/approach/emotionally-focused-therapy',
      '/resources/how-to-choose-a-therapist',
    ],
    sources: [
      {
        label:
          'National Institute of Mental Health: Post-Traumatic Stress Disorder',
        href: 'https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd',
      },
      {
        label: 'U.S. Department of Veterans Affairs: National Center for PTSD',
        href: 'https://www.ptsd.va.gov/',
      },
    ],
    service: 'individual',
    updated: UPDATED,
  },
  {
    path: '/specialties/life-transitions',
    kind: 'specialty',
    name: 'Life Transitions',
    h1: 'Therapy for life transitions in Fort Thomas, KY',
    seoTitle: 'Life Transitions Therapy Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Therapy for divorce, new parenthood, career change, and other life transitions in Fort Thomas, KY and online for adults in Kentucky and Ohio.',
    summary:
      'Support through divorce, new parenthood, career change, and other turning points.',
    lead: 'A life transition can leave you unsure who you are on the other side of it, even when you chose the change. Therapy gives you space to sort through what is ending, what is starting, and what you want to carry forward.',
    checklist: {
      title: 'Transitions people bring to therapy',
      items: [
        'Separation, divorce, or starting over',
        'Becoming a parent',
        'Children growing up or leaving home',
        'Changing careers, losing a job, or retiring',
        'Moving to a new place',
        'Caring for an aging parent',
      ],
    },
    sections: [
      {
        heading: 'Why good changes can feel hard too',
        paragraphs: [
          'Any major change disrupts routines, roles, and relationships at once. You can be grateful for a new baby and miss your old life. You can know a divorce was right and still grieve the marriage.',
          'Trouble often comes from believing you should be handling it better. Naming both sides of the experience tends to make the next decision clearer.',
        ],
      },
      {
        heading: 'What you might work on',
        paragraphs: ['Sessions are practical and reflective. You might:'],
        bullets: [
          'Separate urgent decisions from ones that can wait',
          '[Clarify the values](/approach/acceptance-and-commitment-therapy) you want to guide the next chapter',
          'Set boundaries with people who have strong opinions',
          'Rebuild routines that support sleep, health, and connection',
          'Grieve what the change has cost',
        ],
      },
      {
        heading: 'When the transition involves your family',
        paragraphs: [
          'If you are separating and raising children together, [coparenting therapy](/services/coparenting-therapy) can help the two of you communicate with less conflict. If the whole household is adjusting, [family therapy](/services/family-therapy) may fit better.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is a life transition a good enough reason for therapy?',
        answer:
          'Yes. You do not need a diagnosis or a crisis to benefit from support during a major change.',
      },
      {
        question: 'Can therapy help me decide whether to leave a relationship?',
        answer:
          'Therapy can help you understand your needs, fears, and options. Kelly will not make the decision for you. If you both want to talk it through, couples therapy can also hold that conversation.',
      },
      {
        question: 'Does Kelly offer therapy during a divorce?',
        answer:
          'Yes. Individual therapy can support you through separation or divorce, and coparenting therapy is available for parents. Neither is legal advice or a custody evaluation.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/services/coparenting-therapy',
      '/specialties/grief-counseling',
      '/resources/coparenting-communication-tips',
    ],
    sources: [
      {
        label: 'American Psychological Association: Divorce and child custody',
        href: 'https://www.apa.org/topics/divorce-child-custody',
      },
      NIMH_THERAPY,
    ],
    service: 'individual',
    updated: UPDATED,
  },
  {
    path: '/specialties/stress-and-burnout',
    kind: 'specialty',
    name: 'Stress & Burnout',
    h1: 'Therapy for stress and burnout in Fort Thomas, KY',
    seoTitle: 'Burnout & Stress Therapy Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Therapy for burnout, chronic stress, and overwhelm in Fort Thomas, KY and online in Kentucky and Ohio. Practical help from a licensed LCSW.',
    summary:
      'Practical help when you are exhausted, overcommitted, or running on empty.',
    lead: 'If rest no longer restores you, therapy can help you work out what is draining you, what you can change, and why saying no feels so hard. Kelly sees adults in Fort Thomas and online across Kentucky and Ohio.',
    checklist: {
      title: 'Signs you may be running on empty',
      items: [
        'Feeling exhausted even after a weekend off',
        'Dreading work you used to care about',
        'Snapping at people, or feeling nothing at all',
        'Never feeling finished',
        'Saying yes and resenting it',
        'Being home without really being present',
      ],
    },
    sections: [
      {
        heading: 'Stress and burnout are not quite the same',
        paragraphs: [
          'Stress often feels like too much: too many demands and not enough time. Burnout feels more like not enough: no energy, no motivation, no sense that your effort matters.',
          '[The World Health Organization describes burnout](https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases) as an occupational phenomenon that results from chronic workplace stress, not as a medical condition. Many people use the word for caregiving and parenting too, where the exhaustion is just as real. Burnout and [depression](/specialties/depression-therapy) can also overlap, which is one reason to talk it through with someone trained to notice the difference.',
        ],
      },
      {
        heading: 'What therapy can change',
        paragraphs: [
          'Therapy will not shorten your inbox. It can change how you respond to pressure and help you see choices that are hard to spot when you are depleted.',
        ],
        bullets: [
          'Identifying what is draining you and what is within your control',
          'Practicing boundaries and the guilt that comes with them',
          'Examining [perfectionism and people-pleasing](/specialties/self-esteem-therapy)',
          'Making decisions based on values rather than urgency',
          'Rebuilding recovery time that actually helps',
        ],
      },
    ],
    faq: [
      {
        question: 'Can therapy help if I cannot change my job right now?',
        answer:
          'Yes. The work can focus on boundaries, recovery, and how you respond to pressure, and on planning for a change later if you want one.',
      },
      {
        question: 'How do I know if it is burnout or depression?',
        answer:
          'They can look alike. Burnout is usually tied to a specific role and may ease away from it, while depression tends to follow you everywhere. A therapist or doctor can help you sort it out.',
      },
      {
        question: 'Are there appointments that fit around work?',
        answer:
          'In-person appointments are held Monday to Thursday between 9am and 6pm, with virtual sessions on Fridays. Share your availability when you request an appointment.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/specialties/anxiety-therapy',
      '/approach/acceptance-and-commitment-therapy',
      '/resources/how-often-should-you-go-to-therapy',
    ],
    sources: [
      {
        label: 'World Health Organization: Burn-out an occupational phenomenon',
        href: 'https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases',
      },
      {
        label:
          'National Center for Complementary and Integrative Health: Stress',
        href: 'https://www.nccih.nih.gov/health/stress',
      },
    ],
    service: 'individual',
    updated: UPDATED,
  },
  {
    path: '/specialties/self-esteem-therapy',
    kind: 'specialty',
    name: 'Self-Esteem & Identity',
    h1: 'Therapy for self-esteem and identity in Fort Thomas, KY',
    seoTitle: 'Self-Esteem Therapy in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Therapy for self-esteem, people-pleasing, and identity in Fort Thomas, KY and online in Kentucky and Ohio with Kelly Baker Curry, LCSW.',
    summary:
      'Work through self-criticism, people-pleasing, and questions about who you are.',
    lead: 'Self-esteem therapy looks at where your harshest beliefs about yourself came from, how they steer your choices, and how to relate to yourself with more fairness. It is available in Fort Thomas and online in Kentucky and Ohio.',
    checklist: {
      title: 'You might recognize',
      items: [
        'An inner voice you would never use with a friend',
        'Apologizing for things that are not your fault',
        'Keeping the peace at your own expense',
        'Brushing off compliments and holding on to criticism',
        'Not knowing what you want when someone asks',
        'Measuring your worth by what you get done',
      ],
    },
    sections: [
      {
        heading: 'Self-criticism usually had a job',
        paragraphs: [
          'Being hard on yourself may once have kept you safe, helped you succeed, or made you easier to be around. Pleasing people may have been the best option you had. These patterns make sense in context, and they can still cost you now.',
          'The goal is not to feel wonderful about yourself all the time. It is to stop treating every mistake as proof of something.',
        ],
      },
      {
        heading: 'How self-esteem therapy with Kelly works',
        paragraphs: [
          'The work combines looking back with trying things out in the present.',
        ],
        bullets: [
          'Tracing where core beliefs about yourself began',
          '[Catching self-critical thoughts](/approach/cognitive-behavioral-therapy) and weighing the evidence',
          'Practicing saying no, disagreeing, and asking for what you need',
          '[Clarifying values](/approach/acceptance-and-commitment-therapy) so choices feel like your own',
          'Noticing how you show up in relationships, including with Kelly',
        ],
      },
    ],
    faq: [
      {
        question: 'Can therapy really improve self-esteem?',
        answer:
          'Therapy can help you notice and change the thinking and relationship patterns that keep low self-worth in place. No therapist can guarantee a result, but these patterns are workable.',
      },
      {
        question: 'Can therapy help with people-pleasing?',
        answer:
          'Yes. It is a common focus. You can explore what makes disappointing others feel risky and practice boundaries in small steps.',
      },
      {
        question: 'Is this covered by insurance?',
        answer:
          'Insurance may be available for individual therapy. Benefits and eligibility may need to be verified before an appointment is confirmed.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/specialties/depression-therapy',
      '/specialties/life-transitions',
      '/approach/acceptance-and-commitment-therapy',
    ],
    sources: [
      NIMH_THERAPY,
      {
        label: 'American Psychological Association: Psychotherapy',
        href: 'https://www.apa.org/topics/psychotherapy',
      },
    ],
    service: 'individual',
    updated: UPDATED,
  },
  {
    path: '/specialties/premarital-counseling',
    kind: 'specialty',
    name: 'Premarital Counseling',
    h1: 'Premarital counseling in Fort Thomas, KY',
    seoTitle: 'Premarital Counseling in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Premarital counseling in Fort Thomas, KY for engaged and committed couples. Talk through money, family, conflict, and expectations with an LCSW.',
    summary:
      'Structured conversations about conflict, money, family, and expectations before you commit.',
    lead: 'Premarital counseling helps engaged and committed couples talk through the subjects that tend to cause trouble later, while things are going well. Sessions are $175 for 50 minutes and are self-pay.',
    checklist: {
      title: 'Conversations worth having now',
      items: [
        'Money, debt, and how you make financial decisions',
        'Whether you want children, and how you would raise them',
        'Extended family, holidays, and boundaries',
        'Sex, affection, and what helps you feel close',
        'Faith, values, and traditions',
        'How each of you behaves when you are hurt or angry',
      ],
    },
    sections: [
      {
        heading: 'You do not need a problem to come in',
        paragraphs: [
          'Couples often picture therapy as a last resort. Premarital work is different. You are learning how you each handle stress and disagreement, so that you recognize the pattern the first time it gets difficult.',
          'It is also useful for couples who live together, are remarrying, or are [blending families](/specialties/blended-families).',
        ],
      },
      {
        heading: 'What premarital counseling sessions look like',
        paragraphs: [
          'You both attend. Kelly asks about your history, strengths, and any recurring disagreements, then helps you slow down the conversations you usually rush or avoid.',
        ],
        bullets: [
          'Name what you each learned about marriage growing up',
          'Practice raising a concern without starting a fight',
          'Find out [how you reconnect after conflict](/approach/emotionally-focused-therapy)',
          'Turn assumptions into spoken agreements',
        ],
      },
      {
        heading: 'If you need a certificate or a set program',
        paragraphs: [
          'Some congregations and officiants require a particular course or proof of completion. Check what yours needs and mention it when you reach out, so Kelly can tell you whether these sessions would meet the requirement.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many premarital counseling sessions do we need?',
        answer:
          'It varies with what you want to cover. You and Kelly can set a focus in the first session and decide together how many make sense.',
      },
      {
        question: 'When should we start before the wedding?',
        answer:
          'Earlier is easier. Starting several months ahead leaves time to talk without wedding deadlines crowding in.',
      },
      {
        question: 'Does insurance cover premarital counseling?',
        answer:
          'No. Couples work is a self-pay service at this practice and is not billed through insurance.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/approach/emotionally-focused-therapy',
      '/resources/individual-or-couples-therapy',
      '/fees-insurance',
    ],
    sources: [
      {
        label:
          'International Centre for Excellence in Emotionally Focused Therapy: What is EFT?',
        href: 'https://iceeft.com/what-is-eft/',
      },
      {
        label: 'The Gottman Institute: Couples',
        href: 'https://www.gottman.com/couples/',
      },
    ],
    service: 'couples',
    updated: UPDATED,
  },

  {
    path: '/specialties/rebuilding-trust',
    kind: 'specialty',
    name: 'Rebuilding Trust',
    h1: 'Couples therapy after infidelity or broken trust',
    seoTitle: 'Couples Therapy After Infidelity | Fort Thomas KY LCSW',
    metaDescription:
      'Couples therapy after infidelity or broken trust in Fort Thomas, KY. A structured place to talk about what happened and decide what comes next.',
    summary:
      'A structured place to talk after an affair, secrecy, or a broken promise.',
    lead: 'Couples therapy after infidelity gives you both a structured place to talk about what happened, what it meant, and whether you want to rebuild. Kelly works with couples in Fort Thomas, and you do not have to decide the future of the relationship before you come in.',
    checklist: {
      title: 'You may be here because',
      items: [
        'An affair, online or in person, has come to light',
        'Money, messages, or a habit was kept secret',
        'The same questions come up every night with no relief',
        'One of you wants to move on and the other cannot yet',
        'You are living side by side and avoiding the subject',
        'You do not know whether to stay or go',
      ],
    },
    sections: [
      {
        heading: 'The first weeks are about steadiness',
        paragraphs: [
          'Finding out can bring shock, anger, trouble sleeping, and a need to go over every detail. The partner who broke trust may feel shame and want the conversation to end. Both reactions are common, and together they tend to set off a cycle of questions and retreat.',
          'Early sessions focus on slowing that cycle. You agree on how to talk about it at home, when to take a break, and what each of you needs to get through the week.',
        ],
      },
      {
        heading: 'What rebuilding trust can involve',
        paragraphs: [
          'Kelly draws from [Emotionally Focused Therapy (EFT)](/approach/emotionally-focused-therapy), which looks at what each partner is feeling underneath the fight. The work may include:',
        ],
        bullets: [
          'Honest answers, at a pace that informs without doing more harm',
          'Taking responsibility without collapsing into shame',
          'Making room for hurt that returns after a good week',
          'Clear agreements about contact, phones, money, or time',
          'Understanding what was happening in the relationship, without using it as an excuse',
        ],
      },
      {
        heading: 'If you are not sure you want to stay',
        paragraphs: [
          'Therapy does not have to mean reconciling. Some couples rebuild, and some decide to separate with more care than they could have managed alone. Kelly does not push either outcome.',
          'If you need space to think on your own, [individual therapy may be a better place to start](/resources/individual-or-couples-therapy). If you separate and share children, [coparenting therapy](/services/coparenting-therapy) can help with what comes next.',
        ],
      },
      {
        heading: 'When couples sessions are not the right place',
        paragraphs: [
          'If there is violence, threats, or control in the relationship, joint sessions can make things less safe. Seek individual support first. The [National Domestic Violence Hotline](https://www.thehotline.org/) is available at any hour at 1-800-799-7233.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can a relationship recover after infidelity?',
        answer:
          'Some do. It depends on many things, including whether both people want to repair it and whether the affair has ended. Therapy cannot promise an outcome, but it can help you have the conversations that a decision depends on.',
      },
      {
        question: 'Will the therapist take sides?',
        answer:
          'No. Kelly can be clear that trust was broken and still make room for both people to speak and be understood.',
      },
      {
        question: 'How long does it take to rebuild trust?',
        answer:
          'There is no set timeline. Trust tends to return through many small, consistent actions, and setbacks are common along the way.',
      },
      {
        question: 'Does insurance cover couples therapy after an affair?',
        answer:
          'Couples therapy at this practice is self-pay at $175 for a 50-minute session. Kelly can provide a superbill if you want to ask your insurer about out-of-network benefits.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/approach/emotionally-focused-therapy',
      '/resources/individual-or-couples-therapy',
      '/resources/ask-your-partner-to-try-couples-therapy',
    ],
    sources: [
      {
        label:
          'American Association for Marriage and Family Therapy: Infidelity',
        href: 'https://aamft.org/consumer_updates/infidelity.aspx',
      },
      {
        label: 'National Domestic Violence Hotline',
        href: 'https://www.thehotline.org/',
      },
    ],
    service: 'couples',
    updated: UPDATED,
  },
  {
    path: '/specialties/blended-families',
    kind: 'specialty',
    name: 'Blended Families',
    h1: 'Blended family therapy in Fort Thomas, KY',
    seoTitle: 'Blended Family Therapy in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Blended family and stepfamily therapy in Fort Thomas, KY. Support with stepparent roles, house rules, loyalty conflicts, and coparenting.',
    summary:
      'Help with stepparent roles, house rules, and loyalties that pull in different directions.',
    lead: 'Blended family therapy helps a new household find its footing: who does what, whose rules apply, and how children can care about everyone without choosing. Kelly works with couples, parents, and families in Fort Thomas.',
    checklist: {
      title: 'Blending a family can bring',
      items: [
        'Disagreements about rules and discipline',
        'A stepparent who feels like a guest in their own home',
        'Children who feel disloyal for getting along',
        'Different expectations in each household',
        'Tension with a former partner',
        'Little time left for the couple',
      ],
    },
    sections: [
      {
        heading: 'It usually takes longer than people expect',
        paragraphs: [
          'You may have dated for years, and living together is still new for everyone. The American Psychological Association notes that [a new stepfamily may need two to four years to adjust](https://www.apa.org/topics/families/stepfamily), even when things go well. Feeling unsettled after six months does not mean you made a mistake.',
          'Children are often [grieving something](/specialties/grief-counseling) at the same time: the family they had, a move, or time alone with a parent.',
        ],
      },
      {
        heading: 'What you might work on',
        paragraphs: [
          'Sessions may include the couple, a parent and child, or the whole household. You might:',
        ],
        bullets: [
          'Agree on which rules matter and who enforces them',
          'Let a stepparent build a relationship before taking on discipline',
          'Protect one-on-one time between parents and their children',
          'Talk about loyalty in a way children can understand',
          'Keep the couple relationship from running on leftovers',
        ],
      },
      {
        heading: 'Blended families and the other household',
        paragraphs: [
          'Much of the stress in a blended family begins outside it, in handoffs, schedules, and messages. [Coparenting therapy](/services/coparenting-therapy) focuses on that relationship, and these [coparenting communication tips](/resources/coparenting-communication-tips) are a place to start today.',
        ],
      },
    ],
    faq: [
      {
        question: 'Who should come to blended family therapy?',
        answer:
          'It depends on the concern. Many families begin with the couple or the parents, then bring in children when it would help. Kelly will talk through who should attend first.',
      },
      {
        question: 'Should a stepparent discipline the children?',
        answer:
          'Early on, it often works better for the parent to handle discipline while the stepparent builds trust. Over time that can change, as long as both adults agree on it.',
      },
      {
        question: 'Can we come in before we move in together?',
        answer:
          'Yes. Talking through roles, rules, and routines ahead of time can prevent arguments later. Premarital counseling can cover this too.',
      },
      {
        question: 'How much does blended family therapy cost?',
        answer:
          'Family therapy is $200 and couples therapy is $175 for a 50-minute session. Both are self-pay, and Kelly can provide a superbill.',
      },
    ],
    related: [
      '/services/family-therapy',
      '/services/coparenting-therapy',
      '/specialties/premarital-counseling',
      '/resources/talking-to-children-about-separation',
    ],
    sources: [
      {
        label: 'American Psychological Association: Making stepfamilies work',
        href: 'https://www.apa.org/topics/families/stepfamily',
      },
      {
        label:
          'American Academy of Child and Adolescent Psychiatry: Stepfamily Problems',
        href: 'https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Stepfamily-Problems-027.aspx',
      },
    ],
    service: 'family',
    updated: UPDATED,
  },
];
