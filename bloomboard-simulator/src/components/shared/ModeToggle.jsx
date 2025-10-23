import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import './ModeToggle.css';

function ModeToggle() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentMode, setCurrentMode] = useState('dj');

  useEffect(() => {
    if (location.pathname.includes('journal')) {
      setCurrentMode('journal');
    } else if (location.pathname.includes('dj')) {
      setCurrentMode('dj');
    }
  }, [location]);

  const handleModeChange = (mode) => {
    setCurrentMode(mode);
    navigate(`/${mode}`);
  };

  return (
    <div className="mode-toggle">
      <motion.div
        className="mode-indicator"
        animate={{ x: currentMode === 'dj' ? 0 : '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />
      <button
        className={`mode-button ${currentMode === 'dj' ? 'active' : ''}`}
        onClick={() => handleModeChange('dj')}
      >
        🎛️ DJ
      </button>
      <button
        className={`mode-button ${currentMode === 'journal' ? 'active' : ''}`}
        onClick={() => handleModeChange('journal')}
      >
        🌸 Journal
      </button>
    </div>
  );
}

export default ModeToggle;

