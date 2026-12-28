/**
 * Brand illustrations, redrawn as inline SVG from the brand designer's cards so
 * they stay sharp at any size. All are decorative and hidden from screen readers.
 */
export const INK = '#2e2b26';
export const GOLD = '#c4a882';
export const SAGE = '#d2d8cc';
export const BLUSH = '#e7d6cf';
export const MIST = '#f4eeee';
export const SAND = '#eee8de';
export const SOIL = '#e2d9c8';
export const ROSE = '#8f6258';

export const LINE = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

type ArtProps = { className?: string };

/** A leaf whose base sits at (x, y). Points up and left, or right if flipped. */
export function Leaf({
  x,
  y,
  flip = false,
  scale = 1,
  fill = SAGE,
}: {
  x: number;
  y: number;
  flip?: boolean;
  scale?: number;
  fill?: string;
}) {
  return (
    <path
      d="M0 0C-1 -20 -13 -35 -31 -41C-32 -22 -20 -6 0 0Z"
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      fill={fill}
      {...LINE}
      strokeWidth={3 / scale}
    />
  );
}

export function Bird({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y}q13 -13 26 0q13 -13 26 0`}
      fill="none"
      {...LINE}
      strokeWidth={2.5}
    />
  );
}

export function Bloom({
  x,
  y,
  scale = 1,
  fill = BLUSH,
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
}) {
  const line = { ...LINE, strokeWidth: 3 / scale };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle
          key={angle}
          cy="-17"
          r="13"
          transform={`rotate(${angle})`}
          fill={fill}
          {...line}
        />
      ))}
      <circle r="10" fill={GOLD} {...line} />
    </g>
  );
}

type StoneShape = {
  x: number;
  y: number;
  /** Half width and half height. */
  w: number;
  h: number;
  /** Shifts the crown sideways, so no two stones look stamped. */
  lean: number;
  tilt: number;
  fill: string;
  shade: string;
  marks: string;
};

/** Bottom to top, the order they are set down. */
const STONES: StoneShape[] = [
  {
    x: 322,
    y: 628,
    w: 204,
    h: 62,
    lean: -0.12,
    tilt: 0,
    fill: SAND,
    shade: '#d9cebb',
    marks: 'M-128 4C-84 -10 -40 -8 -6 2M34 -22C70 -28 108 -20 136 -6M58 18h22',
  },
  {
    x: 308,
    y: 519,
    w: 160,
    h: 56,
    lean: 0.16,
    tilt: -1.5,
    fill: MIST,
    shade: '#ddd0d0',
    marks: 'M-104 -6C-70 -20 -30 -20 2 -12M20 14C52 8 84 8 108 -2',
  },
  {
    x: 330,
    y: 422,
    w: 124,
    h: 48,
    lean: -0.18,
    tilt: 2,
    fill: SAGE,
    shade: '#b5bfad',
    marks: 'M-78 2C-52 -10 -24 -12 0 -6M26 -18C46 -20 66 -14 80 -4M8 14h18',
  },
  {
    x: 314,
    y: 339,
    w: 92,
    h: 40,
    lean: 0.14,
    tilt: -2.5,
    fill: BLUSH,
    shade: '#d1b8ae',
    marks: 'M-56 -2C-36 -14 -12 -14 8 -8M22 10C36 8 50 4 60 -2',
  },
  {
    x: 325,
    y: 273,
    w: 60,
    h: 30,
    lean: -0.1,
    tilt: 3,
    fill: SAND,
    shade: '#d9cebb',
    marks: 'M-32 -2C-18 -10 0 -10 12 -5M22 6h9',
  },
];

function stonePath({ w, h, lean }: StoneShape) {
  const crown = lean * w;
  return [
    `M${-w} ${h * 0.1}`,
    `C${-w} ${-h * 0.62} ${crown - w * 0.52} ${-h} ${crown} ${-h}`,
    `C${crown + w * 0.56} ${-h} ${w} ${-h * 0.56} ${w} ${h * 0.08}`,
    `C${w} ${h * 0.72} ${w * 0.62} ${h} ${w * 0.05} ${h}`,
    `C${-w * 0.6} ${h} ${-w} ${h * 0.76} ${-w} ${h * 0.1}Z`,
  ].join('');
}

function Stone({ stone, index }: { stone: StoneShape; index: number }) {
  const shape = stonePath(stone);
  const clip = `kbc-stone-${index}`;
  const above = STONES[index + 1];
  return (
    <g transform={`translate(${stone.x} ${stone.y}) rotate(${stone.tilt})`}>
      <clipPath id={clip}>
        <path d={shape} />
      </clipPath>
      <path d={shape} fill={stone.shade} />
      <g clipPath={`url(#${clip})`}>
        {/* Light falls from the upper right, where the sun is. */}
        <path
          d={shape}
          transform={`translate(${stone.w * 0.07} ${-stone.h * 0.32})`}
          fill={stone.fill}
        />
        {above ? (
          <ellipse
            cx={above.x - stone.x - 8}
            cy={-stone.h}
            rx={above.w * 0.74}
            ry="15"
            fill={INK}
            opacity="0.13"
          />
        ) : null}
        <path
          d={stone.marks}
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.28"
        />
        {[-0.62, -0.3, 0.12, 0.44, 0.7].map((at, dot) => (
          <circle
            key={at}
            cx={at * stone.w}
            cy={(dot % 2 ? 0.42 : 0.16) * stone.h}
            r={dot % 3 ? 1.8 : 2.6}
            fill={INK}
            opacity="0.24"
          />
        ))}
      </g>
      <path d={shape} {...LINE} />
    </g>
  );
}

