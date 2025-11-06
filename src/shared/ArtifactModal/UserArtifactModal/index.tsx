import {
  useRevealArtifact,
  useSelectArtifactImage,
} from '@/api/hooks/artifacts';
import Modal from '@/shared/Modal';
import { useEffect, useMemo, useReducer } from 'react';
import { UserArtifactModalProps } from '../types';
import ArtifactLoading from './ArtifactLoading';
import RevealedArtifact from './RevealedArtifact';
import SelectArtifactImageStep from './SelectArtifactImageStep';
import UnrevealedArtifact from './UnrevealedArtifact';
import modalReducer, { initialState } from './reducer';

const UserArtifactModal = ({
  isOpen,
  onClose,
  artifactName,
  userArtifacts,
}: UserArtifactModalProps) => {
  const [state, dispatch] = useReducer(modalReducer, initialState);
  const {
    step,
    hasGlow,
    startGlow,
    fadeOutGlow,
    fadeOutLoading,
    userArtifact,
  } = state;

  const { mutate: revealArtifact, isPending: isRevealing } =
    useRevealArtifact(artifactName);
  const { mutate: selectImage } = useSelectArtifactImage(artifactName);

  const existingArtifact = useMemo(
    () => userArtifacts?.find((a) => a.artifactName === artifactName),
    [userArtifacts, artifactName]
  );

  useEffect(() => {
    if (!isOpen) {
      dispatch({ type: 'RESET' });
      return;
    }
    if (existingArtifact) {
      dispatch({ type: 'SET_ARTIFACT', artifact: existingArtifact });
    }
  }, [isOpen, existingArtifact]);

  const handleReveal = () => {
    dispatch({ type: 'REVEAL_START' });

    revealArtifact(undefined, {
      onSuccess: (updatedArtifact) => {
        setTimeout(() => {
          dispatch({ type: 'REVEAL_SUCCESS', artifact: updatedArtifact });
          setTimeout(() => dispatch({ type: 'FADE_GLOW' }), 1000);
        }, 3000);
      },
      onError: () => dispatch({ type: 'RESET' }),
    });
  };

  const handleImageSelect = (imageUrl: string) => {
    selectImage(imageUrl, {
      onSuccess: (updatedArtifact) =>
        dispatch({ type: 'SELECT_IMAGE', artifact: updatedArtifact }),
    });
  };

  const handleClose = () => {
    if (step === 'loading' || isRevealing) return;
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      hasGlow={hasGlow}
      onClose={handleClose}
      startGlow={startGlow}
      fadeOutGlow={fadeOutGlow}
    >
      <div className="h-[calc(100dvh-40px)] -m-4 relative overflow-hidden">
        <div className="h-full w-full md:pt-3">
          {
            {
              unrevealed: (
                <UnrevealedArtifact
                  artifactName={artifactName}
                  onReveal={handleReveal}
                />
              ),
              loading: <ArtifactLoading fadeOut={fadeOutLoading} />,
              'select-image': userArtifact && (
                <SelectArtifactImageStep
                  userArtifact={userArtifact}
                  onSelect={handleImageSelect}
                />
              ),
              revealed: userArtifact && (
                <RevealedArtifact
                  userArtifact={userArtifact}
                  onClose={handleClose}
                />
              ),
            }[step]
          }
        </div>
      </div>
    </Modal>
  );
};

export default UserArtifactModal;
