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

export function StonesArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="1240 375 600 785"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="1727"
        cy="445"
        r="57"
        fill={MIST}
        stroke={GOLD}
        strokeWidth="3"
      />
      <Bird x={1614} y={512} />
      <g {...LINE}>
        <ellipse cx="1544" cy="672" rx="64" ry="34" fill={SAND} />
        <ellipse cx="1537" cy="749" rx="94" ry="43" fill={BLUSH} />
        <ellipse cx="1550" cy="845" rx="127" ry="53" fill={SAGE} />
        <ellipse cx="1527" cy="959" rx="167" ry="60" fill={MIST} />
        <ellipse cx="1541" cy="1082" rx="217" ry="63" fill={SAND} />
        <path d="M1257 1145H1824" />
        <path d="M1770 1145C1770 1112 1776 1090 1787 1072" />
      </g>
      <Leaf x={1775} y={1102} />
      <Leaf x={1787} y={1072} flip />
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
