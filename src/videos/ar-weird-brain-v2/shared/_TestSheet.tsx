// Test pages for the shared pieces of ar-weird-brain (not used by the video). Registered in the Gallery:
//   "brain"  = BrainBoard: ghost sockets 1.0 · padlock 2.8 · 4 items (title/snap/tag) 3.5–16.5 · unlock 18.5 · recap 20 ·
//              flips 24–24.6 · strings 26.5
//     node tools/still.mjs --comp Gallery --props '{"page":"brain","lang":"ar"}' --at 1.6,4.2,5.3,9.8,17,19,21.5,25.2,29
import React from 'react';
import {Stage} from '../../../kit/stage';
import {GridFloor, NightScreen, NightSky} from '../../../kit/night';
import {RoomWorld} from '../../../kit/night-worlds';
import {ArtIcon, BoardItem, BoardStage, GlitchTag, HeadPortal, MemoryReel, MindWorld, NeuronPath, SignalGate, YouPerson, portalT} from './index';
import {keyv} from './util';

const ITEMS: BoardItem[] = [
  {n: 1, name: 'تأثير الباب', titleAt: 3.5, at: 5.0, tagAt: 6.0, icon: {src: 'ar-weird-brain-v2/el/open-door.png'}, tone: '#FFB547', tag: 'battery'},
  {n: 2, name: 'طرف اللسان', titleAt: 7.0, at: 8.5, tagAt: 9.5, icon: {draw: 'bubble-sin'}, tone: '#4FE3C1', tag: 'battery'},
  {n: 3, name: 'الأغنية العالقة', titleAt: 10.5, at: 12.0, tagAt: 13.0, icon: {src: 'ar-weird-brain-v2/el/headphones.png'}, tone: '#FF6FB5', tag: 'battery'},
  {n: 4, name: 'الاهتزاز الوهمي', titleAt: 14.0, at: 15.5, tagAt: 16.5, icon: {src: 'ar-weird-brain-v2/el/smartphone.png'}, tone: '#5AA8FF', tag: 'shield'},
  {n: 5, name: 'بادر-ماينهوف', at: 0, icon: {src: 'red-car'}, tone: '#FF5A4E'},
  {n: 6, name: 'أحد يطالعك', at: 0, icon: {src: 'giant-eye'}, tone: '#B27CFF'},
  {n: 7, name: 'التشبع الدلالي', at: 0, icon: {src: 'silver-spoon'}, tone: '#BFE6FF'},
  {n: 8, name: 'الديجافو', at: 0, icon: {src: 'golden-hourglass'}, tone: '#5AD0FF'},
  {n: 9, name: 'الإحراج الليلي', at: 0, icon: {draw: 'moon'}, tone: '#7F8CFF'},
  {n: 10, name: 'نداء الفراغ', at: 0, icon: {draw: 'heart'}, tone: '#FFC928'},
];

export const BrainBoardPage: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <BoardStage t={t} id="bt" board={{items: ITEMS, ghostAt: 1.0, lockAt: 2.8, unlockAt: 18.5, recapAt: 20, flipAt: [24.0, 24.3, 24.6, 24.9], stringsAt: 26.5}} />
    </NightScreen>
  </Stage>
);

// "brain2" = YouPerson poses 0–6 (glance 1.5–2.1) · bed + toss 7–8 + GlitchTag (flip 8.0) 6–9 · HeadPortal in 10.5 ·
//            out (reverse) 14.5 · NeuronPath weak ×4 16.5 + fail 19.5 · MindWorld tones + tags flip 23–30
export const BrainPeoplePage: React.FC<{t: number}> = ({t}) => {
  let s: React.ReactNode;
  if (t < 6) {
    s = (
      <>
        <NightSky t={t} id="p1" /><GridFloor id="f1" t={t} />
        <YouPerson t={t} id="y1" x={230} y={930} s={0.8} />
        <YouPerson t={t} id="y2" x={500} y={930} s={0.8} sit phoneHand />
        <YouPerson t={t} id="y3" x={830} y={930} s={0.8} sit="sofa" chew={1} />
        <YouPerson t={t} id="y4" x={1130} y={930} s={0.8} facepalm />
        <YouPerson t={t} id="y5" x={1400} y={930} s={0.8} glance={keyv(t, [[1.5, 0], [2.1, 1]])} poses={[[0, 'talk'], [3, 'point']]} />
        <YouPerson t={t} id="y6" x={1680} y={930} s={0.8} walk flip />
      </>
    );
  } else if (t < 9) {
    s = (
      <>
        <NightSky t={t} id="p2" /><GridFloor id="f2" t={t} />
        <YouPerson t={t} id="bed" x={760} y={940} s={1.1} lie toss={keyv(t, [[7, 0], [8, 1]])} />
        <GlitchTag t={t} id="gt1" at={6.3} x={1450} y={330} flipAt={8.0} truthKind="battery" />
      </>
    );
  } else if (t < 16) {
    const fwd = t < 14.5;
    const A = fwd ? {at: 10.5, x: 960, y: 1000 - 330 * 1.3, r: 78 * 1.3} : {at: 14.5, x: 960, y: 1000 - 330 * 1.3, r: 78 * 1.3, reverse: true};
    const mind = (
      <>
        <MindWorld t={t} id="mw1" tone="violet" />
        <NeuronPath t={t} id="np0" at={11.6} points={[[1500, 700], [1200, 420], [800, 560], [420, 380]]} pulses={2} />
        <GlitchTag t={t} id="gt2" at={12.2} x={960} y={300} />
      </>
    );
    s = (
      <>
        <g transform={portalT(t, A)}>
          <NightSky t={t} id="p3" /><GridFloor id="f3" t={t} />
          <YouPerson t={t} id="yp" x={960} y={1000} s={1.3} pose="think" />
        </g>
        <HeadPortal t={t} id="hp" {...A}>{mind}</HeadPortal>
      </>
    );
  } else if (t < 23) {
    s = (
      <>
        <MindWorld t={t} id="mw2" tone="teal" floor />
        <NeuronPath t={t} id="np1" at={16.5} points={[[1700, 300], [1300, 200], [900, 330], [500, 260], [200, 330]]} pulses={4} weak={0.85} gap={1.1} />
        <NeuronPath t={t} id="np2" at={18.2} points={[[1700, 620], [1250, 520], [800, 640], [300, 560]]} pulses={3} fail={19.5} color="#4FE3C1" />
      </>
    );
  } else {
    const tone = t < 25 ? 'red' : t < 27 ? 'blue' : 'gold';
    s = (
      <>
        <MindWorld t={t} id={`mw-${tone}`} tone={tone} floor={t >= 27} />
        <GlitchTag t={t} id="gt3" at={23.2} x={700} y={540} flipAt={24.5} truthKind="shield" />
        <GlitchTag t={t} id="gt4" at={25.2} x={1240} y={540} text="مخي خربان؟" flipAt={26.4} truth="مو عطل" />
        <GlitchTag t={t} id="gt5" at={27.2} x={960} y={300} mini flipAt={28.4} truthKind="battery" />
      </>
    );
  }
  return <Stage bg="#0F062B"><NightScreen>{s}</NightScreen></Stage>;
};

