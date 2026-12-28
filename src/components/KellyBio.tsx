import { SectionEyebrow } from './Atoms';
import styles from '../styles/Website.module.css';

/** Kelly's own bio, in her words. Only the subheadings were added. */
const BIO: Array<{ heading: string; paragraphs: string[] }> = [
  {
    heading: 'Rooted in Northern Kentucky',
    paragraphs: [
      'My roots run deep in Northern Kentucky, Greater Cincinnati, and the Appalachian communities of Kentucky where my family comes from. I grew up in Campbell County and have called Fort Thomas home for more than two decades, raising my three children in the community that helped shape me. These connections have instilled in me a deep appreciation for family, resilience, community, and the importance of showing up for one another.',
    ],
  },
  {
    heading: 'From the classroom to the therapy room',
    paragraphs: [
      'As a first-generation college graduate and three-time graduate of Northern Kentucky University, I earned my Bachelor’s degree in Education, Master of Education, and Master of Social Work. My educational and professional journey has been guided by a lifelong curiosity about people, a commitment to advocacy, and a belief in the potential for meaningful change.',
      'I began my career as a special education teacher, where I developed a profound appreciation for the individuality of each person and the importance of meeting people where they are. That experience inspired me to pursue a career in mental health, expanding my ability to support individuals and families through life’s many complexities.',
      'Throughout my career, I have had the privilege of serving others in a variety of roles and settings, including special education, school counseling, mental health court, community-based mental health services, and outpatient therapy. These experiences have given me a broad perspective on the challenges people face and the many different paths toward healing, growth, and well-being.',
    ],
  },
  {
    heading: 'More than clinical training',
    paragraphs: [
      'I bring more than my clinical training into the therapy room. My experiences as a parent, educator, advocate, and clinical social worker have shaped how I understand people, relationships, and the complexities of everyday life. As a mother of three, I recognize both the joys and challenges of raising a family. As a former teacher, I understand the importance of patience, adaptability, and recognizing individual strengths. Together, these perspectives allow me to approach therapy with empathy, practicality, and a genuine appreciation for the realities of being human.',
    ],
  },
  {
    heading: 'Why I chose private practice',
    paragraphs: [
      'Today, as the owner of my own independent private practice, I have the opportunity to provide care in a way that reflects my personal and professional values. I chose private practice because I believe meaningful therapeutic relationships deserve time, attention, and intention. Having my own practice allows me to prioritize the individual needs of my clients, foster genuine connections, and create an environment where care feels personal rather than rushed. I believe every person deserves to be treated as an individual, not simply as another appointment on a schedule.',
    ],
  },
  {
    heading: 'How I work',
    paragraphs: [
      'My approach to therapy is collaborative, person-centered, and rooted in trust, compassion, mutual respect, and a willingness to understand each person’s unique story. Whether you are navigating a difficult life transition, experiencing emotional challenges, working through relationship concerns, or seeking a deeper understanding of yourself, my goal is to create a welcoming space where you can explore, heal, and grow without judgment.',
      'Owning a practice in the community I have called home for so much of my life is both a privilege and a deeply personal commitment. I am proud to serve the Northern Kentucky and Greater Cincinnati communities that have been such an important part of my own story, and I look forward to supporting you as you write the next chapter of yours.',
    ],
  },
];

export default function KellyBio() {
  return (
    <section
      className={`${styles['kbc-page-section-wrap']} ${styles['kbc-bio']}`}
      id="bio"
    >
      <div className={styles['kbc-page-split-section']}>
        <div className={styles['kbc-bio-aside']}>
          <SectionEyebrow>In Her Words</SectionEyebrow>
          <h2 className={styles['kbc-page-h2']}>Meet Kelly</h2>
          <p className={styles['kbc-coverage-quote']}>
            Every person deserves to be treated as an individual,{' '}
            <em>not simply as another appointment on a schedule.</em>
          </p>
        </div>
        <div className={styles['kbc-page-copy-stack']}>
          {BIO.map((part) => (
            <div key={part.heading} className={styles['kbc-bio-part']}>
              <h3>{part.heading}</h3>
              {part.paragraphs.map((text) => (
                <p key={text} className={styles['kbc-body']}>
                  {text}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
