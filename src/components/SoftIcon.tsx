import styles from '../styles/Website.module.css';

const ICONS = {
  leaf: 'M12 21V11M12 15C8 15 5 12 5 7C9 7 12 10 12 15ZM12 12C12 8 15 4 19 4C19 9 16 12 12 12Z',
  heart:
    'M12 20C6 16 3 12.5 3 9C3 6.2 5 4.5 7.3 4.5C9.3 4.5 11 5.6 12 7.5C13 5.6 14.7 4.5 16.7 4.5C19 4.5 21 6.2 21 9C21 12.5 18 16 12 20Z',
  home: 'M4 11L12 4L20 11M6 9.5V20H18V9.5M10 20V14H14V20',
  pin: 'M12 21C12 21 5 14.5 5 9.5A7 7 0 0 1 19 9.5C19 14.5 12 21 12 21ZM12 12A2.5 2.5 0 1 0 12 7A2.5 2.5 0 0 0 12 12Z',
  chat: 'M5 5H19A2 2 0 0 1 21 7V14A2 2 0 0 1 19 16H11L6 20V16H5A2 2 0 0 1 3 14V7A2 2 0 0 1 5 5ZM8 9H16M8 12H13',
  clock: 'M12 21A9 9 0 1 0 12 3A9 9 0 0 0 12 21ZM12 7.5V12L15 14',
  compass:
    'M12 21A9 9 0 1 0 12 3A9 9 0 0 0 12 21ZM15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5Z',
  people:
    'M8.5 11A3.2 3.2 0 1 0 8.5 4.6A3.2 3.2 0 0 0 8.5 11ZM2.5 19.5C2.5 15.8 5 14 8.5 14S14.5 15.8 14.5 19.5M16 11A2.6 2.6 0 1 0 15.2 5.9M17 14.2C19.8 14.5 21.5 16.2 21.5 19',
  sun: 'M12 16.5A4.5 4.5 0 1 0 12 7.5A4.5 4.5 0 0 0 12 16.5ZM12 2.5V4.5M12 19.5V21.5M2.5 12H4.5M19.5 12H21.5M5.3 5.3L6.7 6.7M17.3 17.3L18.7 18.7M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7',
  key: 'M8 15.5A4.5 4.5 0 1 0 8 6.5A4.5 4.5 0 0 0 8 15.5ZM12.5 11H21V14.5M17.5 11V13.5',
  page: 'M6 3H14L18 7V21H6ZM14 3V7H18M9 12H15M9 16H15',
  card: 'M3 6H21V18H3ZM3 10H21M7 14.5H11',
  mail: 'M4 6H20V18H4ZM4 7L12 13L20 7',
};

export type SoftIconName = keyof typeof ICONS;

export default function SoftIcon({ name }: { name: SoftIconName }) {
  return (
    <span className={styles['kbc-soft-icon']} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={ICONS[name]} />
      </svg>
    </span>
  );
}
