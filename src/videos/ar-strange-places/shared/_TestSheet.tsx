// Test pages for the shared pieces of ar-strange-places (not used by the video). Registered in the Gallery:
//   "strange"  = GlobeBoard (4 stations + routes + rule chips, the «؟» at Point Nemo, recap, pull-up):
//     node tools/still.mjs --comp Gallery --props '{"page":"strange","lang":"ar"}' --at 1.2,2.6,6.6,11.2,16.4,20.6,24,28.4
//   "strange2" = RuleTablet · EarthSlice ×4 · WhaleSkeleton · DragonTree (see the page comment) · "strange3" = NemoPoint
import React from 'react';
import {Stage} from '../../../kit/stage';
import {GridFloor, NightScreen, NightSky} from '../../../kit/night';
import {moveTo} from '../../../kit/night-scenes';
import {DragonTree, EarthSlice, GlobeScene, GlobeStation, NemoPoint, PLACE_ICONS, RuleTablet, WhaleSkeleton} from './index';

const ST: GlobeStation[] = [
  {id: 'sa', lon: 45.0, lat: 24.9, name: 'السعودية', at: 2.0, icon: {draw: PLACE_ICONS.crater}, rule: {at: 3.0}},
  {id: 'tm', lon: 58.44, lat: 40.25, name: 'تركمانستان', at: 6.0, icon: {draw: PLACE_ICONS.fire}, rule: {at: 7.0}, routeFrom: 'sa'},
  {id: 'tz', lon: 36.05, lat: -2.42, name: 'تنزانيا', at: 10.5, icon: {draw: PLACE_ICONS.flamingo}, rule: {at: 11.5}, routeFrom: 'tm'},
  {id: 'ye', lon: 53.9, lat: 12.5, name: 'سقطرى', at: 15.0, icon: {draw: PLACE_ICONS.tree}, rule: {at: 16.0}, routeFrom: 'tz'},
];

export const StrangeGlobePage: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#0F062B">
    <NightScreen>
      <GlobeScene t={t} id="gtest" stations={ST} at={0.1}
        focus={[{at: 0.4, id: 'sa'}, {at: 4.0, id: 'tm'}, {at: 8.5, id: 'tz'}, {at: 13.0, id: 'ye'}, {at: 18.0, lon: -123.39, lat: -48.88}]}
        mystery={{lon: -123.39, lat: -48.88, at: 1.0, revealAt: 19.8}} recapAt={21.5} recapDur={5.5} pullUp={{at: 27.6, dur: 2.0}} />
    </NightScreen>
  </Stage>
);

// "strange2": RuleTablet 0–6 · EarthSlice Wahbah 6–12 · Darvaza 12–16 · sea 16–18 · erode 18–20.5 · whale 20.5–25.5 · tree 25.5–30
export const StrangeMiscPage: React.FC<{t: number}> = ({t}) => {
  let s: React.ReactNode;
  if (t < 6) {
    s = (
      <>
        <NightSky t={t} id="s1" /><GridFloor id="f1" t={t} />
        <RuleTablet t={t} id="rt" x={960} y={520} at={0.2} text="كم أسبوع" truth="أكثر من 50 سنة" crackAt={2.0} flipAt={3.0} flyTo={{x: 1560, y: 240, at: 4.6, s: 0.14}} />
      </>
    );
  } else if (t < 12) {
    s = (<><NightSky t={t} id="s2" /><EarthSlice t={t} id="es1" at={6.1} water={{at: 6.6}} magma={{at: 7.2}} blast={{at: 9.6}} crater={{at: 10.6}} /></>);
  } else if (t < 16) {
    s = (<><NightSky t={t} id="s3" /><EarthSlice t={t} id="es2" at={12.05} gas={{at: 12.3}} collapse={{at: 12.9, rigX: 0.5}} fire={{at: 14.2}} /></>);
  } else if (t < 18) {
    s = (<><NightSky t={t} id="s4" /><EarthSlice t={t} id="es3" at={16.05} sea={{at: 16.3}}><WhaleSkeleton t={t} id="wsea" x={960} y={330} s={0.4} flesh={{at: 16.3, to: 16.4}} swim /></EarthSlice></>);
  } else if (t < 20.5) {
    s = (<><NightSky t={t} id="s5" /><EarthSlice t={t} id="es4" at={18.05} erode={{at: 18.4, dur: 1.6}} /></>);
  } else if (t < 25.5) {
    s = (
      <>
        <NightSky t={t} id="s6" /><GridFloor id="f6" t={t} />
        <WhaleSkeleton t={t} id="wh" x={960} y={600} s={1.1} at={20.6} legsAt={21.6} measure={{at: 22.4, label: 'الطول'}} flesh={{at: 23.4, to: 24.4}} />
      </>
    );
  } else {
    s = (
      <>
        <NightSky t={t} id="s7" /><GridFloor id="f7" t={t} />
        <DragonTree t={t} id="dt" x={960} y={860} h={700} at={25.6} grow cutAt={26.4} bleed={{at: 26.6, dur: 1.4}} fade={{at: 29.75}} />
      </>
    );
  }
  return <Stage bg="#0F062B"><NightScreen>{s}</NightScreen></Stage>;
};

// "strange3": NemoPoint — zoom out + rings 0–4 · distance 4.5 · up 5.5 · ISS 7–11 · falls 11–13 · depth 14
export const StrangeNemoPage: React.FC<{t: number}> = ({t}) => (
  <Stage bg="#041638">
    <NightScreen>
      <NemoPoint t={t} id="nemo" at={0.2} scale={moveTo(t, 1.0, 1, 0.09, 2.5)} rings={{at: 2.0, dur: 2}}
        distance={{at: 4.5, label: '2688 كيلو'}} up={{at: 5.5, label: '400 كيلو'}} iss={{at: 7, dur: 4}}
        fall={[{at: 11}, {at: 11.6}]} depth={{at: 14, label: '4 كيلو'}} />
    </NightScreen>
  </Stage>
);
