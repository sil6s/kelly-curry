import ApproachPage from '@/src/views/ApproachPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/approach',
  title: 'Therapy Approach | CBT, ACT & EFT in Fort Thomas KY',
  description:
    'Kelly’s therapy approach is calm, direct, and relationship-centered, drawing from CBT, ACT, EFT, and practical support for real-life change.',
  ogDescription:
    'Learn about Kelly’s relationship-centered approach to therapy in Kentucky and Ohio.',
});

export default function Page() {
  return <ApproachPage />;
}
