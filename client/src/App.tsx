import React, { useState, useEffect } from 'react';
import { CesiumGlobe, type CesiumGlobeHandle } from './components/CesiumGlobe/CesiumGlobe';
import { GlobeToolbar } from './components/Controls/GlobeToolbar';
import { Header } from './components/Header/Header';
import { AircraftTelemetryCard } from './components/Sidebar/AircraftTelemetryCard';
import { AircraftSearchDrawer } from './components/Sidebar/AircraftSearchDrawer';
import { SkyPreloader } from './components/Preloader/SkyPreloader';
import { useAircraftStore } from './store/aircraftStore';
import { useGlobeStore } from './store/globeStore';

declare global {
  interface Window {
    useAircraftStore?: typeof useAircraftStore;
    useGlobeStore?: typeof useGlobeStore;
  }
}

export const App: React.FC = () => {
  const [globeHandle, setGlobeHandle] = useState<CesiumGlobeHandle | null>(null);

  // Expose store for debugging & verification
  useEffect(() => {
    window.useAircraftStore = useAircraftStore;
    window.useGlobeStore = useGlobeStore;
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <SkyPreloader isGlobeReady={globeHandle !== null} />
      <CesiumGlobe onViewerReady={setGlobeHandle} />
      <Header globeHandle={globeHandle} />
      <AircraftSearchDrawer globeHandle={globeHandle} />
      <GlobeToolbar globeHandle={globeHandle} />
      <AircraftTelemetryCard globeHandle={globeHandle} />
    </div>
  );
};

export default App;
