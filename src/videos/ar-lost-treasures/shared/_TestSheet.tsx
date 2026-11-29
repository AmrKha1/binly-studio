// Test page for the shared pieces of ar-lost-treasures (not used by the video). Registered in the Gallery as "lost":
//   node tools/still.mjs --comp Gallery --props '{"page":"lost","lang":"ar"}' --at 1.0,3.0,4.9,7.4,10.4,11.8,13.4,15.9,18.6,19.5,21.6,24.6,26.6,27.3,28.6,29.9
// Windows: lost tags (stamp → restamp → fly to a podium) 0–6 · search beam 6–12 · key string (type, counter, into a bag)
// 12–17 · key string grey + shatter 17–20 · night scale 20–25 · ink river 25–30.
import React from 'react';
import {Stage} from '../../../kit/stage';
import {GridFloor, NightScreen, NightSky, Podium} from '../../../kit/night';
import {HeroObject} from '../../../kit/night-fx';
import {coinArt, driveArt} from '../../../kit/night-objects';
import {InkRiver, KeyString, LostTag, NightScale, SearchBeam, bookArt} from './index';
import {OUT} from './util';

/** a black rubbish bag (test only) */
const Bag: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-120 0 Q-150 -120 -70 -170 L-40 -200 Q0 -185 40 -200 L70 -170 Q150 -120 120 0 Z" fill="#23232E" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-40 -200 L-20 -235 M40 -200 L20 -235" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
    <path d="M-85 -120 Q-95 -60 -80 -20" stroke="#5A5A70" strokeWidth={8} strokeLinecap="round" fill="none" />
  </g>
);

/** a night river scene drawn in code (stands in for the Tigris plate) */
const River: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="lt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A0F3A" /><stop offset="1" stopColor="#6A3A5A" /></linearGradient>
      <linearGradient id="lt-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A5A8A" /><stop offset="1" stopColor="#1A2A50" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={1080} fill="url(#lt-sky)" />
    {/* far bank: domes + minaret silhouettes */}
    <path d="M0 520 H260 Q330 430 400 520 H560 V380 H584 V520 H760 Q860 400 960 520 H1240 Q1300 450 1360 520 H1500 V360 H1522 V520 H1920 V600 H0 Z" fill="#2A1838" stroke={OUT} strokeWidth={6} />
    <rect x={0} y={590} width={1920} height={340} fill="url(#lt-water)" />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${((i * 260 + t * 40) % 2200) - 200} ${640 + (i % 4) * 70} q60 -8 120 0`} stroke="#8FB0D8" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.5} />)}
    <rect x={0} y={920} width={1920} height={160} fill="#3A2A2A" stroke={OUT} strokeWidth={6} />
  </g>
);

export const LostSharedPage: React.FC<{t: number}> = ({t}) => {
  let s: React.ReactNode;
  if (t < 6) {
    s = (
      <>
        <NightSky t={t} id="l1" />
        <GridFloor id="lf1" t={t} />
        <Podium x={1560} base={836} w={230} h={260} id="lp" grow={(t - 0.2) / 0.5} color="green" />
        <LostTag t={t} at={0.1} x={1000} y={560} id="tag1" title="بيضة فابرجيه" year="1887" art={{draw: coinArt('₿'), ar: 1, h: 170}}
          stamps={[{text: 'ضايعة', tone: 'red', at: 1.2}, {text: 'رجعت ✔', tone: 'green', at: 2.6}]} fly={{at: 4.0, x: 1560, y: 440, s: 0.38}} />
        <LostTag t={t} at={0.4} x={480} y={600} s={0.85} id="tag2" title={'الغرفة\nالكهرمانية'} year="1941" stamps={[{text: 'ضايعة', tone: 'red', at: 1.6}]} />
      </>
    );
  } else if (t < 12) {
    s = (
      <SearchBeam t={t} id="sb" at={6.1} src={{x: -160, y: -220}}
        path={[{at: 6.1, x: 300, y: 300, r: 170}, {at: 7.0, x: 520, y: 600, r: 190}, {at: 8.0, x: 960, y: 560, r: 200}, {at: 9.0, x: 1420, y: 600, r: 190}, {at: 10.0, x: 1100, y: 420, r: 230}]}
        find={[{at: 7.0, x: 520, y: 600, r: 200}, {at: 8.0, x: 960, y: 560, r: 210}, {at: 9.0, x: 1420, y: 600, r: 200}]} reveal={11.0}>
        <NightSky t={t} id="l2" />
        <GridFloor id="lf2" t={t} />
        <HeroObject t={t} at={6} draw={bookArt(0)} ar={0.78} x={520} y={600} h={300} id="sb1" glow="#FFC928" />
        <HeroObject t={t} at={6} draw={coinArt('₿')} ar={1} x={960} y={560} h={280} id="sb2" glow="#FFC928" />
        <HeroObject t={t} at={6} draw={driveArt()} ar={1.3} x={1420} y={600} h={220} id="sb3" glow="#57D9FA" />
      </SearchBeam>
    );
  } else if (t < 17) {
    s = (
      <>
        <NightSky t={t} id="l3" />
        <GridFloor id="lf3" t={t} />
        <Bag x={1500} y={880} />
        <KeyString t={t} x={960} y={420} id="ks1" at={12.3} counter={{}} label={{text: 'المفتاح', at: 14.3, kind: 'cyan'}} fly={{at: 15.4, x: 1500, y: 760}} />
      </>
    );
  } else if (t < 20) {
    s = (
      <>
        <NightSky t={t} id="l4" />
        <KeyString t={t} x={960} y={520} id="ks2" at={16.6} count={51} seed={3} tone="gold" speed={120} grey={18.0} label={{text: 'ضاع', at: 18.3, kind: 'grey'}} shatter={19.2} />
      </>
    );
  } else if (t < 25) {
    s = (
      <>
        <NightSky t={t} id="l5" />
        <GridFloor id="lf5" t={t} />
        <NightScale t={t} at={20.1} x={960} y={940} s={0.95} id="sc"
          left={[{draw: bookArt(1), ar: 0.78, h: 190, at: 20.6}, {draw: bookArt(2), ar: 0.78, h: 190, at: 20.9}]}
          right={[{draw: coinArt('₿'), ar: 1, h: 200, at: 22.4}]}
          tilts={[{at: 21.0, angle: -12}, {at: 22.75, angle: 14}]}
          pills={{left: {text: 'تاج محل ×2', at: 21.3, kind: 'white'}, right: {text: 'العرش', at: 23.0}}} />
      </>
    );
  } else {
    s = (
      <>
        <River t={t} />
        <InkRiver t={t} id="ir" water={{y0: 590, y1: 920}}
          books={[{at: 25.7, x: 520}, {at: 26.3, x: 900, from: 1}, {at: 26.9, x: 1240, from: 0, size: 1.2}, {at: 27.4, x: 700, from: -1}]}
          black={{from: 27.6, to: 29.8}} />
      </>
    );
  }
  return (
    <Stage bg="#0F062B">
      <NightScreen>{s}</NightScreen>
    </Stage>
  );
};
