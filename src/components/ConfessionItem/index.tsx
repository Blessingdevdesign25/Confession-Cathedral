import React, { memo } from 'react';
import { Confession } from '../../hooks/useConfessions';
import styles from './ConfessionItem.module.css';

interface ConfessionItemProps {
  confession: Confession;
}

const ConfessionItem = memo(function ConfessionItem({ confession }: ConfessionItemProps) {
  const date = new Date(confession.timestamp);
  const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateString = date.toLocaleDateString();

  return (
    <div className={`${styles.item} fade-in`}>
      <p className={styles.text}>{confession.text}</p>
      <div className={styles.meta}>
        <time dateTime={date.toISOString()}>{dateString} • {timeString}</time>
      </div>
    </div>
  );
});

export default ConfessionItem;
