import type { ContentPage } from './types';

const UPDATED = '2026-12-28';

export const articles: ContentPage[] = [
  {
    path: '/resources/how-to-choose-a-therapist',
    kind: 'article',
    name: 'How to choose a therapist',
    h1: 'How to choose a therapist in Northern Kentucky',
    seoTitle: 'How to Choose a Therapist in Northern Kentucky',
    metaDescription:
      'What therapist credentials mean in Kentucky, which questions to ask on a first call, and how to tell whether a therapist is a good fit for you.',
    summary:
      'What the letters mean, what to ask on a first call, and how to judge fit.',
    lead: 'Choose a therapist who is licensed in your state, has experience with what you are facing, fits your budget, and is someone you can be honest with. Credentials get you a shortlist. Fit decides the rest.',
    sections: [
      {
        heading: 'What the letters after a name mean',
        paragraphs: [
          '[Several licenses](/resources/lcsw-psychologist-or-psychiatrist) qualify someone to provide therapy in Kentucky. None is automatically better than the others.',
        ],
        bullets: [
          'LCSW: licensed clinical social worker, with a master’s degree in social work and supervised clinical experience. In Ohio, the comparable independent license is LISW.',
          'LPCC: licensed professional clinical counselor',
          'LMFT: licensed marriage and family therapist',
          'Psychologist (PhD or PsyD): doctoral training that often includes psychological testing',
          'Psychiatrist (MD or DO): a medical doctor who can prescribe medication',
        ],
      },
      {
        heading: 'Questions to ask a therapist before you book',
        paragraphs: [
          'Most therapists expect these questions. You are not being difficult by asking them.',
        ],
        bullets: [
          'Have you worked with people dealing with what I am dealing with?',
          'What would a typical session with you look like?',
          'Are you more of a listener, or more direct?',
          'What do you charge, and do you take my insurance for this type of therapy?',
          'How soon could we start, and how often would we meet?',
          'How will we know if it is working?',
        ],
      },
      {
        heading: 'How to tell if it is a good fit',
        paragraphs: [
          'The relationship between client and therapist is one of the more consistent predictors of how therapy goes. After two or three sessions, ask yourself whether you feel respected, whether you can say the uncomfortable thing, and whether you leave with something to think about.',
          'If something is off, say so. A good therapist will want to know, and will help you find someone else if needed.',
        ],
      },
      {
        heading: 'How to check a license',
        paragraphs: [
          'Each state licensing board lets you look up a provider online. Search for the [Kentucky Board of Social Work](https://bsw.ky.gov/), or the Ohio Counselor, Social Worker and Marriage and Family Therapist Board, and enter the name or license number. Kelly’s license numbers are listed on her [About page](/about).',
        ],
      },
    ],
    faq: [
      {
        question: 'What is the difference between a therapist and a counselor?',
        answer:
          'In everyday use, very little. "Therapist" is a general term that includes social workers, counselors, marriage and family therapists, and psychologists. The license tells you more than the title.',
      },
      {
        question: 'Is it okay to try more than one therapist?',
        answer:
          'Yes. It is reasonable to have a first conversation with two or three before you decide.',
      },
    ],
    related: [
      '/about',
      '/approach',
      '/resources/first-therapy-session',
      '/resources/lcsw-psychologist-or-psychiatrist',
    ],
    sources: [
      {
        label: 'American Psychological Association: Psychotherapy',
        href: 'https://www.apa.org/topics/psychotherapy',
      },
      {
        label: 'National Institute of Mental Health: Psychotherapies',
        href: 'https://www.nimh.nih.gov/health/topics/psychotherapies',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/first-therapy-session',
    kind: 'article',
    name: 'What happens in a first therapy session',
    h1: 'What happens in a first therapy session?',
    seoTitle: 'What to Expect in Your First Therapy Session',
    metaDescription:
      'What happens in a first therapy session, what you will be asked, how to prepare, and what you do not have to share. A plain-language guide.',
    summary: 'What you will be asked, how to prepare, and what can wait.',
    lead: 'In a first therapy session you talk about what brings you in, go over privacy and paperwork, and start to see whether you and the therapist fit. You do not need to prepare a speech or tell your whole story.',
    sections: [
      {
        heading: 'Before you arrive',
        paragraphs: [
          'You will usually fill out intake and consent forms ahead of time. At Kelly’s practice, these are on the [patient resources page](/patient-resources). Completing them early leaves more of the hour for talking.',
          'If it helps, write down two or three things: why now, what you have already tried, and what you hope will be different.',
        ],
      },
      {
        heading: 'What you may be asked in a first session',
        paragraphs: ['Expect open questions such as:'],
        bullets: [
          'What made you decide to reach out now?',
          'How is this affecting your sleep, work, or relationships?',
          'Who are the important people in your life?',
          'Have you been in therapy before, and what was it like?',
          'Are you safe, and have you had thoughts of hurting yourself?',
        ],
      },
      {
        heading: 'What you do not have to do',
        paragraphs: [
          'You can say "I would rather not get into that yet." You can cry or not cry, and you can ask the therapist questions too. You also do not have to commit to continuing by the end of the session.',
        ],
      },
      {
        heading: 'How you might feel afterward',
        paragraphs: [
          'Some people feel lighter. Others feel tired or stirred up after saying difficult things aloud. If you can, leave a little space before the next thing on your calendar.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is what I say confidential?',
        answer:
          'Therapy is private, with limits set by law and professional ethics, such as when someone is in serious danger or a child is being abused. Your therapist will explain these limits at the start.',
      },
      {
        question: 'How long is the first session with Kelly?',
        answer: 'Sessions are 50 minutes.',
      },
      {
        question: 'What if I do not know what to say?',
        answer:
          'That is a fine place to start. Asking questions and finding the thread is part of the therapist’s job.',
      },
    ],
    related: [
      '/patient-resources',
      '/approach',
      '/resources/how-to-choose-a-therapist',
      '/resources/how-often-should-you-go-to-therapy',
    ],
    sources: [
      {
        label: 'American Psychological Association: Psychotherapy',
        href: 'https://www.apa.org/topics/psychotherapy',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/therapy-cost-and-insurance',
    kind: 'article',
    name: 'Therapy cost and insurance',
    h1: 'How much does therapy cost, and will insurance cover it?',
    seoTitle: 'Therapy Cost & Insurance in Fort Thomas KY: What to Know',
    metaDescription:
      'What therapy costs at a Fort Thomas, KY practice, how in-network, out-of-network, and self-pay differ, and what to ask your insurance company.',
    summary:
      'Rates, in-network and out-of-network basics, and what to ask your insurer.',
    lead: 'At Kelly’s practice, a 50-minute session is $150 for individual, $175 for couples, $200 for family, and $225 for coparenting therapy or divorce support. Insurance may be available for individual therapy. The other services are self-pay.',
    sections: [
      {
        heading: 'Three ways people pay',
        paragraphs: ['Most therapy is paid for in one of these ways:'],
        bullets: [
          'In network: the therapist has a contract with your insurer, and you pay your copay, coinsurance, or deductible.',
          'Out of network: you pay the therapist, then send your insurer an itemized receipt called a [superbill](/resources/what-is-a-superbill). Some plans reimburse part of it.',
          'Self-pay: you pay directly and insurance is not involved.',
        ],
      },
      {
        heading: 'What to ask your insurance company',
        paragraphs: [
          'Call the member number on your card. Ask for outpatient mental health benefits, and write down the answers along with the date.',
        ],
        bullets: [
          'Is this therapist in network for my specific plan?',
          'Do I have a deductible, and how much is left?',
          'What is my copay or coinsurance per session?',
          'Do I need a referral or preauthorization?',
          'Is telehealth covered the same way?',
          'Do you reimburse out-of-network sessions, and how do I file?',
        ],
      },
      {
        heading: 'Why couples therapy is often self-pay',
        paragraphs: [
          'Health insurance generally covers treatment of a diagnosed condition in one person. Couples, family, and coparenting work usually centers on a relationship, [so many plans do not cover it](/resources/does-insurance-cover-couples-therapy).',
        ],
      },
      {
        heading: 'Your right to an estimate',
        paragraphs: [
          'Under the federal [No Surprises Act](https://www.cms.gov/nosurprises), people who are uninsured or not using insurance can ask health care providers for a good faith estimate of expected costs before care begins.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I use an HSA or FSA for therapy?',
        answer:
          'Kelly accepts HSA and FSA cards. Whether a particular service qualifies depends on your plan, so check with your administrator, especially for couples or family sessions.',
      },
      {
        question: 'Does Kelly provide superbills?',
        answer:
          'Yes, for any service, including couples and family therapy. Your plan decides whether and how much it pays, and many plans do not reimburse couples or family sessions.',
      },
    ],
    related: [
      '/fees-insurance',
      '/services',
      '/resources/first-therapy-session',
      '/contact',
    ],
    sources: [
      {
        label: 'Centers for Medicare & Medicaid Services: No Surprises Act',
        href: 'https://www.cms.gov/nosurprises',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/individual-or-couples-therapy',
    kind: 'article',
    name: 'Individual or couples therapy?',
    h1: 'Should you start with individual or couples therapy?',
    seoTitle: 'Individual or Couples Therapy: Which Should You Start With?',
    metaDescription:
      'How to decide between individual and couples therapy, when to do both, what to do if your partner will not come, and when couples work is not safe.',
    summary:
      'How to decide, when to do both, and what to do if your partner says no.',
    lead: 'Start with couples therapy if the main problem is the pattern between you and you are both willing to come. Start with individual therapy if the struggle is mostly your own, if your partner will not attend, or if you do not feel safe speaking openly together.',
    sections: [
      {
        heading: 'Couples therapy may be the place to start if',
        paragraphs: ['The relationship itself is what you want to work on:'],
        bullets: [
          'You have the same argument on repeat',
          'You feel more like roommates than partners',
          '[Trust has been broken](/specialties/rebuilding-trust) and you both want to try to repair it',
          'You are facing a big decision together',
        ],
      },
      {
        heading: 'Individual therapy may be the place to start if',
        paragraphs: ['The work is more about you right now:'],
        bullets: [
          'Anxiety, depression, grief, or trauma is affecting everything, including the relationship',
          'You are unsure whether you want to stay and need room to think',
          'You notice the same pattern across several relationships',
          'Your partner is not willing to come',
        ],
      },
      {
        heading: 'If your partner will not come',
        paragraphs: [
          'You can still begin. Changing how you respond changes the pattern, even when only one of you is in the room. Partners sometimes become more open once therapy feels less like a verdict on who is at fault.',
          'When you raise it, talk about what you want for the two of you rather than what is wrong with them: "I miss us, and I would like some help," lands differently from "you need therapy."',
        ],
      },
      {
        heading: 'When couples therapy is not the right start',
        paragraphs: [
          'If your partner hurts, threatens, or controls you, joint sessions can make things less safe. Seek [individual support](/services/individual-therapy) first. The [National Domestic Violence Hotline](https://www.thehotline.org/) is available at any hour at 1-800-799-7233.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I do individual and couples therapy at the same time?',
        answer:
          'Yes, many people do. They are often done with two different therapists so that the couples therapist can stay balanced between both partners.',
      },
      {
        question: 'Do we have to be married?',
        answer: 'No. Couples therapy is for partners at any stage.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/services/individual-therapy',
      '/specialties/premarital-counseling',
      '/approach/emotionally-focused-therapy',
    ],
    sources: [
      {
        label: 'National Domestic Violence Hotline',
        href: 'https://www.thehotline.org/',
      },
      {
        label:
          'International Centre for Excellence in Emotionally Focused Therapy: What is EFT?',
        href: 'https://iceeft.com/what-is-eft/',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/coparenting-communication-tips',
    kind: 'article',
    name: 'Coparenting communication tips',
    h1: 'How to communicate with a difficult co-parent',
    seoTitle: 'Coparenting Communication Tips When Things Are Tense',
    metaDescription:
      'Practical coparenting communication tips: how to write calmer messages, keep children out of the middle, and what to do when conflict stays high.',
    summary:
      'Calmer messages, clearer agreements, and keeping children out of the middle.',
    lead: 'Keep messages brief, factual, and about the children. Wait before you answer anything that makes you angry, and confirm plans in writing. You cannot control how your co-parent communicates, but a steadier pattern on your side gives conflict less to work with.',
    sections: [
      {
        heading: 'Write messages that are easier to answer',
        paragraphs: [
          'Before you send something, ask whether it would make sense to a stranger, and whether it contains one clear request.',
          'Instead of "You are always late and it is not fair to them," try "Pickup is at 5:30 on Friday. Please let me know by Thursday if you need a different time."',
        ],
        bullets: [
          'Stick to one topic per message',
          'Leave out history, sarcasm, and guesses about motives',
          'Offer two workable options rather than an open question',
          'Save arguments about the past for another setting',
        ],
      },
      {
        heading: 'Give yourself a pause',
        paragraphs: [
          'Unless it concerns a child’s safety, most messages do not need an answer in five minutes. Draft it, step away, and read it again later. Reply only to the part that needs a reply.',
        ],
      },
      {
        heading: 'Keep children out of the middle',
        paragraphs: [
          '[Children do better](/resources/talking-to-children-about-separation) when they are not carrying adult conflict.',
        ],
        bullets: [
          'Do not send messages through them',
          'Do not ask them to report on the other home',
          'Avoid criticizing the other parent where they can hear',
          'Let them enjoy their time in both places without guilt',
        ],
      },
      {
        heading: 'When coparenting tips are not enough',
        paragraphs: [
          'If every exchange turns into a fight, a structured setting can help. [Coparenting therapy](/services/coparenting-therapy) focuses on communication, boundaries, and shared decisions. It is not legal advice, mediation, or a custody evaluation.',
          'If working together is not possible right now, [parallel parenting](/resources/parallel-parenting-vs-coparenting) may be a better fit.',
          'If there has been abuse, your safety comes first. Speak with an attorney or advocate about what contact should look like before trying joint sessions.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do both parents have to attend coparenting therapy?',
        answer:
          'It is designed for both. If your co-parent will not come, individual therapy can still help you with boundaries and communication.',
      },
      {
        question: 'What is parallel parenting?',
        answer:
          'It is an arrangement in which each parent handles daily life in their own home with very limited, structured contact. Some families use it when conflict stays high.',
      },
    ],
    related: [
      '/services/coparenting-therapy',
      '/resources/parallel-parenting-vs-coparenting',
      '/resources/coparenting-in-northern-kentucky',
      '/contact',
    ],
    sources: [
      {
        label: 'American Psychological Association: Divorce and child custody',
        href: 'https://www.apa.org/topics/divorce-child-custody',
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
    path: '/resources/supporting-someone-who-is-grieving',
    kind: 'article',
    name: 'Supporting someone who is grieving',
    h1: 'How to support someone who is grieving',
    seoTitle: 'How to Support Someone Who Is Grieving: What Helps',
    metaDescription:
      'What to say to someone who is grieving, what to avoid, how to offer practical help, and when to encourage a friend to find grief counseling.',
    summary: 'What to say, what to skip, and how to keep showing up.',
    lead: 'Show up, say the person’s name, and offer something specific. You do not need the right words. Most grieving people remember who stayed, not what was said.',
    sections: [
      {
        heading: 'What to say to someone who is grieving',
        paragraphs: ['Simple and honest is enough:'],
        bullets: [
          '"I am so sorry. I do not know what to say, but I am here."',
          '"I have been thinking about your mom today."',
          '"Do you want to talk about it, or would company be better?"',
          '"You do not need to reply to this."',
        ],
      },
      {
        heading: 'What to skip',
        paragraphs: [
          'Lines such as "everything happens for a reason," "at least they lived a long life," or "you are so strong" are usually meant kindly. They can still leave a grieving person feeling that they have to agree or hold it together for you.',
        ],
      },
      {
        heading: 'Offer something specific',
        paragraphs: [
          '"Let me know if you need anything" hands them another task. Try an offer they can answer with yes or no:',
        ],
        bullets: [
          'I am bringing dinner on Tuesday. Is soup all right?',
          'I can take the kids on Saturday morning.',
          'Would you like company for the paperwork?',
        ],
      },
      {
        heading: 'Remember the later months',
        paragraphs: [
          'Support often fades after the first few weeks, just as the loss is settling in. Put the birthday and the anniversary in your calendar and send a short note.',
        ],
      },
      {
        heading: 'When to encourage more help',
        paragraphs: [
          'Suggest [grief counseling](/specialties/grief-counseling) if they seem stuck, isolated, or unable to manage daily life, or if they ask for help. If they talk about wanting to die, take it seriously and stay with them. Call or text 988, or call 911 if they are in immediate danger.',
        ],
      },
    ],
    faq: [
      {
        question: 'Should I bring up the person who died?',
        answer:
          'Usually, yes. You are unlikely to be reminding them of something they forgot, and many people are glad to hear the name. Follow their lead.',
      },
      {
        question: 'What if I already said the wrong thing?',
        answer:
          'Say so. "I think what I said was not helpful, and I am sorry" is enough. Coming back matters more than getting it right.',
      },
    ],
    related: [
      '/specialties/grief-counseling',
      '/resources/grief-support-northern-kentucky',
      '/specialties/depression-therapy',
      '/resources/how-to-choose-a-therapist',
    ],
    sources: [
      {
        label: 'American Psychological Association: Grief',
        href: 'https://www.apa.org/topics/grief',
      },
      {
        label: '988 Suicide and Crisis Lifeline',
        href: 'https://988lifeline.org/',
      },
    ],
    updated: UPDATED,
  },

  {
    path: '/resources/does-insurance-cover-couples-therapy',
    kind: 'article',
    name: 'Does insurance cover couples therapy?',
    h1: 'Does insurance cover couples therapy?',
    seoTitle: 'Does Insurance Cover Couples Therapy? What to Know',
    metaDescription:
      'Most health plans do not cover couples therapy for relationship problems alone. Here is why, what billing would require, and what to ask your insurer.',
    summary:
      'Why most plans do not pay for couples work, and what to ask yours.',
    lead: 'Usually not. Health insurance pays to treat a diagnosed condition in one person, and relationship distress on its own is not a mental health diagnosis. Some plans make exceptions, so it is worth asking yours.',
    sections: [
      {
        heading: 'Why plans treat couples therapy differently',
        paragraphs: [
          'Marketplace plans must cover [mental health services](https://www.healthcare.gov/coverage/mental-health-substance-abuse-coverage/), but insurers still require care to be medically necessary for the person being treated. In couples therapy, the relationship is the focus, so there may be no single patient to treat.',
        ],
      },
      {
        heading: 'What billing insurance would involve',
        paragraphs: ['For a claim to be paid, a therapist generally has to:'],
        bullets: [
          'Name one partner as the “identified patient”',
          'Give that partner a mental health diagnosis, which becomes part of their medical record',
          'Show that the joint session is medically necessary to treat that diagnosis',
        ],
      },
      {
        heading: 'What to ask your plan',
        paragraphs: ['Call the member number on your card and ask:'],
        bullets: [
          'Do you cover couples or family therapy, sometimes billed as CPT code 90847?',
          'Does one of us need a diagnosis, and which kinds qualify?',
          'Do you reimburse out-of-network sessions, and is there a separate deductible?',
          'What needs to appear on a superbill?',
        ],
      },
      {
        heading: 'Other ways to pay',
        paragraphs: [
          'Some employers offer a few free sessions through an employee assistance program (EAP). Ask your HR department whether couples can use it. You can also ask a therapist for a superbill, an itemized receipt you submit yourself.',
        ],
      },
      {
        heading: 'How it works at this practice',
        paragraphs: [
          'Kelly accepts [several insurance plans for individual therapy](/fees-insurance). [Couples](/services/couples-therapy), [family](/services/family-therapy), and [coparenting](/services/coparenting-therapy) sessions are self-pay, and she can provide a superbill. Here is [the reasoning behind that choice](/fees-insurance#couples-family-insurance).',
        ],
      },
    ],
    faq: [
      {
        question: 'Is marriage counseling covered by insurance?',
        answer:
          'Marriage counseling and couples therapy are usually treated the same way. Most plans do not cover either one for relationship concerns alone.',
      },
      {
        question: 'How much is couples therapy without insurance?',
        answer:
          'Prices vary by area and provider. At this Fort Thomas, KY practice, a 50-minute couples session is $175.',
      },
      {
        question: 'Will a superbill guarantee reimbursement?',
        answer:
          'No. Your plan decides whether to pay anything back, and most require a diagnosis for one person. Check before you count on it.',
      },
    ],
    related: [
      '/services/couples-therapy',
      '/fees-insurance',
      '/resources/therapy-cost-and-insurance',
      '/resources/individual-or-couples-therapy',
    ],
    sources: [
      {
        label: 'HealthCare.gov: Mental health and substance abuse coverage',
        href: 'https://www.healthcare.gov/coverage/mental-health-substance-abuse-coverage/',
      },
      {
        label: 'GoodRx Health: Is marriage counseling covered by insurance?',
        href: 'https://www.goodrx.com/health-topic/mental-health/is-marriage-counseling-covered-by-insurance',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/lcsw-psychologist-or-psychiatrist',
    kind: 'article',
    name: 'LCSW, psychologist, or psychiatrist?',
    h1: 'LCSW, psychologist, or psychiatrist: what is the difference?',
    seoTitle: 'LCSW vs Psychologist vs Psychiatrist: The Difference',
    metaDescription:
      'What an LCSW, psychologist, and psychiatrist each do, who can prescribe medication, who does testing, and how to decide which one to see first.',
    summary: 'Who offers therapy, who prescribes, and who to call first.',
    lead: 'An LCSW and a psychologist both provide talk therapy. A psychiatrist is a medical doctor who can prescribe medication. If you mainly want someone to talk with, start with a therapist, whichever license they hold.',
    sections: [
      {
        heading: 'Licensed clinical social worker (LCSW)',
        paragraphs: [
          'An LCSW has a master’s degree in social work and supervised clinical experience. [Kentucky’s licensing board](https://bsw.ky.gov/Pages/Licensure.aspx) asks for at least two years of supervised practice before someone can hold the license. Social work training pays attention to the person and to what surrounds them: family, work, money, and community.',
          'Ohio’s comparable independent license is called LISW. [Kelly holds both](/about).',
        ],
      },
      {
        heading: 'Psychologist (PhD or PsyD)',
        paragraphs: [
          'A psychologist has a doctorate. Many provide therapy, and many also do formal testing, for example for ADHD, learning differences, or autism. In most states they do not prescribe medication.',
        ],
      },
      {
        heading: 'Psychiatrist (MD or DO)',
        paragraphs: [
          'A psychiatrist is a physician who specializes in mental health. They diagnose conditions and prescribe and monitor medication. Some also offer therapy. Psychiatric nurse practitioners can prescribe too.',
        ],
      },
      {
        heading: 'Other therapists you may see',
        paragraphs: [
          'Licensed professional clinical counselors (LPCC) and licensed marriage and family therapists (LMFT) also provide therapy. The fit between you and the person often matters more than the letters. This guide on [how to choose a therapist](/resources/how-to-choose-a-therapist) has questions you can ask.',
        ],
      },
      {
        heading: 'Which one to see first',
        paragraphs: ['A simple way to decide:'],
        bullets: [
          'To talk through [anxiety](/specialties/anxiety-therapy), [grief](/specialties/grief-counseling), stress, or a relationship: a therapist, such as an LCSW',
          'For testing or a formal evaluation: a psychologist',
          'For medication: your primary care provider or a psychiatrist',
          'For both therapy and medication: many people see two providers who can share information with your permission',
        ],
      },
    ],
    faq: [
      {
        question: 'Can an LCSW prescribe medication?',
        answer:
          'No. LCSWs provide therapy. For medication, speak with your primary care provider, a psychiatrist, or a psychiatric nurse practitioner.',
      },
      {
        question: 'Is an LCSW a therapist?',
        answer:
          'Yes. A licensed clinical social worker can provide individual, couples, and family therapy.',
      },
      {
        question: 'Do I need a referral to see an LCSW?',
        answer:
          'Usually not, although some insurance plans require one. Call the member number on your card to check.',
      },
    ],
    related: [
      '/about',
      '/resources/how-to-choose-a-therapist',
      '/services/individual-therapy',
      '/resources/first-therapy-session',
    ],
    sources: [
      {
        label:
          'National Alliance on Mental Illness: Types of Mental Health Professionals',
        href: 'https://www.nami.org/treatments-and-approaches/types-of-mental-health-professionals/',
      },
      {
        label: 'Kentucky Board of Social Work: Licensure',
        href: 'https://bsw.ky.gov/Pages/Licensure.aspx',
      },
    ],
    updated: UPDATED,
  },
  {
    path: '/resources/talking-to-children-about-separation',
    kind: 'article',
    name: 'Talking to children about separation',
    h1: 'How to talk to your children about separation or divorce',
    seoTitle: 'How to Tell Your Children About Separation or Divorce',
    metaDescription:
      'How to tell children about a separation or divorce: what to say, what to leave out, how to answer hard questions, and when to look for support.',
    summary:
      'What to say, what to leave out, and how to answer hard questions.',
    lead: 'Tell your children about a separation or divorce together if you safely can, keep it short and true, and say clearly that it is not their fault. Then expect to have the conversation again, because children take in big news a little at a time.',
    sections: [
      {
        heading: 'Before you talk',
        paragraphs: [
          'Agree on the main points with the other parent first, even if you agree on little else. Children will ask what changes for them, so try to know the basics: where they will sleep, where they will go to school, and when they will see each of you.',
          'Pick a time without a deadline after it. Right before school or bed is hard on everyone.',
        ],
      },
      {
        heading: 'What to say about separation or divorce',
        paragraphs: ['Simple words are best. For example:'],
        bullets: [
          '"We have decided to live in two homes."',
          '"This is a grown-up decision. Nothing you did caused it, and nothing you do can change it."',
          '"We both love you, and we will both keep taking care of you."',
          '"You can ask us anything, today or later."',
        ],
      },
      {
        heading: 'What to leave out',
        paragraphs: [
          'Children do not need the reasons in detail, and they should not have to hold your anger at the other parent. If they ask why, try "We could not fix some grown-up problems between us." Both the [American Academy of Pediatrics](https://www.healthychildren.org/English/healthy-living/emotional-wellness/Building-Resilience/Pages/How-to-Talk-to-Your-Children-About-Divorce.aspx) and the [American Academy of Child and Adolescent Psychiatry](https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Children-and-Divorce-001.aspx) have more guidance for parents.',
        ],
      },
      {
        heading: 'How children may react',
        paragraphs: [
          'Some cry, some ask what is for dinner. Younger children may become clingy or go back to old habits. Older ones may get angry, go quiet, or try to look after you. Keep routines steady and leave the door open.',
        ],
      },
      {
        heading: 'When to get support',
        paragraphs: [
          'Talk with your child’s pediatrician or a therapist if changes in sleep, school, mood, or friendships do not ease. [Family therapy](/services/family-therapy) can give everyone a calmer place to talk, and [coparenting therapy](/services/coparenting-therapy) can help the two of you [communicate with less conflict](/resources/coparenting-communication-tips).',
          'If there has been abuse, do not plan a joint conversation until you have talked with an advocate or attorney about safety.',
        ],
      },
    ],
    faq: [
      {
        question: 'Should both parents tell the children together?',
        answer:
          'If it is safe and you can stay calm, yes. Hearing the same message from both of you helps. If you cannot do it together, agree on the wording and tell them separately.',
      },
      {
        question: 'When should we tell the children?',
        answer:
          'Once the decision is firm and you can answer basic questions about what will change, and before someone moves out.',
      },
      {
        question: 'What if my child blames me?',
        answer:
          'Listen without arguing the case. You might say, "I hear how angry you are, and it makes sense." Avoid correcting them by blaming the other parent.',
      },
    ],
    related: [
      '/services/coparenting-therapy',
      '/resources/coparenting-communication-tips',
      '/services/family-therapy',
      '/specialties/blended-families',
    ],
    sources: [
      {
        label:
          'HealthyChildren.org (American Academy of Pediatrics): How to Talk to Your Children About Divorce',
        href: 'https://www.healthychildren.org/English/healthy-living/emotional-wellness/Building-Resilience/Pages/How-to-Talk-to-Your-Children-About-Divorce.aspx',
      },
      {
        label:
          'American Academy of Child and Adolescent Psychiatry: Children and Divorce',
        href: 'https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Children-and-Divorce-001.aspx',
      },
    ],
    updated: UPDATED,
  },
];
