import { ModalProvider } from '@/context/ModalContext';
import useDashboardData from '@/hooks/useDashboardData';
import { useModal } from '@/hooks/useModal';
import CommercialArtifactModal from '@/shared/ArtifactModal/CommercialArtifactModal';
import UserArtifactModal from '@/shared/ArtifactModal/UserArtifactModal';
import LoadingSpinner from '@/shared/LoadingSpinner';
import { useUserStore } from '@/store/useStore';
import { useEffect, useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import Artifacts from './content/Artifacts';
import AstroOverview from './content/Astro';
import Concepts from './content/Concepts';
import Home from './content/Home';
import { CompositionItem } from './content/types';

const DashboardContent = () => {
  const { isLoaded, astrologyData, concepts, userArtifacts } =
    useDashboardData();
  const { setConcepts } = useUserStore();

  const { modalState, closeUserArtifactModal, closeCommercialArtifactModal } =
    useModal();

  useEffect(() => {
    if (
      isLoaded &&
      concepts.length > 0 &&
      astrologyData?.natalChart?.placements
    ) {
      const updatedConcepts = concepts.map((concept) => {
        const composition = concept.placements.map((planet) => {
          const placement = astrologyData.natalChart.placements.find(
            (p) => p.name === planet
          );
          return {
            placement: planet,
            sign: placement?.sign || 'unknown',
          } as CompositionItem;
        });
        return { ...concept, composition };
      });

      const hasCompositionChanged = concepts.some((concept, index) => {
        const newComposition = updatedConcepts[index].composition;
        const oldComposition = concept.composition || [];
        return (
          JSON.stringify(newComposition) !== JSON.stringify(oldComposition)
        );
      });

      if (hasCompositionChanged && updatedConcepts.length > 0) {
        setConcepts(updatedConcepts);
      }
    }
  }, [isLoaded, astrologyData, concepts, setConcepts]);

  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'astro':
        return <AstroOverview />;
      case 'concepts':
        return <Concepts />;
      case 'artifacts':
        return <Artifacts />;
      case 'home':
      default:
        return <Home setActiveSection={setActiveSection} />;
    }
  };

  if (!isLoaded) {
    return (
      <div className="h-[calc(100vh-80px)] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <DashboardHeader active={activeSection} setActive={setActiveSection} />
      <div
        className="flex-1 overflow-y-auto"
        style={{
          boxShadow: `
            inset 0px 5px 10px 0px #00000080,
            0px 4px 4px 0px #00000040,
            0px 4px 4px 0px #00000040
          `,
        }}
      >
        {renderSection()}
      </div>

      <UserArtifactModal
        isOpen={modalState.userArtifactModal.isOpen}
        onClose={closeUserArtifactModal}
        artifactName={
          modalState.userArtifactModal.artifactName || 'cosmic-mirror'
        }
        userArtifacts={userArtifacts}
      />
      <CommercialArtifactModal
        isOpen={modalState.commercialArtifactModal.isOpen}
        hasGlow={modalState.commercialArtifactModal.hasGlow}
        handleClose={closeCommercialArtifactModal}
      />
    </div>
  );
};

const Dashboard = () => {
  return (
    <ModalProvider>
      <DashboardContent />
    </ModalProvider>
  );
};

export default Dashboard;
