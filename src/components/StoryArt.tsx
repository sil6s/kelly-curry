/**
 * Drawings for Kelly's story on the About page, in the same line style as
 * Illustrations.tsx. All are decorative and hidden from screen readers.
 */
import {
  BLUSH,
  Bird,
  Bloom,
  GOLD,
  INK,
  LINE,
  Leaf,
  MIST,
  ROSE,
  SAGE,
  SAND,
  SOIL,
} from './Illustrations';

type ArtProps = { className?: string };

const CARDINAL = '#c07f70';

/** Plotted from latitude and longitude, so Fort Thomas lands at (411, 147). */
const KENTUCKY =
  'M26 400L131 400L131 382L167 386L252 385L345 388L423 391L471 390L485 383L513 375L533 359L545 341L578 321L603 298L591 295L578 282L568 266L562 258L554 241L555 212L547 202L535 194L531 180L519 182L502 193L485 184L465 189L446 176L429 173L423 159L413 146L406 145L395 147L388 141L382 145L378 157L384 167L370 176L355 185L336 181L335 199L321 212L310 226L299 237L295 253L285 253L270 239L255 248L251 260L237 262L228 255L210 262L204 274L187 261L169 257L161 266L142 262L138 274L130 280L130 300L107 310L101 323L101 341L88 341L67 331L53 333L49 353L45 367L43 385L32 388Z';

const HEART =
  'M0 14C-14 4 -19 -3 -19 -11C-19 -18 -14 -22 -9 -22C-5 -22 -2 -20 0 -16C2 -20 5 -22 9 -22C14 -22 19 -18 19 -11C19 -3 14 4 0 14Z';

const GOLDENROD_HEADS = [
  [-6, -62],
  [12, -66],
  [-3, -76],
  [18, -80],
  [4, -88],
  [24, -94],
  [12, -102],
  [26, -108],
];

/** The state flower. */
function Goldenrod({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 0C-3 -34 0 -66 14 -96" {...LINE} />
      <Leaf x={-1} y={-16} scale={0.7} />
      <Leaf x={-1} y={-32} flip scale={0.6} />
      {GOLDENROD_HEADS.map(([cx, cy]) => (
        <circle
          key={`${cx} ${cy}`}
          cx={cx}
          cy={cy}
          r="7"
          fill={GOLD}
          {...LINE}
          strokeWidth={2}
        />
      ))}
    </g>
  );
}

