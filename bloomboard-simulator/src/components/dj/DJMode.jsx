import { motion } from 'framer-motion';
import './DJMode.css';

function DJMode() {
  return (
    <motion.div
      className="dj-mode"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="mode-title">🎛️ DJ Mode</h2>
      <p className="mode-description">
        Mix audio, apply effects, and create beautiful soundscapes
      </p>
      
      <div className="coming-soon">
        <div className="petal-preview">
          <div className="petal-mock"></div>
          <div className="petal-mock"></div>
          <div className="petal-mock"></div>
          <div className="petal-mock"></div>
        </div>
        <p className="coming-soon-text">
          Petal Pads Coming Soon...
        </p>
        <p className="feature-list">
          ✨ 4 Pressure-Sensitive Petal Pads<br />
          🎵 Real-time Audio Effects<br />
          🔄 Loop Creation<br />
          🎤 Voice Recording<br />
          💾 Sample Library
        </p>
      </div>
    </motion.div>
  );
}

export default DJMode;

