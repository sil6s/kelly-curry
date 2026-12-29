import type { ContentPage } from './types';

const UPDATED = '2026-12-28';

/** Newer guides. Shown together with `articles` on the blog page. */
export const posts: ContentPage[] = [
  {
    path: '/resources/in-person-or-online-therapy',
    kind: 'article',
    name: 'In-person or online therapy?',
    h1: 'In-person or online therapy: which is right for you?',
    seoTitle: 'In-Person or Online Therapy in KY & Ohio: How to Choose',
    metaDescription:
      'In-person or online therapy? How each one feels, when a mix of both works best, and what changes if you live in Kentucky or Ohio.',
    summary: 'How each one feels, and why you may not have to pick just one.',
    lead: 'Both can work well. Online therapy saves travel and suits a full week. In-person therapy gives you privacy and a change of scene. You can also combine them, which is often the easiest way to keep going when life gets busy.',
    sections: [
      {
        heading: 'Does online therapy work as well?',
        paragraphs: [
          'For many common concerns, yes. A [2022 review of clinical trials](https://pubmed.ncbi.nlm.nih.gov/35007437/) found video therapy and in-person therapy about equally helpful for depression. What tends to matter more is whether you feel comfortable with your therapist and can show up regularly.',
        ],
      },
      {
        heading: 'When online therapy may suit you',
        paragraphs: ['Meeting by video can be a good choice if:'],
        bullets: [
          'The drive would make it hard to come every week',
          'You have young children at home or a tight workday',
          'You feel more at ease in your own space',
          'You have a private room and a steady internet connection',
        ],
      },
      {
        heading: 'When in-person therapy may suit you',
        paragraphs: ['Coming to the office can be better if:'],
        bullets: [
          'You cannot talk freely at home',
          'You want a clear break between therapy and the rest of your day',
          'Screens tire you out, or you find it hard to focus on them',
          'You and your partner are in a stretch of intense conflict',
        ],
      },
      {
        heading: 'Why a mix of both can work best',
        paragraphs: [
          'Some people like to meet in person at first, then move some sessions online. Others meet by video most of the time and come in when there is something big to talk about.',
          'At Kelly’s practice, [in-person sessions](/areas-served/northern-kentucky) are Monday to Thursday in Fort Thomas and [online sessions](/online-therapy) are on Fridays. You can do either one, or some of each. Changing from one to the other depends on open times.',
        ],
      },
      {
        heading: 'Kentucky, Ohio, and where you are sitting',
        paragraphs: [
          'Therapists are licensed by state, and what counts is where you are during the session. Kelly is licensed in both Kentucky and Ohio. You could live in [Cincinnati](/areas-served/cincinnati-ohio), come to Fort Thomas one week, and meet by video from home the next.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I switch between in-person and online therapy?',
        answer:
          'Yes, when times are open. Tell the office what you would like when you request an appointment, and talk with Kelly as your needs change.',
      },
      {
        question: 'Does online therapy cost less?',
        answer:
          'No. Kelly’s rates are the same either way: $150 for a 50-minute individual session, for example. If you use insurance, ask whether your plan covers video and office visits the same way.',
      },
      {
        question: 'Can I do online therapy while I am on vacation?',
        answer:
          'You need to be in Kentucky or Ohio at the time of the session. If you will be in another state, plan to reschedule.',
      },
    ],
    related: [
      '/online-therapy',
      '/areas-served/northern-kentucky',
      '/areas-served/cincinnati-ohio',
      '/resources/first-therapy-session',
    ],
    sources: [
      {
        label:
          'Telemedicine and e-Health (2022): Teletherapy versus in-person psychotherapy for depression',
        href: 'https://pubmed.ncbi.nlm.nih.gov/35007437/',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/how-often-should-you-go-to-therapy',
    kind: 'article',
    name: 'How often should you go to therapy?',
    h1: 'How often should you go to therapy?',
    seoTitle: 'How Often Should You Go to Therapy? Weekly, Biweekly & More',
    metaDescription:
      'How often should you go to therapy? Why most people start weekly, when every other week makes sense, and how to tell you are ready to come less.',
    summary: 'Why weekly is a common start, and when to space sessions out.',
    lead: 'Most people start with weekly therapy, then come less often as things get steadier. How often you should go depends on what you are dealing with, your budget, and what you can keep up.',
    sections: [
      {
        heading: 'Why weekly therapy is a common start',
        paragraphs: [
          'Meeting every week helps you and your therapist get to know each other. It also means less time spent catching up and more time on the thing you came for. If you try something new on Tuesday, you can talk about how it went before it fades.',
        ],
      },
      {
        heading: 'When every other week can work',
        paragraphs: ['Meeting every two weeks may be enough if:'],
        bullets: [
          'You have been coming for a while and feel steadier',
          'You want time to practice between sessions',
          'Weekly sessions would strain your budget',
          'You are checking in on a goal, not working through a crisis',
        ],
      },
      {
        heading: 'How long does therapy take?',
        paragraphs: [
          'There is no set number. The American Psychological Association says that about half of people recover within [15 to 20 sessions](https://www.apa.org/ptsd-guideline/patients-and-families/length-treatment) on average, based on their own reports. Some people need fewer. Others stay longer because the work is deeper or the support helps.',
        ],
      },
      {
        heading: 'Making it easier to keep going',
        paragraphs: [
          'The best schedule is one you can stick to. If driving is the hard part, [online therapy](/online-therapy) or a [mix of online and in-person sessions](/resources/in-person-or-online-therapy) may help. If cost is the hard part, bring it up. [Knowing your costs](/resources/therapy-cost-and-insurance) early makes it easier to plan.',
        ],
      },
      {
        heading: 'Signs you may be ready to come less often',
        paragraphs: [
          'You handle hard moments sooner, sessions feel lighter, or you have to think about what to bring. Tell your therapist. Spacing out sessions is a normal part of therapy, and so is coming back later.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is therapy once a month enough?',
        answer:
          'It can be, as a check-in after you have made progress. It is usually too far apart when you are just starting or going through a hard time.',
      },
      {
        question: 'How often should couples go to therapy?',
        answer:
          'Many couples begin weekly so that arguments do not pile up between sessions, then space them out as things improve.',
      },
      {
        question: 'What if I need more than weekly support?',
        answer:
          'Tell your therapist. They can help you find a higher level of care. If you are in crisis, call or text 988 at any time.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/resources/first-therapy-session',
      '/resources/in-person-or-online-therapy',
      '/fees-insurance',
    ],
    sources: [
      {
        label:
          'American Psychological Association: How long will it take for treatment to work?',
        href: 'https://www.apa.org/ptsd-guideline/patients-and-families/length-treatment',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/panic-attack-or-anxiety',
    kind: 'article',
    name: 'Panic attack or anxiety?',
    h1: 'Panic attack or anxiety: how to tell the difference',
    seoTitle: 'Panic Attack or Anxiety? How to Tell the Difference',
    metaDescription:
      'Is it a panic attack or anxiety? How each one feels, what to do in the moment, when to get medical help, and how therapy can help you feel safer.',
    summary: 'How each one feels, and what can help in the moment.',
    lead: 'A panic attack is a sudden wave of intense fear with strong body symptoms. Anxiety usually builds more slowly and can stay in the background for days or months. You can have both, and both can get better.',
    sections: [
      {
        heading: 'What a panic attack feels like',
        paragraphs: [
          'Panic attacks can come [with no clear trigger](https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms), even during sleep. They can last from a few minutes to an hour, or longer. You might notice:',
        ],
        bullets: [
          'A racing heart, shaking, or tingling',
          'Trouble breathing or chest pain',
          'Feeling out of control, or as if you might die',
        ],
      },
      {
        heading: 'What anxiety feels like',
        paragraphs: [
          'Anxiety is often quieter and longer. You may worry about money, work, or family more than the situation calls for, sleep badly, or feel tense and on edge. People often say “anxiety attack” when worry spikes. It is an everyday phrase, not a formal diagnosis.',
        ],
      },
      {
        heading: 'What to do during a panic attack',
        paragraphs: ['You do not have to make it stop. Try to let it pass:'],
        bullets: [
          'Remind yourself that this is panic and that it will end',
          'Breathe out slowly, a little longer than you breathe in',
          'Name five things you can see around you',
          'Stay where you are if it is safe to do so',
        ],
      },
      {
        heading: 'When to get medical help',
        paragraphs: [
          'Panic can feel a lot like a heart problem. If you have chest pain or trouble breathing and are not sure of the cause, call 911 or go to an emergency room. It is also worth seeing a doctor after a first attack to rule out other causes.',
        ],
      },
      {
        heading: 'How therapy helps with panic attacks and anxiety',
        paragraphs: [
          'Therapy can help you understand what sets off the alarm, and slowly go back to places or situations you have been avoiding. [Cognitive behavioral therapy](/approach/cognitive-behavioral-therapy) is one common approach. Kelly offers [anxiety therapy](/specialties/anxiety-therapy) in Fort Thomas and online in Kentucky and Ohio.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can a panic attack hurt you?',
        answer:
          'Panic attacks feel awful, but the National Institute of Mental Health says they are not life-threatening. Get medical help if you are not sure that panic is the cause.',
      },
      {
        question: 'Does one panic attack mean I have panic disorder?',
        answer:
          'No. Panic disorder involves repeated, unexpected attacks and ongoing worry about having more. One attack on its own is not a disorder.',
      },
      {
        question: 'Can I get help for panic attacks online?',
        answer:
          'Often, yes. Kelly sees adults online anywhere in Kentucky and Ohio. In-person sessions may be better if you do not have a private place to talk.',
      },
    ],
    related: [
      '/specialties/anxiety-therapy',
      '/approach/cognitive-behavioral-therapy',
      '/specialties/stress-and-burnout',
      '/resources/first-therapy-session',
    ],
    sources: [
      {
        label:
          'National Institute of Mental Health: Panic disorder, when fear overwhelms',
        href: 'https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms',
      },
      {
        label:
          'National Institute of Mental Health: Generalized anxiety disorder',
        href: 'https://www.nimh.nih.gov/health/publications/generalized-anxiety-disorder-gad',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/ask-your-partner-to-try-couples-therapy',
    kind: 'article',
    name: 'Asking your partner to try couples therapy',
    h1: 'How to ask your partner to try couples therapy',
    seoTitle: 'How to Ask Your Partner to Try Couples Therapy',
    metaDescription:
      'How to ask your partner to try couples therapy without starting a fight: when to bring it up, what to say, and what to do if the answer is no.',
    summary: 'When to bring it up, what to say, and what to do with a no.',
    lead: 'Pick a calm moment, talk about what you want for the two of you, and ask for one session, not a long commitment. Couples therapy is easier to agree to when it does not sound like a verdict on who is at fault.',
    sections: [
      {
        heading: 'Choose the moment',
        paragraphs: [
          'Do not bring it up during a fight or as a threat. Try a walk, a drive, or a quiet evening. Say ahead of time that you would like to talk about something that matters to you, so it does not feel like an ambush.',
        ],
      },
      {
        heading: 'What to say about couples therapy',
        paragraphs: [
          'Start with “I” and “us.” A few ways to open the conversation:',
        ],
        bullets: [
          '“I miss feeling close to you. I would like us to get some help with that.”',
          '“We keep having the same argument. I want to learn how to do it differently, and that includes me.”',
          '“Would you come to one session and then tell me what you think?”',
        ],
      },
      {
        heading: 'What to leave out',
        paragraphs: [
          'Avoid “you need therapy,” a list of old mistakes, or “everyone thinks we should.” Your partner is likely to hear blame and stop listening.',
        ],
      },
      {
        heading: 'If your partner is worried',
        paragraphs: [
          'Ask what bothers them. They may expect the therapist to take sides, or worry about the cost. You can look at the [therapist’s page](/about) together, check the [fees](/fees-insurance), and read about [what happens in a first session](/resources/first-therapy-session). Letting your partner help choose can make it feel shared.',
        ],
      },
      {
        heading: 'If the answer is no',
        paragraphs: [
          'You can still go on your own. [Individual therapy](/services/individual-therapy) can help you work on your side of the pattern and get clear on what you need. Sometimes a partner becomes curious later. This guide compares [individual and couples therapy](/resources/individual-or-couples-therapy).',
          'If you are afraid of your partner, couples therapy is not the place to start. The [National Domestic Violence Hotline](https://www.thehotline.org/) is free and private, at 800-799-7233.',
        ],
      },
    ],
    faq: [
      {
        question: 'Does a couples therapist take sides?',
        answer:
          'A couples therapist works for the relationship. They may challenge each of you at times, but the goal is to understand the pattern, not to pick a winner.',
      },
      {
        question: 'Do we have to be close to breaking up?',
        answer:
          'No. Many couples come because they want to communicate better or feel close again. Starting earlier often gives you more to work with.',
      },
      {
        question: 'Can we do couples therapy online?',
        answer:
          'Kelly offers couples therapy in Fort Thomas and online when it is a good fit. You both need to be in Kentucky or Ohio during the session.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/resources/individual-or-couples-therapy',
      '/approach/emotionally-focused-therapy',
      '/specialties/rebuilding-trust',
    ],
    sources: [
      {
        label: 'American Psychological Association: Marriage and relationships',
        href: 'https://www.apa.org/topics/marriage-relationships',
      },
      {
        label: 'National Domestic Violence Hotline',
        href: 'https://www.thehotline.org/',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/what-is-a-superbill',
    kind: 'article',
    name: 'What is a superbill?',
    h1: 'What is a superbill, and how do you use one for therapy?',
    seoTitle: 'What Is a Superbill for Therapy? How to Get Paid Back',
    metaDescription:
      'A superbill is an itemized receipt you send to your insurer to ask for money back on therapy. What it includes, how to file it, and what to ask first.',
    summary: 'The receipt that lets you ask your insurer to pay you back.',
    lead: 'A superbill is a detailed receipt for therapy you have already paid for. You send it to your insurance company, and if your plan has out-of-network benefits, it may pay part of the cost back to you.',
    sections: [
      {
        heading: 'What is on a superbill',
        paragraphs: ['It has more detail than a card receipt. Most include:'],
        bullets: [
          'Your name and date of birth',
          'The therapist’s name, license, tax ID, and provider number (NPI)',
          'The date of each session and what you paid',
          'A code for the type of session',
          'A diagnosis code, which most insurers require',
        ],
      },
      {
        heading: 'How to use a superbill for therapy',
        paragraphs: ['The steps are much the same with any insurer:'],
        bullets: [
          'Call your plan and ask about out-of-network mental health benefits',
          'Pay for your session and ask your therapist for a superbill',
          'Send it in with your plan’s claim form, online or by mail',
          'Keep a copy, and note the date you sent it',
          'Read the explanation of benefits that comes back',
        ],
      },
      {
        heading: 'What to ask your insurer first',
        paragraphs: ['Ask these before you count on any money back:'],
        bullets: [
          'Do I have out-of-network benefits for therapy?',
          'Is there a separate deductible, and how much is left?',
          'What share do you pay after that?',
          'How soon do I need to send in a claim?',
        ],
      },
      {
        heading: 'Superbills for couples and family therapy',
        paragraphs: [
          'Insurers usually want a diagnosis for one person, and many do not pay for [couples](/resources/does-insurance-cover-couples-therapy) or family sessions. Think about whether you want a diagnosis in your record, and talk it over with your therapist first.',
        ],
      },
      {
        heading: 'Superbills at this practice',
        paragraphs: [
          'Kelly can provide a superbill for any service. If you have [a plan she accepts](/fees-insurance), you may not need one for [individual therapy](/services/individual-therapy).',
        ],
      },
    ],
    faq: [
      {
        question: 'Does a superbill mean I will get money back?',
        answer:
          'No. Your plan decides. Many people have to meet an out-of-network deductible first, and some plans have no out-of-network benefits at all.',
      },
      {
        question: 'Can I pay with an HSA and also send in a superbill?',
        answer:
          'If your insurer pays you back for a cost you covered with HSA money, that part may need to go back into the account. Ask your HSA administrator or a tax professional.',
      },
      {
        question: 'How long does a superbill claim take?',
        answer:
          'It varies by insurer, and often takes a few weeks. If you hear nothing, call with the date you sent it and ask for the claim number.',
      },
    ],
    related: [
      '/fees-insurance',
      '/resources/therapy-cost-and-insurance',
      '/resources/does-insurance-cover-couples-therapy',
      '/services/couples-therapy',
    ],
    sources: [
      {
        label: 'HealthCare.gov: Out-of-network coinsurance',
        href: 'https://www.healthcare.gov/glossary/out-of-network-coinsurance/',
      },
      {
        label: 'IRS Publication 502: Medical and dental expenses',
        href: 'https://www.irs.gov/publications/p502',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/grief-during-the-holidays',
    kind: 'article',
    name: 'Grief during the holidays',
    h1: 'How to handle grief during the holidays',
    seoTitle: 'Grief During the Holidays: Gentle Ways to Get Through',
    metaDescription:
      'Grief during the holidays can feel heavier. Gentle ways to plan the day, talk with family, keep or change traditions, and know when to get support.',
    summary: 'Planning the day, changing traditions, and leaving early.',
    lead: 'Grief during the holidays is often heavier because the empty chair is easier to see. You are allowed to keep a tradition, change it, or skip it this year. A small plan can make the day feel less like something that happens to you.',
    sections: [
      {
        heading: 'Why grief can feel heavier during the holidays',
        paragraphs: [
          'Songs, recipes, and gatherings bring people back to mind. Others may expect you to be cheerful. Birthdays and anniversaries can do the same thing. It does not mean you are going backward.',
        ],
      },
      {
        heading: 'Make a small plan',
        paragraphs: ['You do not have to decide everything. It may help to:'],
        bullets: [
          'Pick the one or two parts of the day that matter to you',
          'Drive yourself, so you can leave when you want to',
          'Tell the host you might step out or go home early',
          'Choose one person you can text if it gets hard',
          'Leave the next day open',
        ],
      },
      {
        heading: 'Keep, change, or skip traditions',
        paragraphs: [
          'You could cook their favorite dish, light a candle, or tell a story about them. You could also do something completely different. What you choose this year does not have to be what you do every year.',
        ],
      },
      {
        heading: 'When your family grieves differently',
        paragraphs: [
          'One person wants to talk about it, and another leaves the room. Neither is wrong. Say what you need in plain words: “I would like to say her name at dinner. Is that okay with you?”',
          'If children are grieving too, ask what they would like to do, and let them have fun without guilt.',
        ],
      },
      {
        heading: 'When grief needs more support',
        paragraphs: [
          'The [National Institute on Aging](https://www.nia.nih.gov/health/grief-and-mourning/coping-grief-and-loss) suggests getting help if sadness makes it hard to get through daily life. [Grief counseling](/specialties/grief-counseling) gives you a place to talk about the person you lost without looking after anyone else’s feelings. Kelly meets with people in Fort Thomas and [online](/online-therapy) in Kentucky and Ohio.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is it okay to skip the holidays when you are grieving?',
        answer:
          'Yes. It can help to tell people early and to plan something gentle for yourself, so the day is not empty unless you want it to be.',
      },
      {
        question: 'What do you say to someone who is grieving at the holidays?',
        answer:
          'Keep it simple: “I am thinking of you, and I miss him too.” Invite them, and make it easy for them to say no.',
      },
      {
        question: 'Why is the second year sometimes harder?',
        answer:
          'In the first year, shock and other people’s support can carry you. Later, there may be less of both. Grief does not follow a calendar.',
      },
    ],
    related: [
      '/specialties/grief-counseling',
      '/resources/supporting-someone-who-is-grieving',
      '/services/individual-therapy',
      '/specialties/life-transitions',
    ],
    sources: [
      {
        label: 'National Institute on Aging: Coping with grief and loss',
        href: 'https://www.nia.nih.gov/health/grief-and-mourning/coping-grief-and-loss',
      },
      {
        label: 'Hospice Foundation of America',
        href: 'https://hospicefoundation.org/',
      },
    ],
    updated: UPDATED,
  },
];
