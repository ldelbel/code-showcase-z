import { ModalAction, ModalState } from '../../types';

export const initialState: ModalState = {
  step: 'unrevealed',
  hasGlow: false,
  startGlow: false,
  fadeOutGlow: false,
  fadeOutLoading: false,
  userArtifact: null,
};

export default function modalReducer(
  state: ModalState,
  action: ModalAction
): ModalState {
  switch (action.type) {
    case 'RESET':
      return initialState;
    case 'SET_ARTIFACT':
      return {
        ...state,
        userArtifact: action.artifact,
        hasGlow: true,
        step:
          action.artifact.status === 'completed'
            ? 'unrevealed'
            : action.artifact.status === 'revealed'
            ? action.artifact.chosenImageUrl
              ? 'revealed'
              : 'select-image'
            : 'unrevealed',
      };
    case 'REVEAL_START':
      return { ...state, step: 'loading', startGlow: true };
    case 'REVEAL_SUCCESS':
      return {
        ...state,
        userArtifact: action.artifact,
        step: 'select-image',
        fadeOutGlow: true,
      };
    case 'SELECT_IMAGE':
      return { ...state, userArtifact: action.artifact, step: 'revealed' };
    case 'FADE_GLOW':
      return { ...state, startGlow: false, fadeOutGlow: false };
    default:
      return state;
  }
}
