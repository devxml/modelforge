// frontend/hooks/useCharacterState.ts
'use client';

import { useState, useEffect } from 'react';
import { characterAPI } from '@/lib/api';
import type { Character } from '@/types';

interface CharacterState {
  hasCharacter: boolean;
  character: Character | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useCharacterState = (): CharacterState => {
  const [hasCharacter, setHasCharacter] = useState(false);
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCharacter = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await characterAPI.getMyCharacter();
      setHasCharacter(true);
      setCharacter(response.data.character);
    } catch (err: unknown) {
      const e = err as { response?: { status?: number } };
      if (e.response?.status === 404) {
        setHasCharacter(false);
        setCharacter(null);
      } else {
        setError('Failed to fetch character data');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCharacter();
  }, []);

  return { hasCharacter, character, loading, error, refetch: fetchCharacter };
};