function Grass({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <path
      d="M0 0C-2 -14 -8 -24 -16 -30M3 0C3 -18 4 -30 9 -42M7 0C9 -12 16 -20 25 -24"
      transform={`translate(${x} ${y}) scale(${scale})`}
      {...LINE}
      strokeWidth={2.5 / scale}
    />
  );
}

/** Balanced stones on a grassy bank, framed in the arch used for photos. */
export function StonesArt({ className }: ArtProps) {
  const bank = 'M0 684C90 668 180 672 290 678C420 685 520 664 640 674';
  return (
    <svg
      viewBox="0 0 640 830"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <clipPath id="kbc-stones-arch">
        <path d="M0 830V320a320 320 0 0 1 640 0V830Z" />
      </clipPath>
      <g clipPath="url(#kbc-stones-arch)">
        <path d="M0 0H640V830H0Z" fill="#f6ece7" />
        <circle
          cx="476"
          cy="196"
          r="50"
          fill="#fbf6ec"
          stroke={GOLD}
          strokeWidth="3"
        />
        <Bird x={128} y={262} />
        <Bird x={196} y={228} />

        <path
          d="M0 560C90 496 170 484 262 528C360 574 470 470 640 512V830H0Z"
          fill="#e6e9e0"
        />
        <path
          d="M0 616C120 572 220 590 330 612C450 636 540 582 640 588V830H0Z"
          fill={SAGE}
        />
        <path
          d="M0 616C120 572 220 590 330 612C450 636 540 582 640 588"
          {...LINE}
          strokeWidth="2.5"
        />

        <path d={`${bank}V830H0Z`} fill={SOIL} />
        <path d={bank} {...LINE} />
        <g {...LINE} strokeWidth="2.5" opacity="0.5">
          <path d="M58 742h34M150 784h52M262 752h26M392 790h44M486 746h38M566 786h26" />
        </g>
        <g {...LINE} strokeWidth="2.5">
          <ellipse cx="112" cy="768" rx="17" ry="10" fill={SAND} />
          <ellipse cx="338" cy="778" rx="21" ry="12" fill={BLUSH} />
          <ellipse cx="534" cy="768" rx="15" ry="9" fill={MIST} />
        </g>
        <ellipse cx="306" cy="690" rx="222" ry="15" fill={INK} opacity="0.15" />

        {STONES.map((stone, index) => (
          <g key={stone.y} data-stone={index}>
            <Stone stone={stone} index={index} />
          </g>
        ))}

        <g data-sway>
          <path d="M562 688C560 646 566 606 580 570" {...LINE} />
          <Leaf x={562} y={650} scale={1.05} />
          <Leaf x={565} y={632} flip scale={1.05} />
          <Leaf x={571} y={600} scale={0.9} />
          <Bloom x={583} y={556} scale={0.92} />
        </g>
        <g data-sway="late">
          <path d="M74 688C78 658 74 632 64 606" {...LINE} />
          <Leaf x={76} y={660} flip />
          <Leaf x={74} y={640} />
          <Leaf x={64} y={607} flip scale={0.8} fill={BLUSH} />
        </g>
        <Grass x={116} y={694} />
        <Grass x={168} y={698} scale={0.8} />
        <Grass x={468} y={700} />
        <Grass x={516} y={694} scale={0.85} />
        <g {...LINE} strokeWidth="2.5">
          <path d="M408 702c0 -14 10 -21 24 -21s25 8 25 21Z" fill={BLUSH} />
          <path d="M196 706c0 -11 8 -16 19 -16s20 6 20 16Z" fill={MIST} />
        </g>
      </g>
    </svg>
  );
}

export function PathArt({ className }: ArtProps) {
  const farHill =
    'M160 1030C480 850 790 830 1210 956C1450 1032 1600 998 1840 930';
  const nearHill =
    'M160 1130C500 1062 800 1066 1080 1107C1260 1134 1350 1165 1500 1164C1620 1163 1720 1142 1840 1130';
  const trail =
    'M1212 976C1140 1006 1030 1030 1036 1066C1042 1092 1098 1092 1086 1122C1070 1156 900 1160 840 1215';
  const tree = (x: number, y: number, size: number, fill: string) => (
    <g {...LINE}>
      <path d={`M${x} ${y}V${y + 95}`} />
      <ellipse cx={x} cy={y} rx={size} ry={size * 1.4} fill={fill} />
    </g>
  );

  return (
    <svg
      viewBox="160 710 1680 490"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle
        data-sun
        cx="1427"
        cy="800"
        r="70"
        fill={MIST}
        stroke={GOLD}
        strokeWidth="3"
      />
      <Bird x={660} y={734} />
      <Bird x={1010} y={790} />
      {tree(460, 833, 24, SAGE)}
      {tree(547, 826, 19, BLUSH)}
      {tree(1627, 923, 24, SAGE)}
      <path d={`${farHill}V1200H160Z`} fill={SAND} />
      <path d={farHill} {...LINE} />
      <path d={`${nearHill}V1200H160Z`} fill={SAGE} />
      <path d={nearHill} {...LINE} />
      <path d={trail} stroke={BLUSH} strokeWidth="34" strokeLinecap="round" />
      <path
        d={trail}
        stroke={ROSE}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="4 20"
      />
    </svg>
  );
}

