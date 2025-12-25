import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Music, 
  Zap, 
  Activity, 
  Settings, 
  X, 
  ChevronRight,
  ChevronDown,
  Check,
  Sparkles,
  Radio,
  Moon
} from 'lucide-react';

export function MenuOverlay({ isOpen, onClose, onOpenSampleLibrary, onOpenSettings, onShowToast }) {
  const [expandedPresets, setExpandedPresets] = useState(false);
  const [activePreset, setActivePreset] = useState(null);

  const presets = [
    { id: 'soft', name: 'Soft & Dreamy', icon: Sparkles },
    { id: 'punchy', name: 'Punchy Club', icon: Radio },
    { id: 'ethereal', name: 'Ethereal Ambient', icon: Moon },
  ];

  const handlePresetSelect = (preset) => {
    setActivePreset(preset.id);
    if (onShowToast) {
      onShowToast(`Preset '${preset.name}' applied`, Zap);
    }
    // Here you would apply the preset values
    setTimeout(() => onClose(), 300);
  };

  const handleMenuItemClick = (action) => {
    switch (action) {
      case 'sampleLibrary':
        onOpenSampleLibrary();
        onClose();
        break;
      case 'settings':
        onOpenSettings();
        onClose();
        break;
      case 'trackDetails':
        console.log('Open Track Details');
        onClose();
        break;
      default:
        break;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Overlay Background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 z-40 rounded-3xl overflow-hidden"
          />

          {/* Menu Card */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="absolute bottom-0 left-0 right-0 mx-auto bg-white rounded-t-3xl shadow-2xl z-50 flex flex-col"
            style={{ 
              width: '85%',
              maxHeight: '70%',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 flex-shrink-0">
              <h3 className="text-lg font-semibold text-gray-800">Menu</h3>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-600" />
              </motion.button>
            </div>

            {/* Menu Items */}
            <div className="overflow-y-auto flex-1">
              {/* Sample Library */}
              <MenuItem
                icon={Music}
                label="Sample Library"
                onClick={() => handleMenuItemClick('sampleLibrary')}
              />

              {/* Quick Presets */}
              <MenuItem
                icon={Zap}
                label="Quick Presets"
                hasSubmenu
                isExpanded={expandedPresets}
                onClick={() => setExpandedPresets(!expandedPresets)}
              />

              {/* Quick Presets Sub-menu */}
              <AnimatePresence>
                {expandedPresets && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="bg-gray-50 overflow-hidden"
                  >
                    {presets.map((preset) => (
                      <SubMenuItem
                        key={preset.id}
                        icon={preset.icon}
                        label={preset.name}
                        isActive={activePreset === preset.id}
                        onClick={() => handlePresetSelect(preset)}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Track Details */}
              <MenuItem
                icon={Activity}
                label="Track Details"
                onClick={() => handleMenuItemClick('trackDetails')}
              />

              {/* Settings */}
              <MenuItem
                icon={Settings}
                label="Settings"
                onClick={() => handleMenuItemClick('settings')}
              />

              {/* Close Menu */}
              <MenuItem
                icon={X}
                label="Close Menu"
                onClick={onClose}
                variant="close"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function MenuItem({ icon: Icon, label, onClick, hasSubmenu, isExpanded, variant }) {
  const handleClick = (e) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <motion.button
      whileHover={{ backgroundColor: variant === 'close' ? '#FEE2E2' : '#FCE7F3' }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={`w-full h-[60px] flex items-center gap-4 px-5 border-b border-gray-100 transition-colors ${
        variant === 'close' ? 'text-red-600' : 'text-gray-800'
      }`}
    >
      <Icon className="w-6 h-6 flex-shrink-0" strokeWidth={2} />
      <span className="flex-1 text-left text-base font-medium">{label}</span>
      {hasSubmenu && (
        <motion.div
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </motion.div>
      )}
    </motion.button>
  );
}

function SubMenuItem({ icon: Icon, label, isActive, onClick }) {
  const handleClick = (e) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <motion.button
      whileHover={{ backgroundColor: '#F3F4F6' }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className="w-full h-[50px] flex items-center gap-3 pl-16 pr-5 transition-colors text-gray-700"
    >
      <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
      <span className="flex-1 text-left text-sm font-medium">{label}</span>
      {isActive && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <Check className="w-5 h-5 text-[#F4C2D3]" strokeWidth={2.5} />
        </motion.div>
      )}
    </motion.button>
  );
}

