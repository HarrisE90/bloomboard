import { motion } from 'framer-motion';
import './JournalMode.css';

function JournalMode() {
  return (
    <motion.div
      className="journal-mode"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="mode-title">🌸 Journal Mode</h2>
      <p className="mode-description">
        Track your blooms, moods, and sacred moments
      </p>
      
      <div className="coming-soon">
        <div className="journal-preview">
          <div className="bloom-card-mock">
            <div className="bloom-header-mock"></div>
            <div className="bloom-content-mock"></div>
            <div className="bloom-tags-mock"></div>
          </div>
          <div className="bloom-card-mock">
            <div className="bloom-header-mock"></div>
            <div className="bloom-content-mock"></div>
            <div className="bloom-tags-mock"></div>
          </div>
        </div>
        <p className="coming-soon-text">
          Digital Garden Growing...
        </p>
        <p className="feature-list">
          📝 Daily Bloom Journaling<br />
          💭 Quick Whispers<br />
          🌙 Moon Phase Tracking<br />
          💗 Mood Insights<br />
          🏛️ Memory Garden Archive
        </p>
      </div>
    </motion.div>
  );
}

export default JournalMode;

