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
      id: crypto.randomUUID(),
      text: text.trim(),
      timestamp: Date.now(),
    };
    
    setConfessions(prev => [newConfession, ...prev]);
  };

  return { confessions, addConfession };
}
