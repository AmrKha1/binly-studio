// Test page for the shared pieces of ar-biggest-heists (not used by the video). Registered in the Gallery as "heists":
//   node tools/still.mjs --comp Gallery --props '{"page":"heists","lang":"ar"}' --at 2.9,7.2,9.6,11.7,16.2,20.9,25.3,28.7,29.6
// Windows: case file 0–4 · museum file (jitter + crack) 4–7.5 · frames 7.5–10.5 · outline ghosts 10.5–12 · gold melt
// 12–16.5 · tunnel 16.5–21 · security rings + dial 21–25.5 · ladder truck 25.5–29 · robber beside kit roles 29–30.
import React from 'react';
import {Stage} from '../../../kit/stage';
import {GridFloor, NightScreen, NightSky} from '../../../kit/night';
import {NightCity, StoryPerson} from '../../../kit/night-worlds';
import {CaseFile, EmptyFrame, GHOST_SHAPES, GhostShape, GoldMelt, LadderTruck, OutlineGhost, Robber, SecurityRings, TunnelSlice, goldBarArt} from './index';
import {OUT} from './util';

const tabletArt = (h: number) => {
  const k = h / 100;
  return (
    <g transform={`scale(${k})`}>
      <path d={GHOST_SHAPES.tablet} fill="#C9A878" stroke={OUT} strokeWidth={5} />
      {[-28, -14, 0, 14, 28].map((yy) => <path key={yy} d={`M-24 ${yy} h48`} stroke="#8A6A44" strokeWidth={4} strokeDasharray="6 5" />)}
    </g>
  );
};

