import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'hoopcraft.diagramSettings';

export type PathDisplayMode = 'full' | 'current';

export type DiagramSettings = {
  pathDisplay: PathDisplayMode;
};

export const DEFAULT_DIAGRAM_SETTINGS: DiagramSettings = {
  pathDisplay: 'full',
};

export async function loadDiagramSettings(): Promise<DiagramSettings> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return DEFAULT_DIAGRAM_SETTINGS;
  try {
    const parsed = JSON.parse(raw) as Partial<DiagramSettings>;
    return {
      pathDisplay: parsed.pathDisplay === 'current' ? 'current' : 'full',
    };
  } catch {
    return DEFAULT_DIAGRAM_SETTINGS;
  }
}

export async function saveDiagramSettings(settings: DiagramSettings): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(settings));
}
