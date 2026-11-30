import React from 'react';
import { AnimatePresence } from 'motion/react';
import { OSProvider, useOS } from './context/OSContext';
import { BootScreen } from './components/BootScreen';
import { LockScreen } from './components/LockScreen';
import { SpotlightModal } from './components/SpotlightModal';
import { WindowsShell } from './shells/WindowsShell';
import { MacOSShell } from './shells/MacOSShell';
import { IOSShell } from './shells/IOSShell';
import { AndroidShell } from './shells/AndroidShell';
import { TabletShell } from './shells/TabletShell';
import { UniversalMobileShell } from './shells/UniversalMobileShell';

const OSShellRouter: React.FC = () => {
  const { platform, bootPhase } = useOS();

  const renderShell = () => {
    switch (platform.activePlatform) {
      case 'macos':
        return <MacOSShell />;
      case 'ios':
        return <IOSShell />;
      case 'android':
        return <AndroidShell />;
      case 'tablet':
        return <TabletShell />;
      case 'universal-mobile':
        return <UniversalMobileShell />;
      case 'windows':
      default:
        return <WindowsShell />;
    }
  };

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden">
      {renderShell()}
      <SpotlightModal />
      <AnimatePresence>
        {bootPhase === 'booting' && <BootScreen key="boot" />}
        {bootPhase === 'locked' && <LockScreen key="lock" />}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <OSProvider>
      <OSShellRouter />
    </OSProvider>
  );
}
