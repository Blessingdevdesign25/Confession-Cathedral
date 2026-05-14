import { useState } from 'react';
import { isValidConfession } from '../utils/validation';

export interface Confession {
  id: string;
  text: string;
  timestamp: number;
}

export function useConfessions() {
  const [confessions, setConfessions] = useState<Confession[]>([]);

  const addConfession = (text: string) => {
    if (!isValidConfession(text)) return;
    
    const newConfession: Confession = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      text: text.trim(),
      timestamp: Date.now(),
    };
    
    setConfessions(prev => [newConfession, ...prev]);
  };

  return { confessions, addConfession };
}
