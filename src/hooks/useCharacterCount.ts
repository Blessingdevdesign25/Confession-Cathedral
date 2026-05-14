import { useState } from 'react';

export function useCharacterCount(initialText: string = '', limit: number = 280) {
  const [text, setText] = useState(initialText);
  
  const isOverLimit = text.length > limit;
  const charsRemaining = limit - text.length;
  
  return { text, setText, isOverLimit, charsRemaining, limit };
}