/** Stage 0 to 3: rest, root, reach, bloom. */
export function GrowthArt({
  stage,
  className,
}: ArtProps & { stage: 0 | 1 | 2 | 3 }) {
  return (
    <svg
      viewBox="0 0 320 212"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect y="145" width="320" height="67" fill={SOIL} />
      <path d="M1 145H319" {...LINE} />
      {stage === 0 && (
        <>
          <circle
            cx="213"
            cy="35"
            r="24"
            fill={MIST}
            stroke={GOLD}
            strokeWidth="3"
          />
          <ellipse cx="160" cy="175" rx="16" ry="11" fill="#8f7458" {...LINE} />
        </>
      )}
      {stage === 1 && (
        <>
          <path d="M160 111V168M160 168L137 202M160 168L183 202" {...LINE} />
          <Leaf x={160} y={125} scale={0.8} />
        </>
      )}
      {stage === 2 && (
        <>
          <path d="M160 52V145" {...LINE} />
          <Leaf x={160} y={115} />
          <Leaf x={160} y={85} flip />
        </>
      )}
      {stage === 3 && (
        <>
          <path d="M160 40V145" {...LINE} />
          <Leaf x={160} y={118} />
          <Leaf x={160} y={95} flip />
          <Bloom x={160} y={34} />
        </>
      )}
    </svg>
  );
}

export function SprigArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 120 340"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path d="M54 336C52 220 54 110 74 6" {...LINE} />
      <Leaf x={53} y={262} scale={1.5} />
      <Leaf x={55} y={192} flip scale={1.5} />
      <Leaf x={59} y={130} scale={1.4} fill={BLUSH} />
      <Leaf x={67} y={62} flip scale={1.2} />
    </svg>
  );
}

export type GardenScene = 'individual' | 'couple' | 'family' | 'coparents';

/** One flower, a pair, a cluster, or two sheltering a small one. */
export function GardenArt({
  scene,
  className,
}: ArtProps & { scene: GardenScene }) {
  return (
    <svg
      viewBox="0 0 240 260"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {scene === 'individual' && (
        <>
          <path d="M120 222C118 180 122 150 120 112" {...LINE} />
          <Leaf x={119} y={196} scale={1.1} />
          <Leaf x={121} y={168} flip scale={1.1} />
          <Bloom x={120} y={104} scale={1.15} />
        </>
      )}
      {scene === 'couple' && (
        <>
          <path d="M84 224C82 186 86 154 100 120" {...LINE} />
          <path d="M156 224C158 190 154 166 142 140" {...LINE} />
          <Leaf x={83} y={196} />
          <Leaf x={157} y={200} flip />
          <Bloom x={98} y={110} />
          <Bloom x={145} y={136} scale={0.9} fill={MIST} />
        </>
      )}
      {scene === 'family' && (
        <>
          <path d="M66 226C64 196 66 168 72 144" {...LINE} />
          <path d="M120 222C118 176 121 140 120 104" {...LINE} />
          <path d="M170 226C172 206 170 192 166 178" {...LINE} />
          <Leaf x={65} y={202} scale={0.8} />
          <Leaf x={119} y={184} flip scale={0.9} />
          <Leaf x={171} y={208} flip scale={0.7} />
          <Bloom x={72} y={134} scale={0.85} fill={MIST} />
          <Bloom x={120} y={96} />
          <Bloom x={164} y={170} scale={0.7} fill="#fff" />
        </>
      )}
      {scene === 'coparents' && (
        <>
          <path d="M62 226C60 186 66 150 84 122" {...LINE} />
          <path d="M178 226C180 186 174 150 156 122" {...LINE} />
          <path d="M120 222V186" {...LINE} />
          <Leaf x={61} y={196} scale={0.9} />
          <Leaf x={179} y={196} flip scale={0.9} />
          <Leaf x={120} y={206} flip scale={0.55} />
          <Bloom x={82} y={114} scale={0.9} />
          <Bloom x={158} y={114} scale={0.9} fill={MIST} />
          <Bloom x={120} y={178} scale={0.6} fill="#fff" />
        </>
      )}
      <path d="M-10 230C60 212 180 212 250 230V262H-10Z" fill={SOIL} />
      <path d="M-10 230C60 212 180 212 250 230" {...LINE} />
    </svg>
  );
}
