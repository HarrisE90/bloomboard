import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <motion.div
        className="landing-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="landing-title">🌸 Bloomboard</h1>
        <p className="landing-subtitle">
          A Feminine DJ Interface + Sacred Digital Garden
        </p>
        <p className="landing-description">
          Blend audio with intuitive touch controls, journal your thoughts,
          track your moods, and watch your creativity bloom.
        </p>

        <div className="landing-actions">
          <motion.button
            className="landing-button primary"
            onClick={() => navigate('/dj')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="button-icon">🎛️</span>
            <div>
              <div className="button-title">DJ Mode</div>
              <div className="button-subtitle">Mix & create audio</div>
            </div>
          </motion.button>

          <motion.button
            className="landing-button secondary"
            onClick={() => navigate('/journal')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="button-icon">🌸</span>
            <div>
              <div className="button-title">Journal Mode</div>
              <div className="button-subtitle">Track your blooms</div>
            </div>
          </motion.button>
        </div>

        <div className="landing-features">
          <div className="feature">
            <span className="feature-icon">🎵</span>
            <span className="feature-text">Real-time Audio Effects</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📝</span>
            <span className="feature-text">Daily Journaling</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🌙</span>
            <span className="feature-text">Moon Phase Tracking</span>
          </div>
          <div className="feature">
            <span className="feature-icon">💗</span>
            <span className="feature-text">Mood Insights</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Landing;

