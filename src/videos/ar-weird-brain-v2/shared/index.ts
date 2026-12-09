// Shared pieces of ar-weird-brain (night look) — see each file's header for props + origin. Test page: Gallery "brain".
export {BrainBoard, BoardStage, brainCamT, socketXY} from './BrainBoard';
export type {BrainBoardProps, BoardItem, BoardFocus} from './BrainBoard';
export {GlitchTag} from './GlitchTag';
export type {GlitchTagProps, TruthKind} from './GlitchTag';
export {ArtIcon, BRAIN_ICONS, BubbleSin, drawBrain} from './icons';
export type {IconSpec} from './icons';
export {YouPerson, HeadPortal, portalT, portalState} from './YouPerson';
export type {YouPersonProps, YouPose, PortalArgs} from './YouPerson';
export {MindWorld, NeuronPath, smoothD} from './MindWorld';
export type {MindTone, NeuronPathProps} from './MindWorld';
export {SignalGate, CHIP_ICONS} from './SignalGate';
export type {SignalGateProps, GateItem} from './SignalGate';
export {MemoryReel} from './MemoryReel';
export type {MemoryReelProps, Episode} from './MemoryReel';
