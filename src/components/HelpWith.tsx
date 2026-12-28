import Link from 'next/link';
import { SectionEyebrow } from './Atoms';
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
    href: '/specialties',
    items: [
      'Persistent low mood',
      'Trauma-informed support',
      'Emotional numbness',
      'Healing at your own pace',
    ],
  },
];

export default function HelpWith() {
  return (
    <section className={styles['kbc-helpwith']} id="help-with">
      <div className={styles['kbc-helpwith-inner']}>
        <div className={styles['kbc-helpwith-header']}>
          <SectionEyebrow>Areas of Focus</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            What therapy can <em>help with</em>.
          </h2>
          <p className={styles['kbc-helpwith-intro']}>
            Therapy can support a wide range of experiences. Below are some
            common areas Kelly works with — though this is not an exhaustive
            list. If you are wondering whether something is a fit, the best
            step is to reach out.
          </p>
        </div>
        <div className={styles['kbc-helpwith-categories']}>
          {CATEGORIES.map((cat) => (
            <div key={cat.label} className={styles['kbc-helpwith-cat']}>
              <h3 className={styles['kbc-helpwith-cat-label']}>
                <Link href={cat.href}>{cat.label}</Link>
              </h3>
              <ul className={styles['kbc-helpwith-cat-list']}>
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
