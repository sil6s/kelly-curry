import { Bloom, GOLD, INK, LINE, MIST, ROSE, SAND } from './Illustrations';

const ROAD =
  'M905 1290C960 1180 1010 1090 1062 1026C1130 960 1240 930 1330 850C1380 806 1420 770 1460 720';
const DRIVE =
  'M1050 1040C1000 970 930 925 850 868C740 790 610 724 480 678C380 640 270 630 205 580C160 545 168 470 180 420C190 380 205 365 222 335C240 290 262 252 300 220';
const LOWER_DRIVE = 'M205 384C250 366 290 344 332 316';
const ROUTE =
  'M930 1250C980 1150 1015 1085 1046 1036C1000 970 930 925 850 868C740 790 610 724 480 678C380 640 270 630 205 580C160 545 168 470 180 420C184 402 192 390 205 384C250 366 290 344 326 320';

/** x, y, size, whether it is an evergreen. */
const TREES: Array<[number, number, number, boolean?]> = [
  [60, 120, 46],
  [150, 70, 40, true],
  [70, 260, 42, true],
  [80, 420, 48],
  [60, 590, 44, true],
  [130, 720, 50],
  [270, 760, 44, true],
  [400, 800, 50],
  [540, 860, 46],
  [250, 900, 48],
  [90, 890, 42],
  [660, 930, 50, true],
  [790, 1010, 46],
  [430, 960, 44, true],
  [590, 1050, 50],
  [760, 1150, 44, true],
  [300, 1080, 48],
  [120, 1060, 44, true],
  [450, 1160, 46],
  [640, 62, 40],
  [760, 70, 42, true],
  [900, 60, 44],
  [900, 236, 40],
  [1010, 90, 44],
  [1150, 170, 48, true],
  [900, 320, 46, true],
  [800, 430, 44],
  [1040, 280, 48],
  [1290, 110, 46],
  [960, 480, 50],
  [1180, 380, 46],
  [1320, 290, 44, true],
  [850, 590, 46, true],
  [1100, 540, 46, true],
  [1280, 500, 50],
  [1300, 640, 44],
  [1230, 1170, 44, true],
  [1385, 930, 38],
  [1120, 1190, 46],
  [1350, 1180, 44, true],
];

function Tree({
  x,
  y,
  size,
  pine,
}: {
  x: number;
  y: number;
  size: number;
  pine?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`} {...LINE}>
      <path d={`M0 ${size * 0.4}V${size * 1.15}`} />
      {pine ? (
        <path
          d={`M0 ${-size}L${size * 0.68} ${size * 0.6}H${-size * 0.68}Z`}
          fill="#a9b8a1"
        />
      ) : (
        <ellipse rx={size * 0.68} ry={size * 0.84} fill="#c3cdbb" />
      )}
    </g>
  );
}

function Step({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="36" fill={ROSE} stroke="#fff" strokeWidth="6" />
      <text
        y="14"
        textAnchor="middle"
        fill="#fff"
        fontSize="40"
        style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
      >
        {n}
      </text>
    </g>
  );
}

function Label({
  x,
  y,
  width,
  children,
}: {
  x: number;
  y: number;
  width: number;
  children: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={width}
        height="72"
        rx="36"
        fill="#fff"
        stroke={INK}
        strokeWidth="3"
      />
      <text
        x={width / 2}
        y="48"
        textAnchor="middle"
        fill={INK}
        fontSize="36"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {children}
      </text>
    </g>
  );
}

/**
 * The way up to the house, drawn over an aerial view so the bends are right.
 * Numbers match the written steps. For orientation only, not to scale.
 */
export default function DrivewayMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1420 1262"
      className={className}
      fill="none"
      role="img"
      aria-label="Drawn map: turn left off Tower Hill Road into the first driveway, follow it past the first house and around the bend, and park in the lower driveway at Kelly’s house at the top."
    >
      <path d="M0 0H1420V1262H0Z" fill="#dfe5d9" />
      <path
        d="M256 566C330 470 430 440 520 390C590 350 640 300 676 296C706 360 690 440 690 520C706 590 742 640 716 700C600 706 400 610 256 566Z"
        fill="#eef0e2"
        {...LINE}
        strokeWidth={2.5}
      />
      <path
        d="M400 540h30M520 480h34M590 600h30M470 600h26M620 420h26"
        {...LINE}
        strokeWidth={2.5}
        opacity="0.4"
      />
      {TREES.map(([x, y, size, pine]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} size={size} pine={pine} />
      ))}

      <g strokeLinecap="round" strokeLinejoin="round">
        <path d={ROAD} stroke={INK} strokeWidth="78" />
        <path d={DRIVE} stroke={INK} strokeWidth="46" />
        <path d={LOWER_DRIVE} stroke={INK} strokeWidth="46" />
        <path
          d="M856 868C880 820 910 790 960 772"
          stroke={INK}
          strokeWidth="38"
        />
        <path d={ROAD} stroke="#cfc8bd" strokeWidth="72" />
        <path d={DRIVE} stroke="#fbf8f2" strokeWidth="40" />
        <path d={LOWER_DRIVE} stroke="#fbf8f2" strokeWidth="40" />
        <path
          d="M856 868C880 820 910 790 960 772"
          stroke="#fbf8f2"
          strokeWidth="32"
        />
      </g>
      <path
        data-route
        d={ROUTE}
        stroke={ROSE}
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray="2 24"
      />

      {/* The neighbor's house, passed on the way up. */}
      <g transform="translate(1040 760)" {...LINE}>
        <path d="M-74 -8H74V66H-74Z" fill={SAND} />
        <path d="M-92 -4L0 -66L92 -4Z" fill="#d8d1c6" />
        <path d="M-14 66V26H14V66" fill="#fff" />
      </g>
      <text
        x="1040"
        y="872"
        textAnchor="middle"
        fill={INK}
        fontSize="32"
        fontStyle="italic"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        first house
      </text>

      {/* Kelly's house, with its round tower. */}
      <g transform="translate(410 214)" {...LINE}>
        <path d="M-84 -10H112V96H-84Z" fill={SAND} />
        <path d="M-106 -4L10 -92L134 -4Z" fill="#b79d8f" />
        <path d="M-112 -30H-52V96H-112Z" fill="#fbf8f2" />
        <path d="M-122 -28L-82 -96L-42 -28Z" fill="#b79d8f" />
        <path d="M-6 96V44C-6 22 34 22 34 44V96" fill={ROSE} />
        <path
          d="M-92 0H-72V26H-92ZM-92 48H-72V74H-92ZM60 24H88V56H60ZM-40 24H-22V56H-40Z"
          fill="#f3dfae"
        />
        <path
          d="M0 -60C0 -74 24 -74 24 -58C24 -74 48 -74 48 -58C48 -44 24 -32 24 -26C24 -32 0 -44 0 -60Z"
          transform="translate(-10 14)"
          fill={ROSE}
        />
      </g>
      <Bloom x={566} y={292} scale={0.9} fill={MIST} />
      <path d="M566 308V332" {...LINE} />

      <Label x={560} y={150} width={266}>
        Kelly’s house
      </Label>
      <Label x={376} y={352} width={196}>
        Park here
      </Label>
      <Label x={1110} y={1010} width={262}>
        Tower Hill Rd
      </Label>
      <Step x={992} y={968} n={3} />
      <Step x={600} y={726} n={4} />
      <Step x={322} y={336} n={5} />
      <circle cx="930" cy="1236" r="16" fill={GOLD} {...LINE} />
    </svg>
  );
}
