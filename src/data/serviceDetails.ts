export type ServiceSlug =
  | 'individual-therapy'
  | 'couples-therapy'
  | 'family-therapy'
  | 'coparenting-therapy';

/** A heading whose last words are set in italics. */
export type Heading = { text: string; em: string };

type Line = { title: string; body: string };

/** Paragraphs and line bodies may contain `[label](href)` links. */
export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  /** The service as the practice lists it: breadcrumbs, labels, structured data. */
  officialName: string;
  payment: 'Insurance or self-pay' | 'Self-pay';
  seoTitle: string;
  metaDescription: string;
  ogDescription: string;
  /** Short summary, also used where other pages link here. */
  heroCopy: string;
  heading: Heading;
  lede: string;
  rate: string;
  rateNote: string;
  opening: { heading: Heading; paragraphs: string[] };
  reasons: { heading: Heading; items: Line[] };
  work: { heading: Heading; paragraphs: string[] };
  /** Four stages, drawn as a seed, a root, a stem, and a bloom. */
  change: { heading: Heading; items: Line[] };
  /** A line from Kelly's own bio. */
  quote: Heading;
  /** Who this suits, and where to go when something else would suit better. */
  fit: { heading: Heading; yes: string[]; instead: string[] };
  steps: { heading: Heading; items: Line[] };
  /** What meeting nearby or online looks like for this service. */
  local: string;
  cost: string[];
  faq: Array<{ question: string; answer: string }>;
  resources: Array<{ label: string; href: string }>;
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'individual-therapy',
    title: 'Individual Therapy',
    officialName: 'Individual Therapy',
    payment: 'Insurance or self-pay',
    seoTitle: 'Individual Therapy in Fort Thomas KY | Kelly Baker Curry',
    metaDescription:
      'Individual therapy in Fort Thomas, KY, with Kelly Baker Curry, MSW, MEd, LCSW. Support for anxiety, grief, trauma, stress, and life transitions.',
    ogDescription:
      'One-on-one support for stress, anxiety, transitions, grief, self-esteem, relationships, and personal growth.',
    heroCopy:
      'One-on-one support for stress, anxiety, transitions, grief, self-esteem, relationships, and personal growth.',
    heading: {
      text: 'Individual therapy for when you are tired of',
      em: 'carrying it alone.',
    },
    lede: 'One-on-one individual therapy with Kelly Baker Curry, LCSW, in Fort Thomas, KY, or online across Kentucky and Ohio. An hour that belongs to you, at a pace you can keep.',
    rate: '$150',
    rateNote: 'per 50-minute session',
    opening: {
      heading: { text: 'You may look fine', em: 'from the outside.' },
      paragraphs: [
        'You go to work. You answer the texts. You remember everyone’s appointments. And then the house gets quiet, and there it is again: the worry, the sadness, or the sense that you have lost track of yourself.',
        'You do not have to be falling apart to start therapy. You also do not need a neat explanation of what is wrong. “I’m not sure, I just don’t feel like myself” is a perfectly good place to begin.',
      ],
    },
    reasons: {
      heading: { text: 'What brings people to', em: 'individual therapy' },
      items: [
        {
          title: 'Your mind will not slow down',
          body: 'You replay conversations, plan for the worst, and wake up tired. [Anxiety therapy](/specialties/anxiety-therapy) can help you understand the worry and loosen its grip.',
        },
        {
          title: 'You lost someone, or something',
          body: 'Grief does not keep a schedule. [Grief counseling](/specialties/grief-counseling) gives it somewhere to go, whether the loss was last month or years ago.',
        },
        {
          title: 'Everything feels heavy or flat',
          body: 'When getting through the day takes all you have, [support for depression](/specialties/depression-therapy) can start small and stay gentle.',
        },
        {
          title: 'Something from the past still shows up',
          body: '[Trauma therapy](/specialties/trauma-therapy) moves carefully. You choose what to share and when.',
        },
        {
          title: 'Life changed and you have not caught up',
          body: 'A move, a divorce, a new baby, an empty house. [Life transitions](/specialties/life-transitions) can unsettle you even when you chose them.',
        },
      ],
    },
    work: {
      heading: { text: 'What individual therapy', em: 'is like with Kelly' },
      paragraphs: [
        'It is a conversation, not an interrogation. Kelly listens closely, asks honest questions, and points out patterns you may be too close to see. Some weeks you will leave with something practical to try. Other weeks, saying it out loud will be the work.',
        'She draws on [cognitive behavioral therapy](/approach/cognitive-behavioral-therapy) for the thoughts that keep you stuck, and [acceptance and commitment therapy](/approach/acceptance-and-commitment-therapy) for making room for hard feelings while you move toward what matters to you.',
        'She also pays attention to the people around you. Family, work, and history shape how you feel, so they belong in the room too.',
      ],
    },
    change: {
      heading: { text: 'What can shift', em: 'over time' },
      items: [
        {
          title: 'First, some relief',
          body: 'Saying it to someone who is not in the middle of it can take a little weight off, even early on.',
        },
        {
          title: 'Then, you see the pattern',
          body: 'You start to notice what sets off the worry or the low days, and what you tend to do next.',
        },
        {
          title: 'You try something different',
          body: 'You practice in small ways: setting a limit, resting without guilt, saying what you mean.',
        },
        {
          title: 'You feel more like yourself',
          body: 'Hard days still come. You have more ways to meet them, and you trust yourself more when they do.',
        },
      ],
    },
    quote: {
      text: 'My goal is to create a welcoming space where you can',
      em: 'explore, heal, and grow without judgment.',
    },
    fit: {
      heading: { text: 'Is individual therapy', em: 'right for you?' },
      yes: [
        'You want time and privacy to think out loud.',
        'You are dealing with worry, sadness, loss, or stress that keeps coming back.',
        'You keep repeating a pattern and want to understand it.',
        'You want an honest person outside your family and friends.',
      ],
      instead: [
        'If the main problem is between you and your partner, look at [couples therapy](/services/couples-therapy).',
        'If everyone at home is affected, [family therapy](/services/family-therapy) may help more.',
        'Not sure? Here is [how to choose between individual and couples therapy](/resources/individual-or-couples-therapy).',
      ],
    },
    steps: {
      heading: { text: 'Starting is simpler', em: 'than it feels' },
      items: [
        {
          title: 'Send a short request',
          body: 'Tell the office what kind of support you want and when you are free. A sentence or two is plenty.',
        },
        {
          title: 'Hear back about fit and times',
          body: 'The office follows up about openings, insurance, and any questions you have.',
        },
        {
          title: 'Come as you are',
          body: 'Your [first therapy session](/resources/first-therapy-session) is for getting to know each other. You will talk about what brought you in and what you hope will feel different.',
        },
      ],
    },
    local:
      'Clients come to individual therapy from Fort Thomas and nearby towns, and online sessions work well when you are short on time or would like to talk from your own couch.',
    cost: [
      'Individual therapy is $150 for a 50-minute session. Kelly accepts the insurance plans below for individual therapy. Your benefits may need to be verified before the first visit.',
      'Not sure what your plan covers? Call, text, or send a message and the office can help you with next steps.',
    ],
    faq: [
      {
        question: 'Do I need to know exactly what I want to work on?',
        answer:
          'No. Many people begin therapy with a general sense that something feels heavy, stuck, or difficult to sort through. The first sessions can help clarify direction.',
      },
      {
        question: 'Can I use insurance for individual therapy?',
        answer:
          'Insurance may be available for individual therapy. Benefits and eligibility may need to be verified before an appointment is confirmed.',
      },
      {
        question: 'How long are sessions?',
        answer: 'Individual therapy sessions are 50 minutes.',
      },
      {
        question: 'Is therapy confidential?',
        answer:
          'Therapy is private, with limits required by law and professional ethics. Kelly will review confidentiality and its limits as part of beginning care.',
      },
      {
        question: 'What if I am not sure whether therapy is right for me?',
        answer:
          'You do not need to be certain before reaching out. You can call, text, or send a message to ask about fit, availability, and next steps.',
      },
      {
        question: 'How long does individual therapy take?',
        answer:
          'It depends on what you are working on. Some people come for a few months around one problem, and others stay longer. You and Kelly will talk about how it is going and decide together.',
      },
      {
        question: 'Can I do individual therapy online?',
        answer:
          'Yes. Kelly offers video sessions on Fridays for people in Kentucky or Ohio. You can also mix online and in-person sessions as times allow.',
      },
      {
        question: 'What is the difference between therapy and counseling?',
        answer:
          'People often use the two words for the same thing. What matters more is the training and license behind them. Kelly is a Licensed Clinical Social Worker in Kentucky and holds an independent social work license in Ohio.',
      },
    ],
    resources: [
      {
        label:
          'American Psychological Association, Understanding psychotherapy',
        href: 'https://www.apa.org/topics/psychotherapy',
      },
      {
        label: 'National Institute of Mental Health, Psychotherapies',
        href: 'https://www.nimh.nih.gov/health/topics/psychotherapies',
      },
      { label: '988 Lifeline', href: 'https://988lifeline.org/' },
    ],
  },
  {
    slug: 'couples-therapy',
    title: 'Couples Therapy',
    officialName: 'Couples Therapy',
    payment: 'Self-pay',
    seoTitle: 'Couples Therapy & Marriage Counseling in Fort Thomas, KY',
    metaDescription:
      'Couples therapy and marriage counseling in Fort Thomas, KY, with Kelly Baker Curry, LCSW. Help with communication, trust, and conflict. $175 a session.',
    ogDescription:
      'Support for couples who want to improve communication, rebuild connection, navigate conflict, or strengthen their relationship.',
    heroCopy:
      'Support for couples who want to improve communication, rebuild connection, navigate conflict, or strengthen their relationship.',
    heading: {
      text: 'Couples therapy for when you keep having',
      em: 'the same argument.',
    },
    lede: 'Couples therapy with Kelly Baker Curry, LCSW, in Fort Thomas, KY, or online across Kentucky and Ohio. A calmer place to say the hard thing and be heard.',
    rate: '$175',
    rateNote: 'per 50-minute session',
    opening: {
      heading: { text: 'It is rarely about', em: 'the dishes.' },
      paragraphs: [
        'One of you brings it up. The other goes quiet, or gets loud. An hour later you are both hurt, and nobody remembers how it started. By morning you are polite again, and a little further apart.',
        'Most couples who get stuck here still care about each other. They are caught in a pattern that neither one chose. Couples therapy helps you see that pattern clearly, so you can stand on the same side of it.',
      ],
    },
    reasons: {
      heading: { text: 'Couples come in', em: 'when…' },
      items: [
        {
          title: 'Every talk turns into a fight',
          body: 'The subject changes but the ending does not. Slowing the conversation down can show you what each of you is really asking for.',
        },
        {
          title: 'You feel more like roommates',
          body: 'The logistics run fine. The closeness is missing, and neither of you knows how to bring it up.',
        },
        {
          title: 'Trust has been broken',
          body: 'After an affair or a painful secret, [rebuilding trust](/specialties/rebuilding-trust) takes honesty, time, and a steady place to talk.',
        },
        {
          title: 'You are about to get married',
          body: '[Premarital counseling](/specialties/premarital-counseling) lets you talk through money, family, and expectations before they become arguments.',
        },
        {
          title: 'You are not sure you want to stay',
          body: 'You can come in undecided. Couples therapy can help you think clearly about what comes next.',
        },
      ],
    },
    work: {
      heading: { text: 'Nobody gets', em: 'put on trial' },
      paragraphs: [
        'Kelly will not pick a side or keep score. In couples therapy the relationship is the client, and both of you get room to speak and time to finish a thought.',
        'Her work is shaped by [emotionally focused therapy](/approach/emotionally-focused-therapy), which looks beneath the argument to the hurt or fear that drives it. “You never listen” often means “I miss you.” That is a much easier thing to respond to.',
        'You will practice in the room: how to raise something without blame, how to stay when you want to leave, and how to come back to each other after a bad night.',
      ],
    },
    change: {
      heading: { text: 'How things can change', em: 'between you' },
      items: [
        {
          title: 'First, the temperature drops',
          body: 'With someone steady in the room, you can finish a hard conversation without it blowing up.',
        },
        {
          title: 'Then, you spot the cycle',
          body: 'You learn to say “we are doing it again” before the argument takes over.',
        },
        {
          title: 'You reach for each other',
          body: 'You practice asking for what you need, and answering when your partner asks.',
        },
        {
          title: 'You repair faster',
          body: 'You will still disagree. It stops feeling like the end of the world, and you find your way back sooner.',
        },
      ],
    },
    quote: {
      text: 'Meaningful therapeutic relationships deserve',
      em: 'time, attention, and intention.',
    },
    fit: {
      heading: { text: 'Is couples therapy', em: 'right for you two?' },
      yes: [
        'You are dating, engaged, married, or somewhere in between.',
        'You both want things to feel different, even if you disagree about how.',
        'You are recovering from a breach of trust.',
        'You are doing fine and want to stay that way.',
      ],
      instead: [
        'If your partner will not come, [individual therapy](/services/individual-therapy) can still help you decide what you want to do.',
        'If you have separated and share children, see [coparenting therapy](/services/coparenting-therapy).',
        'If you do not feel safe with your partner, please talk to someone privately first. The [National Domestic Violence Hotline](https://www.thehotline.org/) is free and open all day, every day.',
      ],
    },
    steps: {
      heading: { text: 'How couples therapy', em: 'begins' },
      items: [
        {
          title: 'One of you reaches out',
          body: 'You can add your partner to the request so you both hear about scheduling. If they are hesitant, here is [how to ask your partner to try couples therapy](/resources/ask-your-partner-to-try-couples-therapy).',
        },
        {
          title: 'You both share your side',
          body: 'Early sessions are for hearing what each of you hopes will change, and what has already been tried.',
        },
        {
          title: 'You work on the pattern together',
          body: 'You will name the cycle you get caught in and practice a different way through it.',
        },
      ],
    },
    local:
      'Couples therapy in person gives you both a neutral place to talk, away from the kitchen table. Online sessions can help when work schedules or child care make it hard to come in together.',
    cost: [
      'Couples therapy is $175 for a 50-minute session. It is self-pay, so no one needs a diagnosis for you to work on your relationship.',
      '[Here is why couples and family work is not billed to insurance](/fees-insurance#couples-family-insurance).',
    ],
    faq: [
      {
        question: 'Do both partners need to attend?',
        answer:
          'Couples therapy is generally most useful when both partners attend and participate in the work.',
      },
      {
        question: 'Is couples therapy only for relationships in crisis?',
        answer:
          'No. Couples therapy can support partners in crisis, but it can also help with communication, transitions, and strengthening connection before things feel urgent.',
      },
      {
        question: 'Will the therapist take sides?',
        answer:
          'The goal is not to pick a side. The work focuses on understanding the pattern between partners and helping both people communicate more clearly.',
      },
      {
        question: 'Can we come if we are unsure about staying together?',
        answer:
          'Yes. Therapy can help couples talk through uncertainty with more structure and care.',
      },
      {
        question: 'Is couples therapy billed through insurance?',
        answer:
          'No. Couples therapy is a self-pay service and is not billed through insurance.',
      },
      {
        question:
          'What is the difference between couples therapy and marriage counseling?',
        answer:
          'They usually mean the same thing. You do not need to be married to come to couples therapy. Dating, engaged, and long-term partners are welcome.',
      },
      {
        question: 'How long does couples therapy take?',
        answer:
          'It depends on what you are working through and how long it has been going on. Some couples come for a few months, and others stay longer. Kelly will talk with you both about how it is going.',
      },
      {
        question: 'Can we do couples therapy online?',
        answer:
          'Yes. Kelly offers video sessions on Fridays for couples in Kentucky or Ohio.',
      },
    ],
    resources: [
      {
        label: 'American Psychological Association: marriage and relationships',
        href: 'https://www.apa.org/topics/marriage-relationships',
      },
      {
        label: 'The Gottman Institute: resources for couples',
        href: 'https://www.gottman.com/couples/',
      },
    ],
  },
  {
    slug: 'family-therapy',
    title: 'Family Therapy',
    officialName: 'Family Therapy',
    payment: 'Self-pay',
    seoTitle: 'Family Therapy in Fort Thomas KY | Kelly Baker Curry, LCSW',
    metaDescription:
      'Family therapy in Fort Thomas, KY, with Kelly Baker Curry, MSW, MEd, LCSW. Support for conflict, transitions, parenting stress, and communication.',
    ogDescription:
      'Support for families working through communication challenges, transitions, conflict, parenting stress, and changing family dynamics.',
    heroCopy:
      'Support for families working through communication challenges, transitions, conflict, parenting stress, and changing family dynamics.',
    heading: { text: 'Family therapy for when home', em: 'feels tense.' },
    lede: 'Family therapy with Kelly Baker Curry, LCSW, in Fort Thomas, KY, or online across Kentucky and Ohio. Help for families who love each other and are having a hard time talking.',
    rate: '$200',
    rateNote: 'per 50-minute session',
    opening: {
      heading: { text: 'Everyone is trying.', em: 'Everyone is tired.' },
      paragraphs: [
        'Doors close a little harder than they used to. Dinner is quiet, or it is a fight. One person is worried, one is angry, and one has stopped saying anything at all.',
        'It is easy to decide that one person is the problem. Family therapy looks at it differently. It asks what is happening between all of you, and what each person needs in order to feel safe enough to try again.',
      ],
    },
    reasons: {
      heading: { text: 'Families reach out', em: 'when…' },
      items: [
        {
          title: 'Small things become big fights',
          body: 'A question about homework or chores turns into an argument about everything else.',
        },
        {
          title: 'A child or teen is struggling',
          body: 'You want to help without making it worse, and you would like support for yourselves too.',
        },
        {
          title: 'Two households are becoming one',
          body: '[Blended families](/specialties/blended-families) need time to work out roles, rules, and loyalties. It is normal for that to be bumpy.',
        },
        {
          title: 'You are grieving together, differently',
          body: 'One person needs to talk and another cannot. [Grief counseling](/specialties/grief-counseling) can make space for both.',
        },
        {
          title: 'Grown children and parents have drifted',
          body: 'Old hurts and unclear boundaries can keep people apart long after everyone wishes they were not.',
        },
      ],
    },
    work: {
      heading: { text: 'What happens in', em: 'family therapy' },
      paragraphs: [
        'Kelly keeps the conversation steady so that the loudest voice is not the only one heard. Each person gets a turn, including the quiet ones. Nobody is brought in to be blamed.',
        'Together you will look at how your family handles stress: who steps in, who pulls away, and what gets left unsaid. Then you will practice something new, like a clearer limit, a better question, or an apology that lands.',
        'Before private practice, Kelly was a special education teacher. She has spent years with children, parents, and the pressures families carry home.',
      ],
    },
    change: {
      heading: { text: 'What can get easier', em: 'at home' },
      items: [
        {
          title: 'First, everyone gets heard',
          body: 'People tend to soften once they believe someone has listened to their side.',
        },
        {
          title: 'Then, the roles make sense',
          body: 'You start to see who smooths things over, who explodes, and who disappears, and why.',
        },
        {
          title: 'You try a new way',
          body: 'Clearer limits, fewer lectures, better questions. Small changes, practiced at home.',
        },
        {
          title: 'Home feels lighter',
          body: 'There will still be slammed doors now and then. There can also be more ease, more laughing, and quicker apologies.',
        },
      ],
    },
    quote: {
      text: 'As a mother of three, I recognize both',
      em: 'the joys and challenges of raising a family.',
    },
    fit: {
      heading: { text: 'Is family therapy', em: 'right for your family?' },
      yes: [
        'The same argument keeps pulling everyone in.',
        'A loss, a move, or a divorce has changed how you live together.',
        'You are a parent who wants help staying calm and clear.',
        'You are adults who want a better relationship with a parent, child, or sibling.',
      ],
      instead: [
        'If the strain is mostly between you and your partner, start with [couples therapy](/services/couples-therapy).',
        'If you are raising children in two homes, look at [coparenting therapy](/services/coparenting-therapy).',
        'If one person needs space of their own first, [individual therapy](/services/individual-therapy) is a good place to begin.',
      ],
    },
    steps: {
      heading: { text: 'You do not have to bring', em: 'everyone at once' },
      items: [
        {
          title: 'Tell us who is in your family',
          body: 'Share what is going on and who you think should be there. It is fine if you are not sure.',
        },
        {
          title: 'Decide who comes first',
          body: 'Kelly will help you work out who should attend. Some family therapy starts with parents, or with only two people.',
        },
        {
          title: 'Find a goal you can share',
          body: 'You will look for one thing everyone would like to feel different at home, and start there.',
        },
      ],
    },
    local:
      'Family therapy at the home office feels closer to a living room than a waiting room, which can help everyone settle. Online sessions can include family members who live apart, as long as they are in Kentucky or Ohio.',
    cost: [
      'Family therapy is $200 for a 50-minute session, for the whole family rather than per person. It is a self-pay service.',
      '[Here is why couples and family work is not billed to insurance](/fees-insurance#couples-family-insurance).',
    ],
    faq: [
      {
        question: 'Who should attend family therapy?',
        answer:
          'Who attends depends on the family concern, age, relationships involved, and goals for the work. Kelly can help clarify this during scheduling.',
      },
      {
        question: 'Does every family member have to participate?',
        answer:
          'Not always. Some work may involve part of the family system, depending on what is most appropriate and useful.',
      },
      {
        question: 'Is family therapy only for major conflict?',
        answer:
          'No. Family therapy can also help with transitions, communication, parenting stress, and reconnecting before conflict becomes more intense.',
      },
      {
        question: 'Can family therapy help with parenting concerns?',
        answer:
          'Yes. Family therapy can include parent support, communication tools, boundary clarification, and practical problem-solving.',
      },
      {
        question: 'Is family therapy billed through insurance?',
        answer:
          'No. Family therapy is a self-pay service and is not billed through insurance.',
      },
      {
        question: 'What if someone in the family does not want to come?',
        answer:
          'That is common. You can start with the people who are willing. When one part of a family changes how it responds, the rest often feels it.',
      },
      {
        question: 'Can we do family therapy online?',
        answer:
          'Yes. Kelly offers video sessions on Fridays for families in Kentucky or Ohio.',
      },
      {
        question: 'How long does family therapy take?',
        answer:
          'It depends on your goals and how many people are involved. Kelly will check in with your family about what is helping and what still feels stuck.',
      },
    ],
    resources: [
      {
        label: 'CDC: Positive Parenting Tips',
        href: 'https://www.cdc.gov/child-development/positive-parenting-tips/index.html',
      },
      {
        label: 'CDC: Essentials for Parenting',
        href: 'https://www.cdc.gov/parents/essentials/index.html',
      },
    ],
  },
  {
    slug: 'coparenting-therapy',
    title: 'Coparenting Therapy',
    officialName: 'Coparenting Therapy or Divorce Support',
    payment: 'Self-pay',
    seoTitle: 'Coparenting Therapy & Divorce Support in Fort Thomas, KY',
    metaDescription:
      'Coparenting therapy and divorce support in Fort Thomas, KY and online with Kelly Baker Curry, LCSW. Calmer communication and less conflict. Self-pay.',
    ogDescription:
      'Structured support for parents who want to communicate more effectively, reduce conflict, and stay focused on their child’s well-being.',
    heroCopy:
      'Structured support for parents who want to communicate more effectively, reduce conflict, and stay focused on their child’s well-being.',
    heading: {
      text: 'Coparenting therapy for two homes and',
      em: 'one childhood.',
    },
    lede: 'Coparenting therapy with Kelly Baker Curry, LCSW, in Fort Thomas, KY, or online across Kentucky and Ohio. Practical help for parents who are no longer together and still raising a child together.',
    rate: '$225',
    rateNote: 'per 50-minute session',
    opening: {
      heading: {
        text: 'The relationship ended.',
        em: 'The parenting did not.',
      },
      paragraphs: [
        'There are still pickups, school forms, birthdays, and a phone that makes your stomach drop when it lights up. A text about soccer practice can turn into a fight about ten years ago.',
        'You do not have to be friends to do this well. Coparenting therapy helps you find a way of working together that is calm enough, clear enough, and kind enough for your child to relax in both homes.',
      ],
    },
    reasons: {
      heading: { text: 'Coparenting therapy can', em: 'help when…' },
      items: [
        {
          title: 'Every message feels like bait',
          body: 'You can learn to keep exchanges short, factual, and about your child. These [coparenting communication tips](/resources/coparenting-communication-tips) are a good start.',
        },
        {
          title: 'Your child is caught in the middle',
          body: 'Children notice more than we hope. Agreeing on what they hear, and from whom, can take weight off them.',
        },
        {
          title: 'The rules change at every handoff',
          body: 'Two homes will never match perfectly. You can still agree on the few things that matter most.',
        },
        {
          title: 'The separation or divorce is new',
          body: 'If you are still working out [how to talk to your children about separation](/resources/talking-to-children-about-separation), you do not have to find the words alone. There is also [divorce support](/specialties/divorce-counseling) for what you are carrying yourself.',
        },
        {
          title: 'A new partner has joined the picture',
          body: '[Blended families](/specialties/blended-families) bring new roles. Talking about them early can prevent hurt later.',
        },
      ],
    },
    work: {
      heading: { text: 'Less about the past,', em: 'more about Tuesday' },
      paragraphs: [
        'These sessions are structured and practical. Kelly keeps the focus on your child and on what needs to be decided, and steps in when an old argument starts to take over.',
        'You will work on how to raise a problem, when to write and when to talk, and what to do when you disagree. The aim is a few clear agreements you can both live with.',
        'Coparenting therapy is not mediation, legal advice, a custody evaluation, or court representation. For legal questions, please speak with an attorney.',
      ],
    },
    change: {
      heading: { text: 'What can get calmer', em: 'for your child' },
      items: [
        {
          title: 'First, fewer fires',
          body: 'You agree on how and when to contact each other, so every message stops feeling urgent.',
        },
        {
          title: 'Then, clearer rules',
          body: 'You settle the few things that matter in both homes, such as sleep, school, and screens.',
        },
        {
          title: 'You handle the surprises',
          body: 'Schedules change and children get sick. You have a way to sort it out without starting over.',
        },
        {
          title: 'Your child can relax',
          body: 'They can enjoy a birthday, a recital, or a ride between homes without watching both of your faces.',
        },
      ],
    },
    quote: {
      text: 'As a former teacher, I understand the importance of',
      em: 'patience, adaptability, and recognizing individual strengths.',
    },
    fit: {
      heading: { text: 'Is coparenting therapy', em: 'right for you both?' },
      yes: [
        'You are separated, divorced, or were never a couple, and you share a child.',
        'You can both agree to keep the focus on your child, even when it is hard.',
        'You want practical agreements, and you do not want to relive the relationship.',
        'A new school, home, or partner means the old plan no longer works.',
      ],
      instead: [
        'If you are still deciding whether to stay together, [couples therapy](/services/couples-therapy) is a better first step.',
        'If the other parent will not take part, [individual therapy](/services/individual-therapy) can help you steady your side of it.',
        'If you need custody or legal decisions, speak with a family law attorney.',
        'If you do not feel safe with the other parent, the [National Domestic Violence Hotline](https://www.thehotline.org/) is free and open all day, every day.',
      ],
    },
    steps: {
      heading: {
        text: 'Beginning coparenting therapy',
        em: 'without another fight',
      },
      items: [
        {
          title: 'Either parent can reach out',
          body: 'One of you can make the first contact. Ask the office how to include the other parent in scheduling.',
        },
        {
          title: 'Agree on what matters for your child',
          body: 'You will start with what you both want for them. There is often more overlap than you expect.',
        },
        {
          title: 'Build a plan you can use',
          body: 'You will set guidelines for messages, handoffs, and decisions, then adjust them as real life tests them.',
        },
      ],
    },
    local:
      'Coparenting therapy in person gives you neutral ground that belongs to neither of you. Online sessions are worth asking about if you live in different towns or would rather not share a waiting area.',
    cost: [
      'Coparenting therapy or divorce support is $225 for a 50-minute session. It is a self-pay service.',
      '[Here is why couples and family work is not billed to insurance](/fees-insurance#couples-family-insurance).',
    ],
    faq: [
      {
        question: 'Is coparenting therapy the same as legal mediation?',
        answer:
          'No. Coparenting therapy is not legal mediation, legal advice, custody evaluation, or court representation.',
      },
      {
        question: 'Can both parents receive scheduling communication?',
        answer:
          'Ask when you first reach out. Tell the office how to contact the other parent, so scheduling can include you both.',
      },
      {
        question: 'Is this service court-related?',
        answer:
          'This service is therapy-focused and practical. It is not court representation or a substitute for legal guidance.',
      },
      {
        question: 'What if communication is very tense?',
        answer:
          'Sessions can focus on slowing communication down, reducing escalation, and creating clearer guidelines for contact.',
      },
      {
        question: 'Is coparenting therapy billed through insurance?',
        answer:
          'No. Coparenting therapy is a self-pay service and is not billed through insurance.',
      },
      {
        question:
          'What is the difference between coparenting therapy and couples therapy?',
        answer:
          'Couples therapy works on the relationship between partners. Coparenting therapy leaves that relationship alone and works on how you raise your child together.',
      },
      {
        question: 'Can we do coparenting therapy online?',
        answer:
          'Yes. Kelly offers video sessions on Fridays for parents in Kentucky or Ohio.',
      },
      {
        question: 'Do our children come to coparenting sessions?',
        answer:
          'The work is between the parents. If your child or whole family could use support too, ask about family therapy.',
      },
    ],
    resources: [
      {
        label: 'AFCC Family Resources',
        href: 'https://www.afccnet.org/Resource-Center/Family-Resources',
      },
      {
        label: 'AFCC, Understanding the Parenting Coordination Process',
        href: 'https://www.afccnet.org/Resource-Center/Family-Resources/Understanding-the-Parenting-Coordination-Process',
      },
      {
        label: 'CDC Positive Parenting Tips',
        href: 'https://www.cdc.gov/child-development/positive-parenting-tips/index.html',
      },
      { label: '988 Lifeline', href: 'https://988lifeline.org/' },
    ],
  },
];

export function getServiceDetail(slug: string) {
  return serviceDetails.find((service) => service.slug === slug);
}