export const HeistsSharedPage: React.FC<{t: number}> = ({t}) => {
  let s: React.ReactNode;
  if (t < 4) {
    s = (
      <>
        <NightSky t={t} id="h1" />
        <GridFloor id="hf1" t={t} />
        <CaseFile t={t} at={0.1} x={960} y={540} id="cf1" place="فورتاليزا" year="2005" art={{draw: goldBarArt(true), ar: 2.2}}
          meter={{stolen: {label: '164 مليون', at: 0.8}, back: {label: '20 مليون ريال', frac: 0.12, at: 1.5}, gone: {at: 2.1, tone: 'dark'}}}
          stamp={{text: 'انمسكوا', tone: 'green', at: 2.6}} fly={{at: 3.3, x: 1560, y: 230, s: 0.3}} />
      </>
    );
  } else if (t < 7.5) {
    s = (
      <>
        <NightSky t={t} id="h2" />
        <GridFloor id="hf2" t={t} />
        <CaseFile t={t} at={4.05} x={960} y={540} id="cf2" place="المتحف العراقي" year="2003" enter="slide" art={{draw: tabletArt, ar: 0.75}}
          meter={{stolen: {label: '15 ألف قطعة', at: 4.3}, back: {frac: 0.4, at: 4.6}, jitter: {at: 4.8, dur: 1.4}, gone: {label: 'آلاف القطع', at: 6.0}, broken: {at: 6.6, label: 'ما لها نسخة'}}}
          stamp={{text: 'للحين مفقودة', tone: 'red', at: 7.0}} />
      </>
    );
  } else if (t < 10.5) {
    s = (
      <>
        <NightSky t={t} id="h3" stars={40} />
        <rect x={0} y={0} width={1920} height={1080} fill="#3A0E1A" opacity={0.85} />
        <EmptyFrame t={t} at={7.55} x={640} y={470} w={560} h={700} painting="storm" liftAt={8.4} label={{text: 'رامبرانت', at: 7.8}} spot id="ef1" />
        <EmptyFrame t={t} at={7.7} x={1330} y={470} w={500} h={620} painting="interior" label={{text: 'فيرمير', at: 7.9}} spot id="ef2" />
      </>
    );
  } else if (t < 12) {
    const shapes: GhostShape[] = ['tablet', 'vase', 'statue', 'bull', 'jar', 'seal'];
    s = (
      <>
        <NightSky t={t} id="h4" stars={30} />
        {[0, 1, 2].map((r) => shapes.map((sh, c) => (
          <g key={`${r}-${c}`}>
            <rect x={300 + c * 230 - 95} y={220 + r * 260 - 110} width={190} height={220} rx={10} fill="#1A1430" stroke="#3A3058" strokeWidth={5} />
            <OutlineGhost t={t} x={300 + c * 230} y={220 + r * 260} size={160} shape={sh} filled={['#C9A878', '#B0745A', '#8E98AE'][r]} emptyAt={10.8 + (r * 6 + c) * 0.04} refillAt={r === 1 && c === 2 ? 11.5 : undefined} id={`og${r}${c}`} />
          </g>
        )))}
      </>
    );
  } else if (t < 16.5) {
    s = (
      <>
        <NightSky t={t} id="h5" />
        <GridFloor id="hf5" t={t} />
        <GoldMelt t={t} x={1080} y={900} s={0.95} at={12.05} serialGlowAt={12.15} dropAt={12.4} meltAt={13.4} pourAt={14.0} pourDur={1.4} outAt={15.6} output="rings" id="gm" />
      </>
    );
  } else if (t < 21) {
    s = (
      <>
        <NightSky t={t} id="h6" stars={60} />
        <TunnelSlice t={t} x={960} y={460} w={1700} depth={420} at={16.55} digAt={16.7} digDur={2.6} lightsAt={19.4} acAt={19.8} breachAt={20.5} measure={{label: '78 متر', at: 20.0}} id="tn" />
      </>
    );
  } else if (t < 25.5) {
    s = (
      <>
        <NightSky t={t} id="h7" />
        <SecurityRings t={t} x={960} y={560} s={0.8} at={21.05} litAt={21.2} litGap={0.12} counter={{text: '10 طبقات أمان', at: 21.4, dy: -530}}
          icons={[{ring: 1, icon: 'camera', at: 22.6, angle: -150, label: 'كاميرات'}, {ring: 3, icon: 'heat', at: 22.9, angle: -30, label: 'حساسات حرارية'}, {ring: 5, icon: 'radar', at: 23.2, angle: 150}, {ring: 2, icon: 'lock', at: 23.5, angle: 40}]}
          dial={{at: 24.0, spinAt: 24.2}} passed={{at: 24.8, dur: 0.6}} id="sr" />
      </>
    );
  } else if (t < 29) {
    s = (
      <>
        <NightCity t={t} id="h8" />
        <rect x={180} y={120} width={980} height={720} fill="#C9B48E" stroke={OUT} strokeWidth={8} />
        {[0, 1, 2].map((i) => <rect key={i} x={260 + i * 300} y={300} width={180} height={150} rx={8} fill={i === 1 ? '#FFE3A0' : '#2A2440'} stroke={OUT} strokeWidth={6} />)}
        <rect x={0} y={840} width={1920} height={240} fill="#2A2838" />
        <LadderTruck t={t} x={1250} y={990} s={0.8} arriveAt={25.6} arriveDur={1.2} extendAt={26.9} extendDur={1.0} to={{x: 650, y: 440}} rideAt={27.6} rideDur={0.8} escapeAt={28.3} id="lt" />
      </>
    );
  } else {
    s = (
      <>
        <NightSky t={t} id="h9" />
        <GridFloor id="hf9" t={t} />
        <Robber x={360} y={1000} t={t} pose="walk" prop="money" id="rb1" />
        <Robber x={700} y={1000} t={t} pose="hold" bag id="rb2" />
        <StoryPerson x={1040} y={1000} t={t} role="worker" id="kw" />
        <StoryPerson x={1360} y={1000} t={t} role="hacker" id="kh" />
        <StoryPerson x={1660} y={1000} t={t} role="police" id="kp" />
      </>
    );
  }
  return (
    <Stage bg="#0F062B">
      <NightScreen>{s}</NightScreen>
    </Stage>
  );
};
