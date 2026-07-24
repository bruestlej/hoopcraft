import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_DIAGRAM_SETTINGS,
  loadDiagramSettings,
  saveDiagramSettings,
  type DiagramSettings,
  type PathDisplayMode,
} from '../lib/diagramSettings';

type DiagramSettingsContextValue = {
  ready: boolean;
  settings: DiagramSettings;
  setPathDisplay: (mode: PathDisplayMode) => Promise<void>;
};

const DiagramSettingsContext = createContext<DiagramSettingsContextValue | null>(null);

export function DiagramSettingsProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<DiagramSettings>(DEFAULT_DIAGRAM_SETTINGS);

  useEffect(() => {
    loadDiagramSettings().then((loaded) => {
      setSettings(loaded);
      setReady(true);
    });
  }, []);

  const setPathDisplay = useCallback(async (mode: PathDisplayMode) => {
    const next = { pathDisplay: mode };
    setSettings(next);
    await saveDiagramSettings(next);
  }, []);

  const value = useMemo(
    () => ({ ready, settings, setPathDisplay }),
    [ready, settings, setPathDisplay],
  );

  return (
    <DiagramSettingsContext.Provider value={value}>{children}</DiagramSettingsContext.Provider>
  );
}

export function useDiagramSettings() {
  const ctx = useContext(DiagramSettingsContext);
  if (!ctx) {
    throw new Error('useDiagramSettings must be used within DiagramSettingsProvider');
  }
  return ctx;
}
