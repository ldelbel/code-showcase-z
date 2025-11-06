import {
  useFetchAstrologyData,
  useFetchConcepts,
  useFetchUserConcepts,
  useUserProducts,
} from '@/api/hooks';
import { useFetchCosmicMirror } from '@/api/hooks/artifacts';
import { astrologyDataMock } from '@/pages/MainLayout/pages/Dashboard/mock';
import { mockConceptsWithComposition } from '@/pages/mock';
import { useUserStore } from '@/store/useStore';
import { useEffect, useState } from 'react';

const useDashboardData = () => {
  const { astrologyData, concepts, userArtifacts, setConcepts } =
    useUserStore();
  const { refetch: refetchAstrology } = useFetchAstrologyData();
  const { refetch: refetchUserConcepts } = useFetchUserConcepts();
  const { refetch: refetchConcepts } = useFetchConcepts();
  const { refetch: refetchCosmicMirror } = useFetchCosmicMirror();
  const { refetch: refetchUserProducts } = useUserProducts();

  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAllData = async () => {
      setIsLoading(true);
      try {
        const results = await Promise.allSettled([
          refetchAstrology(),
          refetchUserConcepts(),
          refetchConcepts(),
          refetchCosmicMirror(),
          refetchUserProducts(),
        ]);

        if (results[0].status === 'rejected') {
          console.error('Error fetching Astrology Data:', results[0].reason);
          useUserStore.getState().setAstrologyData(astrologyDataMock);
        }

        if (results[1].status === 'rejected') {
          console.error('Error fetching User Concepts:', results[1].reason);
        }

        if (results[2].status === 'rejected') {
          console.error('Error fetching Concepts:', results[2].reason);
          if (concepts.length === 0) {
            setConcepts(mockConceptsWithComposition);
          }
        }

        if (results[3].status === 'rejected') {
          console.error('Error fetching Cosmic Mirror:', results[3].reason);
        }

        if (results[4].status === 'rejected') {
          console.error('Error fetching User Products:', results[4].reason);
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setIsLoaded(true);
        setIsLoading(false);
      }
    };

    loadAllData();
  }, [
    refetchAstrology,
    refetchUserConcepts,
    refetchConcepts,
    refetchCosmicMirror,
    refetchUserProducts,
    concepts.length,
    setConcepts,
  ]);

  return { isLoaded, isLoading, astrologyData, concepts, userArtifacts };
};

export default useDashboardData;
