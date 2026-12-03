// Test pages for the shared pieces of ar-weird-brain (not used by the video). Registered in the Gallery:
//   "brain"  = BrainBoard: ghost sockets 1.0 · padlock 2.8 · 4 items (title/snap/tag) 3.5–16.5 · unlock 18.5 · recap 20 ·
//              flips 24–24.6 · strings 26.5
//     node tools/still.mjs --comp Gallery --props '{"page":"brain","lang":"ar"}' --at 1.6,4.2,5.3,9.8,17,19,21.5,25.2,29
import React from 'react';
import {Stage} from '../../../kit/stage';
import {NightScreen} from '../../../kit/night';
import {BoardItem, BoardStage} from './index';

const ITEMS: BoardItem[] = [
  {n: 1, name: 'تأثير الباب', titleAt: 3.5, at: 5.0, tagAt: 6.0, icon: {src: 'ar-weird-brain/el/open-door.png'}, tone: '#FFB547', tag: 'battery'},
  {n: 2, name: 'طرف اللسان', titleAt: 7.0, at: 8.5, tagAt: 9.5, icon: {draw: 'bubble-sin'}, tone: '#4FE3C1', tag: 'battery'},
  {n: 3, name: 'الأغنية العالقة', titleAt: 10.5, at: 12.0, tagAt: 13.0, icon: {src: 'ar-weird-brain/el/headphones.png'}, tone: '#FF6FB5', tag: 'battery'},
  {n: 4, name: 'الاهتزاز الوهمي', titleAt: 14.0, at: 15.5, tagAt: 16.5, icon: {src: 'ar-weird-brain/el/smartphone.png'}, tone: '#5AA8FF', tag: 'shield'},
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
