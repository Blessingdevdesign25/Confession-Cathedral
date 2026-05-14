import { Confession } from '../../hooks/useConfessions';
import ConfessionItem from '../ConfessionItem';
import styles from './ConfessionFeed.module.css';

interface ConfessionFeedProps {
  confessions: Confession[];
}

export default function ConfessionFeed({ confessions }: ConfessionFeedProps) {
  if (confessions.length === 0) {
    return (
      <div className={styles.empty}>
        <p>The wall is bare. Speak.</p>
      </div>
    );
  }

  return (
    <div className={styles.feed}>
      {confessions.map((confession) => (
        <ConfessionItem key={confession.id} confession={confession} />
      ))}
    </div>
  );
}
