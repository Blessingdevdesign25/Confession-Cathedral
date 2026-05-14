import React from 'react';
import { useCharacterCount } from '../../hooks/useCharacterCount';
import styles from './ConfessionForm.module.css';

interface ConfessionFormProps {
  onSubmit: (text: string) => void;
}

export default function ConfessionForm({ onSubmit }: ConfessionFormProps) {
  const { text, setText, isOverLimit, charsRemaining } = useCharacterCount();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isOverLimit) return;
    onSubmit(text);
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <textarea
        className={`${styles.textarea} ${isOverLimit ? styles.errorBorder : ''}`}
        placeholder="Drop your truth here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className={styles.footer}>
        <span 
          className={`${styles.counter} ${charsRemaining < 0 ? styles.error : ''}`}
          aria-live="polite"
        >
          {charsRemaining}
        </span>
        <button 
          type="submit" 
          className={styles.submitBtn}
          disabled={!text.trim() || isOverLimit}
        >
          Confess
        </button>
      </div>
    </form>
  );
}