/** The state bird, facing right, with its feet at (x, y). */
function Cardinal({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 62} ${y - 148})`}>
      <path d="M58 126V148M72 122V148" {...LINE} strokeWidth={2.5} />
      <path
        d="M70 4C75 20 90 26 97 40C102 50 101 60 97 68C105 92 93 118 66 128C52 133 42 134 34 140L-4 182L-18 170L18 122C22 92 30 70 46 54C52 42 58 22 70 4Z"
        fill={CARDINAL}
        {...LINE}
      />
      <path
        d="M95 72C101 92 91 115 66 125C78 108 84 90 80 73Z"
        fill="#d9a598"
      />
      <path
        d="M50 78C67 76 80 92 75 110C58 114 40 120 22 134C24 112 34 88 50 78Z"
        fill={ROSE}
        {...LINE}
      />
      <path d="M36 116C46 108 56 104 66 102" {...LINE} strokeWidth={2} />
      <path d="M88 42C95 40 101 46 98 62C93 68 85 64 85 55Z" fill={INK} />
      <path d="M97 45L117 53L97 61Z" fill={GOLD} {...LINE} strokeWidth={2.5} />
      <circle cx="80" cy="45" r="3.6" fill={INK} />
    </g>
  );
}

/** Kentucky with its eastern mountains and a heart on Fort Thomas. */
export function KentuckyArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="-46 20 724 446"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="286"
        cy="86"
        r="44"
        fill={MIST}
        stroke={GOLD}
        strokeWidth="3"
      />
      <Bird x={196} y={52} />
      <Bird x={566} y={150} />
      <clipPath id="kbc-kentucky">
        <path d={KENTUCKY} />
      </clipPath>
      <path d={KENTUCKY} transform="translate(0 11)" fill="#a9b5a1" {...LINE} />
      <path d={KENTUCKY} fill={SAGE} />
      <g clipPath="url(#kbc-kentucky)">
        <path
          d="M0 372C120 336 240 372 360 350C470 330 540 350 640 320V420H0Z"
          fill="#c2cbba"
        />
        <path
          d="M462 328L492 280L522 328ZM500 334L538 262L580 334Z"
          fill={SAND}
          {...LINE}
          strokeWidth={2.5}
        />
        <path
          d="M444 354L472 314L502 354Z"
          fill={BLUSH}
          {...LINE}
          strokeWidth={2.5}
        />
        <path
          d="M96 366h26M176 352h30M250 372h24M300 300h26M384 300h28M356 336h22M228 312h20M420 240h22"
          {...LINE}
          strokeWidth={2}
          opacity="0.4"
        />
      </g>
      <path d={KENTUCKY} {...LINE} />
      <g data-pin>
        <path d="M411 147V112" {...LINE} />
        <circle cx="411" cy="148" r="5" fill={INK} />
        <path
          d={HEART}
          transform="translate(411 96) scale(1.35)"
          fill={ROSE}
          {...LINE}
          strokeWidth={2.2}
        />
      </g>
      <text
        x="448"
        y="104"
        fill={INK}
        fontSize="27"
        fontStyle="italic"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Fort Thomas
      </text>
      <path d="M14 238C66 226 124 232 192 226" {...LINE} strokeWidth={4} />
      <Leaf x={38} y={233} scale={0.7} />
      <Leaf x={178} y={227} flip scale={0.7} />
      <Cardinal x={106} y={231} />
      <g data-sway>
        <Goldenrod x={-14} y={458} />
      </g>
      <g data-sway="late">
        <Goldenrod x={650} y={458} flip />
      </g>
    </svg>
  );
}

const RIDGES = [
  {
    line: 'M0 300C60 262 104 236 150 250C204 266 232 214 286 208C344 202 380 258 430 262C466 264 494 244 520 232',
    fill: '#e9e6e2',
  },
  {
    line: 'M0 366C58 338 96 304 158 318C214 330 262 296 318 302C384 308 420 342 520 312',
    fill: '#d5dcd0',
  },
  {
    line: 'M0 430C76 396 150 384 224 404C300 424 372 386 520 402',
    fill: '#bcc7b4',
  },
];

/** Layered Appalachian ridges and a tree whose roots run deep. */
export function RootsArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 520 620"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <clipPath id="kbc-roots-arch">
        <path d="M0 620V260a260 260 0 0 1 520 0V620Z" />
      </clipPath>
      <g clipPath="url(#kbc-roots-arch)">
        <path d="M0 0H520V620H0Z" fill="#f6ece7" />
        <circle
          cx="170"
          cy="150"
          r="42"
          fill="#fbf6ec"
          stroke={GOLD}
          strokeWidth="3"
        />
        <Bird x={92} y={226} />
        {RIDGES.map((ridge) => (
          <g key={ridge.fill}>
            <path d={`${ridge.line}V620H0Z`} fill={ridge.fill} />
            <path d={ridge.line} {...LINE} strokeWidth={2.5} />
          </g>
        ))}
        <path d="M0 474C130 460 390 460 520 474V620H0Z" fill={SOIL} />
        <path d="M0 474C130 460 390 460 520 474" {...LINE} />
        <path
          d="M316 468C312 496 286 504 262 520C246 532 236 548 212 556M316 468C316 506 306 536 312 596M316 468C324 498 350 506 374 522C392 534 404 552 430 558M274 512C262 508 246 508 230 514M310 540C296 552 288 566 284 586M362 514C376 508 392 510 404 516M338 502C346 528 348 552 362 576"
          {...LINE}
          stroke="#8f7458"
          strokeWidth={4}
        />
        <g data-sway>
          <path
            d="M304 470C310 410 308 360 312 300H322C322 360 324 410 332 470Z"
            fill="#a98b6c"
            {...LINE}
          />
          <path
            d="M314 372C296 350 284 340 266 332M320 356C338 336 350 328 368 322"
            {...LINE}
          />
          <path
            d="M316 128C352 120 384 144 386 176C420 184 432 222 414 248C420 284 384 308 354 298C334 314 300 314 282 298C250 308 216 286 222 250C202 224 214 186 248 176C250 146 282 120 316 128Z"
            fill={SAGE}
            {...LINE}
          />
          <path
            d="M266 214q10 -12 22 -4M330 178q12 -12 24 -2M346 250q12 -12 24 -2M284 262q10 -10 20 -2M306 220q10 -10 20 -2"
            {...LINE}
            strokeWidth={2.5}
            opacity="0.5"
          />
        </g>
      </g>
    </svg>
  );
}

const KIDS = [
  { name: 'Seth', x: 60, fill: BLUSH },
  { name: 'Sam', x: 170, fill: MIST },
  { name: 'Silas', x: 280, fill: SAND },
];

/** A flower for each of Kelly's children. */
export function KidsArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 340 190"
      className={className}
      fill="none"
      role="img"
      aria-label="Three flowers, for Seth, Sam, and Silas"
    >
      {KIDS.map((kid, index) => (
        <g key={kid.name}>
          <g data-sway={index % 2 ? 'late' : ''}>
            <path d={`M${kid.x} 144V58`} {...LINE} />
            <Leaf x={kid.x} y={122} scale={0.8} />
            <Leaf x={kid.x} y={104} flip scale={0.8} />
            <Bloom x={kid.x} y={46} fill={kid.fill} />
          </g>
          <text
            x={kid.x}
            y="180"
            textAnchor="middle"
            fill={INK}
            fontSize="23"
            fontStyle="italic"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {kid.name}
          </text>
        </g>
      ))}
      <path d="M8 146C100 138 240 138 332 146" {...LINE} />
    </svg>
  );
}

function Book({
  x,
  y,
  width,
  fill,
  label,
}: {
  x: number;
  y: number;
  width: number;
  fill: string;
  label: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height="66" rx="9" fill={fill} {...LINE} />
      <path
        d={`M22 1V65M34 1V65M${width - 34} 1V65M${width - 22} 1V65`}
        {...LINE}
        strokeWidth={2}
        opacity="0.55"
      />
      <text
        x={width / 2}
        y="42"
        textAnchor="middle"
        fill={INK}
        fontSize="25"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {label}
      </text>
    </g>
  );
}

/** Three books for three degrees, with a flower growing out of them. */
export function BooksArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 520 620"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <clipPath id="kbc-books-arch">
        <path d="M0 620V260a260 260 0 0 1 520 0V620Z" />
      </clipPath>
      <g clipPath="url(#kbc-books-arch)">
        <path d="M0 0H520V620H0Z" fill="#f6ece7" />
        <circle
          cx="396"
          cy="170"
          r="40"
          fill="#fbf6ec"
          stroke={GOLD}
          strokeWidth="3"
        />
        <path d="M0 538H520V620H0Z" fill={SOIL} />
        <path d="M0 538H520" {...LINE} />
        <path
          d="M40 566h44M188 588h56M330 564h38M436 592h40"
          {...LINE}
          strokeWidth={2.5}
          opacity="0.4"
        />
        <g data-sway>
          <path d="M246 338C240 284 256 228 244 170" {...LINE} />
          <Leaf x={245} y={306} scale={1.2} />
          <Leaf x={247} y={274} flip scale={1.2} />
          <Leaf x={249} y={228} fill={BLUSH} />
          <Bloom x={244} y={152} scale={1.4} />
        </g>
        <Book x={100} y={340} width={284} fill={SAGE} label="Social work" />
        <Book x={74} y={406} width={330} fill={BLUSH} label="Education" />
        <Book x={48} y={472} width={378} fill={SAND} label="Teaching" />
        <g transform="translate(470 508)">
          <path
            d="M0 -4C-7 -14 -26 -12 -26 7C-26 24 -13 34 0 29C13 34 26 24 26 7C26 -12 7 -14 0 -4Z"
            fill={CARDINAL}
            {...LINE}
          />
          <path d="M0 -4C0 -11 2 -17 5 -21" {...LINE} />
          <Leaf x={3} y={-10} scale={0.5} />
        </g>
      </g>
    </svg>
  );
}

const STORY_ICONS = {
  kentucky: (
    <g transform="translate(1.5 8) scale(0.0965)">
      <path d={KENTUCKY} fill={SAGE} strokeWidth={21} />
      <path
        d={HEART}
        transform="translate(411 105) scale(5)"
        fill={ROSE}
        strokeWidth={3.4}
      />
    </g>
  ),
  cap: (
    <>
      <path d="M17 31V43C22 49 42 49 47 43V31" fill={BLUSH} />
      <path d="M32 15L58 27L32 39L6 27Z" fill={SAGE} />
      <path d="M32 27L53 31V44" />
      <circle cx="53" cy="47" r="3" fill={GOLD} />
    </>
  ),
  apple: (
    <>
      <path
        d="M32 22C27 15 11 16 11 33C11 47 22 57 32 52C42 57 53 47 53 33C53 16 37 15 32 22Z"
        fill="#d9a598"
      />
      <path d="M32 22C32 16 33 12 36 8" />
      <path d="M36 14C38 7 45 5 51 7C49 14 42 17 36 14Z" fill={SAGE} />
    </>
  ),
  family: (
    <>
      <path d="M32 54V26M13 54V42M51 54V42M42 54V34" />
      <circle cx="30" cy="17" r="10" fill={BLUSH} />
      <circle cx="30" cy="17" r="3.4" fill={GOLD} />
      <circle cx="13" cy="37" r="6" fill={MIST} />
      <circle cx="53" cy="40" r="6" fill={MIST} />
      <circle cx="43" cy="31" r="5.5" fill={GOLD} />
      <path d="M32 46C26 46 22 42 22 36C28 36 32 40 32 46Z" fill={SAGE} />
      <path d="M5 54H59" />
    </>
  ),
  counsel: (
    <>
      <path d="M28 24H57V46H51V54L42 46H28Z" fill={SAGE} />
      <path d="M7 11H42V34H23L14 42V34H7Z" fill={BLUSH} />
      <path d="M15 19H34M15 26H28" />
    </>
  ),
  scales: (
    <>
      <path d="M32 9V53M20 54H44M12 18H52" />
      <circle cx="32" cy="11" r="4" fill={GOLD} />
      <path d="M3 37L12 18L21 37C19 44 5 44 3 37Z" fill={BLUSH} />
      <path d="M43 37L52 18L61 37C59 44 45 44 43 37Z" fill={SAGE} />
    </>
  ),
  community: (
    <>
      <path d="M6 33L17 23L28 33V54H6Z" fill={BLUSH} />
      <path d="M36 33L47 23L58 33V54H36Z" fill={SAGE} />
      <path d="M20 28L32 14L44 28V54H20Z" fill={SAND} />
      <path d="M28 54V42H36V54" fill={GOLD} />
      <path d="M3 54H61" />
    </>
  ),
  door: (
    <>
      <path d="M17 54V24C17 6 47 6 47 24V54Z" fill={BLUSH} />
      <path d="M24 54V27C24 16 40 16 40 27V54Z" fill={SAND} />
      <circle cx="36" cy="37" r="1.4" fill={INK} />
      <path d="M7 54H58M54 54V44" />
      <circle cx="54" cy="40" r="5" fill={SAGE} />
    </>
  ),
};

export type StoryIconName = keyof typeof STORY_ICONS;

export function StoryIcon({
  name,
  className,
}: ArtProps & { name: StoryIconName }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      {...LINE}
      fill="none"
      strokeWidth={2}
      aria-hidden="true"
    >
      {STORY_ICONS[name]}
    </svg>
  );
}
