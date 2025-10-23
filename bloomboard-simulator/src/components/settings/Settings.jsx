import { motion } from 'framer-motion';
import './Settings.css';

function Settings() {
  return (
    <motion.div
      className="settings"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="mode-title">⚙️ Settings</h2>
      <p className="mode-description">
        Configure your Bloomboard experience
      </p>
      
      <div className="settings-content">
        <div className="settings-section">
          <h3 className="section-title">Audio Settings</h3>
          <p className="section-description">Configure audio quality and latency</p>
        </div>
        
        <div className="settings-section">
          <h3 className="section-title">Journal Settings</h3>
          <p className="section-description">Manage privacy and backup preferences</p>
        </div>
        
        <div className="settings-section">
          <h3 className="section-title">Appearance</h3>
          <p className="section-description">Customize theme and animations</p>
        </div>
        
        <div className="settings-section">
          <h3 className="section-title">Notifications</h3>
          <p className="section-description">Set up reminders and alerts</p>
        </div>
      </div>
    </motion.div>
  );
}

export default Settings;