const GATE_SIG = [
  {key: 'thread', draw: 'thread', color: '#57D9FA'}, {key: 'twitch', draw: 'twitch', color: '#B27CFF'},
  {key: 'itch', draw: 'itch', color: '#FF9A5A'}, {key: 'note', draw: 'note', color: '#FF6FB5'},
];
const GATE_CARS = [
  {key: 'red', draw: 'red-car', color: '#FF5A4E'}, {key: 'b', draw: 'dot', color: '#5AA8FF'}, {key: 'g', draw: 'dot', color: '#2BD17E'},
  {key: 'v', draw: 'dot', color: '#B27CFF'}, {key: 'w', draw: 'dot', color: '#DCE6FF'},
];
// "brain3" = SignalGate trash 0–9 (counter 1.0) · filter 9–19 (open for the red car 12.5) · guard 19–30 (alarm 22, 26)
export const BrainGatePage: React.FC<{t: number}> = ({t}) => {
  const kind = t < 9 ? 'trash' : t < 19 ? 'filter' : 'guard';
  const at = kind === 'trash' ? 0 : kind === 'filter' ? 9 : 19;
  return (
    <Stage bg="#0F062B">
      <NightScreen>
        <MindWorld t={t} id={`gm-${kind}`} tone={kind === 'guard' ? 'blue' : 'violet'} />
        <SignalGate t={t} id={`g-${kind}`} kind={kind} at={at} items={kind === 'filter' ? GATE_CARS : GATE_SIG}
          counter={kind === 'trash' ? {at: 1.0, text: 'آلاف الإشارات'} : undefined}
          openFor={kind === 'filter' ? {key: 'red', at: 12.5} : undefined} alarmAt={kind === 'guard' ? [22, 26] : undefined} alarmKey="twitch" />
      </NightScreen>
    </Stage>
  );
};

const EpScene: React.FC<{t: number; id: string; icon: string; walk?: boolean}> = ({t, id, icon, walk}) => (
  <g>
    <RoomWorld t={t} id={id} />
    <ArtIcon name={icon} s={300} x={1300} y={560} />
    <YouPerson t={t} id={id + 'y'} x={walk ? 500 + ((t * 120) % 500) : 620} y={1000} s={1.4} walk={walk} />
  </g>
);
// "brain4" = MemoryReel: episodes 0.5 · 3.0 · 5.5 · credits 7 · archive 10 (charger) · episode 13 · replay 14 · glitch 17 ·
//            projector 20–30
export const BrainReelPage: React.FC<{t: number}> = ({t}) => {
  const proj = t >= 20;
  const eps = proj
    ? [{title: 'المدرسة', at: 20.4, children: <EpScene t={t} id="e5" icon="moon" />}]
    : [
        {title: 'الصالة', at: 0.5, children: <EpScene t={t} id="e1" icon="phone-charger" />},
        {title: 'الباب', at: 3.0, children: <EpScene t={t} id="e2" icon="open-door" walk />},
        {title: 'المطبخ', at: 5.5, children: <EpScene t={t} id="e3" icon="golden-hourglass" />},
        {title: 'السوق', at: 13.0, children: <EpScene t={t} id="e4" icon="red-car" walk />},
      ];
  return (
    <Stage bg="#0F062B">
      <NightScreen>
        {!proj && <><NightSky t={t} id="rs" /><GridFloor id="rf" t={t} /></>}
        <MemoryReel t={t} id={proj ? 'mrp' : 'mr'} episodes={eps} mode={proj ? 'projector' : 'tv'} creditsAt={proj ? undefined : 7}
          archiveAt={proj ? undefined : 10} archiveItem="phone-charger" replayAt={proj ? undefined : 14} glitchAt={proj ? 24 : 17} at={proj ? 20.05 : 0.1} />
        {proj && <YouPerson t={t} id="pv" x={960} y={1180} s={1.0} lie={false} />}
      </NightScreen>
    </Stage>
  );
};
