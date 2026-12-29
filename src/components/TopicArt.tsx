import type { ReactNode } from 'react';
import {
  Bird,
  Bloom,
  BLUSH,
  GardenArt,
  GOLD,
  Leaf,
  LINE,
  MIST,
  ROSE,
  SAGE,
  SAND,
  SOIL,
  type GardenScene,
} from './Illustrations';
import styles from '../styles/Website.module.css';

const WHITE = '#fff';
const THIN = { ...LINE, strokeWidth: 2.5 };

function Ground({ fill = SOIL }: { fill?: string }) {
  return (
    <>
      <path d="M-10 230C60 212 180 212 250 230V262H-10Z" fill={fill} />
      <path d="M-10 230C60 212 180 212 250 230" {...LINE} />
    </>
  );
}

function Sun({ x, y, r = 24 }: { x: number; y: number; r?: number }) {
  return (
    <circle cx={x} cy={y} r={r} fill={WHITE} stroke={GOLD} strokeWidth="3" />
  );
}

/** Each scene is drawn on a 240 by 260 canvas with room for the arch on top. */
const SCENES = {
  boat: (
    <>
      <Sun x={162} y={74} />
      <Bird x={62} y={86} />
      <path d="M120 176V88" {...LINE} />
      <path d="M126 96C152 116 158 140 158 162H126Z" fill={BLUSH} {...LINE} />
      <path d="M114 112C98 128 92 146 90 162H114Z" fill={WHITE} {...LINE} />
      <path
        d="M72 176H168C162 198 150 206 134 206H106C90 206 78 198 72 176Z"
        fill={SAND}
        {...LINE}
      />
      <path
        d="M-10 206C10 194 30 194 50 206S90 218 110 206S150 194 170 206S210 218 250 204V262H-10Z"
        fill={SAGE}
      />
      <path
        d="M-10 206C10 194 30 194 50 206S90 218 110 206S150 194 170 206S210 218 250 204"
        {...LINE}
      />
      <path d="M36 234q14 -10 28 0t28 0M142 238q14 -10 28 0t28 0" {...THIN} />
    </>
  ),
  cloudSun: (
    <>
      <circle
        cx="146"
        cy="100"
        r="34"
        fill={WHITE}
        stroke={GOLD}
        strokeWidth="3"
      />
      <path
        d="M146 50V38M182 64L190 55M196 100H208M110 64L102 55"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M72 164C50 164 44 134 66 128C66 104 100 98 110 118C130 108 150 122 146 138C164 140 164 164 146 164Z"
        fill={MIST}
        {...LINE}
      />
      <path d="M120 222V200" {...LINE} />
      <Leaf x={120} y={216} scale={0.7} />
      <Leaf x={120} y={206} flip scale={0.7} />
      <Ground fill={SAGE} />
    </>
  ),
  candle: (
    <>
      <circle cx="120" cy="98" r="44" fill={WHITE} opacity="0.75" />
      <path
        d="M120 66C136 86 138 96 134 106C130 118 110 118 106 106C102 96 106 86 120 66Z"
        fill={GOLD}
        {...LINE}
      />
      <path d="M120 116V130" {...LINE} />
      <path d="M96 130H144V214H96Z" fill={WHITE} {...LINE} />
      <path
        d="M96 146C104 158 110 142 118 150C126 160 134 142 144 150"
        {...THIN}
      />
      <path
        d="M70 214H170C166 226 156 230 146 230H94C84 230 74 226 70 214Z"
        fill={BLUSH}
        {...LINE}
      />
      <path d="M190 216C190 190 194 176 200 164" {...LINE} />
      <Leaf x={190} y={204} scale={0.7} />
      <Leaf x={194} y={184} flip scale={0.7} />
      <path d="M-10 232H250V262H-10Z" fill={SOIL} />
      <path d="M-10 232H250" {...LINE} />
    </>
  ),
  mendedPot: (
    <>
      <path d="M120 142C118 116 122 100 120 84" {...LINE} />
      <Leaf x={119} y={128} />
      <Leaf x={121} y={110} flip />
      <Bloom x={120} y={76} scale={0.85} />
      <path d="M78 156H162L150 226H90Z" fill={BLUSH} {...LINE} />
      <path d="M70 140H170V158H70Z" fill={BLUSH} {...LINE} />
      <path
        d="M100 158L112 180L102 196L114 226M112 180L134 190L144 168"
        stroke={GOLD}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M-10 228H250V262H-10Z" fill={SOIL} />
      <path d="M-10 228H250" {...LINE} />
    </>
  ),
  butterfly: (
    <>
      <g transform="rotate(14 120 108)">
        <path
          d="M118 108C96 64 54 70 58 98C60 118 92 120 118 112Z"
          fill={BLUSH}
          {...LINE}
        />
        <path
          d="M122 108C144 64 186 70 182 98C180 118 148 120 122 112Z"
          fill={BLUSH}
          {...LINE}
        />
        <path
          d="M118 112C92 116 78 134 90 146C102 156 116 136 119 118Z"
          fill={SAGE}
          {...LINE}
        />
        <path
          d="M122 112C148 116 162 134 150 146C138 156 124 136 121 118Z"
          fill={SAGE}
          {...LINE}
        />
        <path
          d="M120 98V140M120 98C116 84 110 80 104 80M120 98C124 84 130 80 136 80"
          {...LINE}
        />
      </g>
      <path
        d="M70 226C70 206 72 196 76 186M168 226C168 204 170 196 174 182"
        {...LINE}
      />
      <Leaf x={70} y={210} scale={0.7} />
      <Leaf x={169} y={206} flip scale={0.8} />
      <Bloom x={77} y={180} scale={0.6} fill={WHITE} />
      <Ground />
    </>
  ),
  teacup: (
    <>
      <path
        d="M98 122C88 110 108 102 98 88M122 122C112 110 132 102 122 84M146 122C136 110 156 102 146 88"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M164 150C192 146 192 184 156 184" {...LINE} />
      <path
        d="M72 138H168C168 182 150 206 120 206S72 182 72 138Z"
        fill={WHITE}
        {...LINE}
      />
      <path d="M120 188V164" {...THIN} />
      <Leaf x={120} y={182} scale={0.55} />
      <Leaf x={120} y={174} flip scale={0.55} fill={BLUSH} />
      <path
        d="M58 212H182C176 224 164 228 152 228H88C76 228 64 224 58 212Z"
        fill={SAGE}
        {...LINE}
      />
      <path d="M-10 230H250V262H-10Z" fill={SOIL} />
      <path d="M-10 230H250" {...LINE} />
    </>
  ),
  sunrise: (
    <>
      <path
        d="M120 72V52M74 90L60 76M166 90L180 76M52 132L34 126M188 132L206 126"
        stroke={GOLD}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle
        cx="120"
        cy="142"
        r="48"
        fill={WHITE}
        stroke={GOLD}
        strokeWidth="3"
      />
      <path
        d="M-10 190C40 142 90 150 130 178C170 204 210 184 250 168V262H-10Z"
        fill={BLUSH}
      />
      <path
        d="M-10 190C40 142 90 150 130 178C170 204 210 184 250 168"
        {...LINE}
      />
      <path d="M176 224V186" {...LINE} />
      <Leaf x={176} y={214} scale={0.7} />
      <Leaf x={176} y={204} flip scale={0.7} />
      <Ground fill={SAGE} />
    </>
  ),
  rings: (
    <>
      <circle cx="96" cy="128" r="40" stroke={GOLD} strokeWidth="9" />
      <circle cx="146" cy="128" r="40" stroke={ROSE} strokeWidth="9" />
      <path d="M121 97A40 40 0 0 1 133 112" stroke={GOLD} strokeWidth="9" />
      <path d="M62 214C90 196 150 196 180 214" {...LINE} />
      <Leaf x={92} y={204} scale={0.7} />
      <Leaf x={148} y={204} flip scale={0.7} />
      <Bloom x={120} y={200} scale={0.7} />
      <Ground />
    </>
  ),
  thought: (
    <>
      <path
        d="M78 148C50 148 44 112 70 106C70 74 112 66 124 88C148 72 180 90 172 114C196 120 192 148 168 148Z"
        fill={WHITE}
        {...LINE}
      />
      <path d="M122 136V106" {...THIN} />
      <Leaf x={122} y={130} scale={0.6} />
      <Leaf x={122} y={120} flip scale={0.6} />
      <circle cx="104" cy="168" r="9" fill={WHITE} {...LINE} />
      <circle cx="92" cy="190" r="6" fill={WHITE} {...LINE} />
      <path d="M150 226V196" {...LINE} />
      <Leaf x={150} y={218} scale={0.7} fill={BLUSH} />
      <Leaf x={150} y={208} flip scale={0.7} />
      <Ground fill={SAGE} />
    </>
  ),
  compass: (
    <>
      <circle cx="120" cy="130" r="58" fill={WHITE} {...LINE} />
      <circle cx="120" cy="130" r="46" stroke={GOLD} strokeWidth="2.5" />
      <path d="M144 98L128 138L96 162L112 122Z" fill={BLUSH} {...LINE} />
      <path d="M144 98L128 138L112 122Z" fill={ROSE} {...LINE} />
      <circle cx="120" cy="130" r="4" fill={WHITE} {...THIN} />
      <Leaf x={62} y={222} scale={0.8} />
      <Leaf x={178} y={222} flip scale={0.8} />
      <Ground />
    </>
  ),
  hearts: (
    <>
      <path
        d="M96 176C52 146 42 118 56 100C70 84 90 92 96 108C102 92 122 84 136 100C150 118 140 146 96 176Z"
        fill={BLUSH}
        {...LINE}
      />
      <path
        d="M154 190C122 168 114 148 124 134C134 122 150 128 154 140C158 128 174 122 184 134C194 148 186 168 154 190Z"
        fill={WHITE}
        {...LINE}
      />
      <Leaf x={44} y={222} scale={0.7} />
      <Leaf x={200} y={222} flip scale={0.7} />
      <Ground fill={SAGE} />
    </>
  ),
  house: (
    <>
      <Sun x={180} y={82} r={20} />
      <Bird x={48} y={98} />
      <path d="M52 224V176M190 224V184" {...LINE} />
      <ellipse cx="52" cy="160" rx="20" ry="28" fill={SAGE} {...LINE} />
      <ellipse cx="190" cy="168" rx="18" ry="26" fill={BLUSH} {...LINE} />
      <path d="M82 158H158V224H82Z" fill={WHITE} {...LINE} />
      <path d="M72 160L120 112L168 160Z" fill={BLUSH} {...LINE} />
      <path
        d="M110 224V190C110 178 130 178 130 190V224"
        fill={GOLD}
        {...LINE}
      />
      <path
        d="M92 174H104V188H92ZM136 174H148V188H136Z"
        fill={SAND}
        {...THIN}
      />
      <Ground />
    </>
  ),
  bridge: (
    <>
      <Sun x={120} y={72} r={20} />
      <path
        d="M-10 172C20 168 46 130 62 98C84 146 156 146 178 98C194 130 220 168 250 172"
        {...LINE}
      />
      <path
        d="M86 128V178M104 138V178M120 142V178M136 138V178M154 128V178M40 142V178M200 142V178"
        {...THIN}
        strokeWidth={2}
      />
      <path d="M52 92H72V214H52ZM168 92H188V214H168Z" fill={BLUSH} {...LINE} />
      <path d="M-10 178H250V188H-10Z" fill={SAND} {...LINE} />
      <path
        d="M-10 212C10 204 30 204 50 212S90 220 110 212S150 204 170 212S210 220 250 212V262H-10Z"
        fill={SAGE}
      />
      <path
        d="M-10 212C10 204 30 204 50 212S90 220 110 212S150 204 170 212S210 220 250 212"
        {...LINE}
      />
    </>
  ),
  laptop: (
    <>
      <path
        d="M66 112H174C178 112 180 114 180 118V194H60V118C60 114 62 112 66 112Z"
        fill={WHITE}
        {...LINE}
      />
      <circle cx="120" cy="142" r="13" fill={BLUSH} {...THIN} />
      <path
        d="M94 184C96 164 106 160 120 160S144 164 146 184"
        fill={SAGE}
        {...THIN}
      />
      <path d="M46 194H194L186 210H54Z" fill={SAND} {...LINE} />
      <path d="M206 210V176" {...LINE} />
      <Leaf x={206} y={204} scale={0.6} />
      <Leaf x={206} y={190} flip scale={0.6} />
      <path d="M-10 212H250V262H-10Z" fill={SOIL} />
      <path d="M-10 212H250" {...LINE} />
    </>
  ),
  book: (
    <>
      <path d="M120 122C118 104 122 92 120 78" {...LINE} />
      <Leaf x={120} y={118} scale={0.8} />
      <Leaf x={120} y={104} flip scale={0.8} />
      <Bloom x={120} y={72} scale={0.6} />
      <path
        d="M120 136C98 118 70 118 46 126V204C70 196 98 196 120 214C142 196 170 196 194 204V126C170 118 142 118 120 136Z"
        fill={WHITE}
        {...LINE}
      />
      <path d="M120 136V214" {...LINE} />
      <path
        d="M62 144C76 140 90 142 104 150M62 162C76 158 90 160 104 168M178 144C164 140 150 142 136 150M178 162C164 158 150 160 136 168"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M-10 218H250V262H-10Z" fill={SAGE} />
      <path d="M-10 218H250" {...LINE} />
    </>
  ),
  armchair: (
    <>
      <path d="M84 170V116C84 84 156 84 156 116V170" fill={BLUSH} {...LINE} />
      <path d="M84 168H156V190H84Z" fill={WHITE} {...LINE} />
      <path
        d="M64 146C64 134 86 134 86 146V188H154V146C154 134 176 134 176 146V212H64Z"
        fill={BLUSH}
        {...LINE}
      />
      <path d="M78 212V228M162 212V228" {...LINE} />
      <path d="M206 228V148" {...LINE} />
      <Leaf x={206} y={206} scale={0.7} />
      <Leaf x={206} y={186} flip scale={0.6} />
      <Leaf x={206} y={166} scale={0.6} />
      <path d="M-10 230H250V262H-10Z" fill={SOIL} />
      <path d="M-10 230H250" {...LINE} />
    </>
  ),
  jar: (
    <>
      <path d="M120 116C118 96 122 86 120 76" {...LINE} />
      <Leaf x={120} y={106} scale={0.9} />
      <Leaf x={120} y={92} flip scale={0.9} />
      <path
        d="M86 124H154V136C166 142 170 150 170 162V214C170 222 166 226 158 226H82C74 226 70 222 70 214V162C70 150 74 142 86 136Z"
        fill={WHITE}
        {...LINE}
      />
      <path d="M82 114H158V128H82Z" fill={SAND} {...LINE} />
      <g fill={GOLD} {...THIN}>
        <circle cx="96" cy="208" r="13" />
        <circle cx="122" cy="210" r="13" />
        <circle cx="147" cy="207" r="13" />
        <circle cx="109" cy="188" r="13" />
        <circle cx="136" cy="186" r="13" />
      </g>
      <path d="M-10 228H250V262H-10Z" fill={SAGE} />
      <path d="M-10 228H250" {...LINE} />
    </>
  ),
  signpost: (
    <>
      <Bird x={44} y={92} />
      <path d="M116 226V74H124V226Z" fill={SAND} {...LINE} />
      <path d="M96 92H172L188 106L172 120H96Z" fill={BLUSH} {...LINE} />
      <path d="M144 132H70L54 146L70 160H144Z" fill={SAGE} {...LINE} />
      <Leaf x={92} y={222} scale={0.7} />
      <Leaf x={150} y={222} flip scale={0.8} />
      <Ground />
    </>
  ),
  bubbles: (
    <>
      <path
        d="M62 92H134C144 92 148 98 148 106V136C148 146 142 150 134 150H92L72 168V150H62C52 150 48 144 48 136V106C48 98 52 92 62 92Z"
        fill={WHITE}
        {...LINE}
      />
      <path
        d="M66 112H128M66 128H108"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M116 142H182C192 142 196 148 196 156V182C196 190 192 196 182 196H174V212L156 196H116C106 196 102 190 102 182V156C102 148 106 142 116 142Z"
        fill={BLUSH}
        {...LINE}
      />
      <path
        d="M120 162H178M120 176H158"
        stroke={ROSE}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Ground fill={SAGE} />
    </>
  ),
  umbrella: (
    <>
      <path
        d="M52 132C56 58 184 58 188 132C176 120 158 120 148 132C138 120 102 120 92 132C82 120 64 120 52 132Z"
        fill={BLUSH}
        {...LINE}
      />
      <path d="M120 76V66M120 124V198C120 212 100 212 100 198" {...LINE} />
      <path d="M160 226V184" {...LINE} />
      <Leaf x={160} y={214} flip scale={0.7} />
      <Bloom x={160} y={176} scale={0.65} fill={WHITE} />
      <path
        d="M38 90V102M202 90V102M30 152V164M210 152V164"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Ground />
    </>
  ),
  letter: (
    <>
      <path d="M50 142L120 92L190 142V214H50Z" fill={SAND} {...LINE} />
      <path d="M72 108H168V180H72Z" fill={WHITE} {...LINE} />
      <path d="M120 158V126" {...THIN} />
      <Leaf x={120} y={152} scale={0.55} />
      <Bloom x={120} y={124} scale={0.5} />
      <path d="M50 142L120 188L190 142V214H50Z" fill={BLUSH} {...LINE} />
      <path d="M50 214L102 176M190 214L138 176" {...LINE} />
      <path d="M-10 216H250V262H-10Z" fill={SAGE} />
      <path d="M-10 216H250" {...LINE} />
    </>
  ),
  clipboard: (
    <>
      <path d="M72 96H168V218H72Z" fill={SAND} {...LINE} />
      <path d="M82 108H158V208H82Z" fill={WHITE} {...LINE} />
      <path d="M100 88H140V104H100Z" fill={GOLD} {...LINE} />
      <path
        d="M94 130L99 135L107 125M94 156L99 161L107 151M94 182L99 187L107 177"
        stroke={ROSE}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M116 131H146M116 157H146M116 183H138" {...THIN} />
      <path d="M194 218V172" {...LINE} />
      <Leaf x={194} y={206} scale={0.65} />
      <Leaf x={194} y={190} flip scale={0.65} />
      <path d="M-10 220H250V262H-10Z" fill={SAGE} />
      <path d="M-10 220H250" {...LINE} />
    </>
  ),
  stones: (
    <>
      <Sun x={174} y={80} r={18} />
      <g {...LINE}>
        <ellipse cx="121" cy="108" rx="22" ry="13" fill={SAND} />
        <ellipse cx="118" cy="136" rx="34" ry="15" fill={BLUSH} />
        <ellipse cx="123" cy="169" rx="46" ry="18" fill={SAGE} />
        <ellipse cx="118" cy="206" rx="60" ry="20" fill={WHITE} />
      </g>
      <Leaf x={196} y={222} flip scale={0.7} />
      <path d="M-10 226H250V262H-10Z" fill={SOIL} />
      <path d="M-10 226H250" {...LINE} />
    </>
  ),
  mendedHeart: (
    <>
      <path
        d="M120 206C62 170 46 134 62 108C78 84 108 90 120 116C132 90 162 84 178 108C194 134 178 170 120 206Z"
        fill={BLUSH}
        {...LINE}
      />
      <path
        d="M120 116L108 138L130 154L110 174L120 206"
        stroke={GOLD}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Leaf x={52} y={224} scale={0.7} />
      <Leaf x={190} y={224} flip scale={0.7} />
      <Ground fill={SAGE} />
    </>
  ),
  nest: (
    <>
      <Bird x={62} y={84} />
      <path d="M-10 214C60 206 170 206 250 190" {...LINE} />
      <Leaf x={206} y={196} scale={0.9} />
      <Leaf x={34} y={210} flip scale={0.8} />
      <g {...LINE}>
        <ellipse cx="94" cy="142" rx="17" ry="24" fill={BLUSH} />
        <ellipse cx="148" cy="142" rx="17" ry="24" fill={SAGE} />
        <ellipse cx="121" cy="136" rx="18" ry="26" fill={WHITE} />
      </g>
      <path
        d="M58 150C62 200 90 210 120 210S180 200 184 150C150 164 92 164 58 150Z"
        fill={SAND}
        {...LINE}
      />
      <path
        d="M72 172C98 184 144 184 170 172M82 190C104 199 138 199 160 190"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  twoHomes: (
    <>
      <Sun x={120} y={72} r={18} />
      <path
        d="M34 160H92V222H34ZM148 160H206V222H148Z"
        fill={WHITE}
        {...LINE}
      />
      <path d="M26 162L63 124L100 162Z" fill={BLUSH} {...LINE} />
      <path d="M140 162L177 124L214 162Z" fill={SAGE} {...LINE} />
      <path
        d="M54 222V196C54 186 72 186 72 196V222M168 222V196C168 186 186 186 186 196V222"
        fill={GOLD}
        {...LINE}
      />
      <Ground />
      <path
        d="M63 236C84 254 156 254 177 236"
        stroke={ROSE}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 9"
      />
    </>
  ),
  shield: (
    <>
      <path
        d="M120 84C142 98 162 102 182 102C184 158 162 194 120 212C78 194 56 158 58 102C78 102 98 98 120 84Z"
        fill={WHITE}
        {...LINE}
      />
      <path
        d="M120 176C94 158 88 142 97 132C105 124 116 129 120 139C124 129 135 124 143 132C152 142 146 158 120 176Z"
        fill={BLUSH}
        {...LINE}
      />
      <Leaf x={52} y={224} scale={0.7} />
      <Leaf x={190} y={224} flip scale={0.7} />
      <Ground fill={SAGE} />
    </>
  ),
  certificate: (
    <>
      <path d="M50 96H190V190H50Z" fill={WHITE} {...LINE} />
      <path
        d="M72 118H142M72 136H168M72 154H128"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M148 176L142 212L157 203L172 212L166 176"
        fill={BLUSH}
        {...LINE}
      />
      <circle cx="157" cy="168" r="17" fill={ROSE} {...LINE} />
      <Leaf x={72} y={218} scale={0.7} />
      <Ground />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type Scene = keyof typeof SCENES | GardenScene;

const GARDEN: GardenScene[] = ['individual', 'couple', 'family', 'coparents'];

const TINTS = {
  blush: '#f7efeb',
  sage: '#eef1eb',
  sand: '#f8f3e9',
  mist: '#f5f0f1',
};

/** The one place that decides which drawing stands for which page. */
const PAGE_ART: Record<string, [Scene, keyof typeof TINTS]> = {
  '/services/individual-therapy': ['individual', 'blush'],
  '/services/couples-therapy': ['couple', 'sage'],
  '/services/family-therapy': ['family', 'sand'],
  '/services/coparenting-therapy': ['coparents', 'mist'],
  '/specialties/anxiety-therapy': ['boat', 'mist'],
  '/specialties/depression-therapy': ['cloudSun', 'sand'],
  '/specialties/grief-counseling': ['candle', 'blush'],
  '/specialties/trauma-therapy': ['mendedPot', 'sage'],
  '/specialties/life-transitions': ['butterfly', 'sand'],
  '/specialties/stress-and-burnout': ['teacup', 'blush'],
  '/specialties/self-esteem-therapy': ['sunrise', 'mist'],
  '/specialties/premarital-counseling': ['rings', 'sage'],
  '/specialties/rebuilding-trust': ['mendedHeart', 'sand'],
  '/specialties/blended-families': ['nest', 'mist'],
  '/resources/does-insurance-cover-couples-therapy': ['shield', 'blush'],
  '/resources/lcsw-psychologist-or-psychiatrist': ['certificate', 'sage'],
  '/resources/talking-to-children-about-separation': ['twoHomes', 'blush'],
  '/approach/cognitive-behavioral-therapy': ['thought', 'blush'],
  '/approach/acceptance-and-commitment-therapy': ['compass', 'sage'],
  '/approach/emotionally-focused-therapy': ['hearts', 'sand'],
  '/areas-served/northern-kentucky': ['house', 'sage'],
  '/areas-served/cincinnati-ohio': ['bridge', 'sand'],
  '/areas-served': ['signpost', 'sage'],
  '/areas-served/campbell-county-ky': ['nest', 'sand'],
  '/areas-served/covington-fort-mitchell-ky': ['bridge', 'mist'],
  '/areas-served/florence-union-ky': ['laptop', 'sage'],
  '/areas-served/cincinnati-east-side': ['armchair', 'blush'],
  '/areas-served/couples-therapy-cincinnati': ['couple', 'mist'],
  '/areas-served/coparenting-therapy-cincinnati': ['coparents', 'blush'],
  '/specialties/divorce-counseling': ['sunrise', 'blush'],
  '/online-therapy': ['laptop', 'mist'],
  '/resources/how-to-choose-a-therapist': ['book', 'blush'],
  '/resources/first-therapy-session': ['armchair', 'sage'],
  '/resources/therapy-cost-and-insurance': ['jar', 'sand'],
  '/resources/individual-or-couples-therapy': ['signpost', 'mist'],
  '/resources/coparenting-communication-tips': ['bubbles', 'sand'],
  '/resources/supporting-someone-who-is-grieving': ['umbrella', 'mist'],
  '/resources/in-person-or-online-therapy': ['bridge', 'blush'],
  '/resources/how-often-should-you-go-to-therapy': ['stones', 'sand'],
  '/resources/panic-attack-or-anxiety': ['boat', 'blush'],
  '/resources/ask-your-partner-to-try-couples-therapy': ['hearts', 'sage'],
  '/resources/what-is-a-superbill': ['clipboard', 'sand'],
  '/resources/grief-during-the-holidays': ['candle', 'mist'],
  '/resources/coparenting-in-northern-kentucky': ['coparents', 'sand'],
  '/resources/parallel-parenting-vs-coparenting': ['twoHomes', 'sage'],
  '/resources/marriage-counseling-northern-kentucky': ['couple', 'blush'],
  '/resources/grief-support-northern-kentucky': ['umbrella', 'sage'],
  '/resources/mental-health-resources-northern-kentucky': ['compass', 'mist'],
  '/insurance/umr': ['shield', 'blush'],
  '/insurance/medical-mutual': ['bridge', 'sage'],
  '/insurance/medben': ['shield', 'sage'],
  '/insurance/custom-design-benefits': ['shield', 'sand'],
  '/specialties': ['butterfly', 'blush'],
  '/resources': ['book', 'sage'],
  '/services': ['family', 'sand'],
  '/approach': ['stones', 'sage'],
  '/about': ['house', 'sand'],
  '/fees-insurance': ['jar', 'sand'],
  '/patient-resources': ['clipboard', 'mist'],
  '/contact': ['letter', 'blush'],
  '/book': ['clipboard', 'blush'],
};

/** A page's drawing inside the brand arch. Decorative, so hidden from readers. */
export default function TopicArch({
  path,
  className,
}: {
  path: string;
  className?: string;
}) {
  const [scene, tint] = PAGE_ART[path] ?? (['individual', 'blush'] as const);
  const garden = GARDEN.find((name) => name === scene);

  return (
    <div
      className={`${styles['kbc-care-arch']} ${className ?? ''}`}
      style={{ background: TINTS[tint] }}
    >
      {garden ? (
        <GardenArt scene={garden} />
      ) : (
        <svg
          viewBox="0 0 240 260"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
          aria-hidden="true"
        >
          {SCENES[scene as keyof typeof SCENES]}
        </svg>
      )}
    </div>
  );
}
