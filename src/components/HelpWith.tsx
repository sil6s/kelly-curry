import Link from 'next/link';
import { SectionEyebrow } from './Atoms';
import TopicArch from './TopicArt';
import styles from '../styles/Website.module.css';

const CATEGORIES = [
  {
    label: 'Anxiety & Stress',
    href: '/specialties/anxiety-therapy',
    items: [
      'Worry and overthinking',
      'Panic and fear',
      'Stress management',
      'Social anxiety',
    ],
  },
  {
    label: 'Relationships',
    href: '/services/couples-therapy',
    items: [
      'Communication patterns',
      'Conflict and tension',
      'Family dynamics',
      'Boundaries',
    ],
  },
  {
    label: 'Life Transitions',
    href: '/specialties/life-transitions',
    items: [
      'Career and identity shifts',
      'Grief and loss',
      'Divorce or separation',
      'New parenthood',
    ],
  },
  {
    label: 'Burnout & Overwhelm',
    href: '/specialties/stress-and-burnout',
    items: [
      'Emotional exhaustion',
      'Difficulty feeling present',
      'Work-life balance',
      'Feeling stuck',
    ],
  },
  {
    label: 'Self-Esteem & Identity',
    href: '/specialties/self-esteem-therapy',
    items: [
      'Self-worth and confidence',
      'Purpose and direction',
      'People-pleasing patterns',
      'Finding your footing',
    ],
  },
  {
    label: 'Depression & Trauma',
    href: '/specialties/depression-therapy',
    items: [
      'Persistent low mood',
      'Trauma-informed support',
      'Emotional numbness',
      'Healing at your own pace',
    ],
  },
];

const sentence = (items: string[]) =>
  `${items
    .map((item, i) => (i ? item[0].toLowerCase() + item.slice(1) : item))
    .join(', ')}.`;

export default function HelpWith() {
  return (
    <section className={styles['kbc-helpwith']} id="help-with">
      <div className={styles['kbc-helpwith-inner']}>
        <div className={styles['kbc-helpwith-header']}>
          <SectionEyebrow>Areas of Focus</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            What therapy in Fort Thomas can <em>help with</em>.
          </h2>
          <p className={styles['kbc-helpwith-intro']}>
            Therapy can support a wide range of experiences. Below are some
            common areas Kelly works with, though this is not a full list. If
            you are wondering whether something is a fit, the best step is to
            reach out.
          </p>
        </div>
        <div className={styles['kbc-focus-grid']}>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className={styles['kbc-focus-row']}
            >
              <TopicArch path={cat.href} />
              <div>
                <h3>{cat.label}</h3>
                <p>{sentence(cat.items)}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link href="/specialties" className={styles['kbc-focus-all']}>
          See all specialties →
        </Link>
      </div>
    </section>
  );
}
