import { UserArtifact } from '@/types';

export interface UserArtifactModalProps {
  isOpen: boolean;
  onClose: () => void;
  artifactName: string;
  userArtifacts: UserArtifact[];
}

export type Step = 'unrevealed' | 'loading' | 'select-image' | 'revealed';

export interface ModalState {
  step: Step;
  hasGlow: boolean;
  startGlow: boolean;
  fadeOutGlow: boolean;
  fadeOutLoading: boolean;
  userArtifact: UserArtifact | null;
}

export type ModalAction =
  | { type: 'RESET' }
  | { type: 'SET_ARTIFACT'; artifact: UserArtifact }
  | { type: 'REVEAL_START' }
  | { type: 'REVEAL_SUCCESS'; artifact: UserArtifact }
  | { type: 'SELECT_IMAGE'; artifact: UserArtifact }
  | { type: 'FADE_GLOW' };
