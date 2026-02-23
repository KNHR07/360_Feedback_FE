export interface SettingsChangeEntry {
  id: string;
  timestamp: string;
  user: string;
  setting: string;
  oldValue: string;
  newValue: string;
}

const _settingsChanges: SettingsChangeEntry[] = [
  { id: 'sc1', timestamp: '2025-02-15T09:00:00Z', user: 'Super Admin', setting: 'Default anonymity', oldValue: 'TRANSPARENT', newValue: 'FULLY_ANONYMOUS' },
  { id: 'sc2', timestamp: '2025-02-01T10:00:00Z', user: 'Super Admin', setting: 'Cycle c1', oldValue: 'draft', newValue: 'active' },
];

export function getSettingsChanges(): SettingsChangeEntry[] {
  return _settingsChanges;
}

export function addSettingsChange(entry: Omit<SettingsChangeEntry, 'id' | 'timestamp'>): void {
  const id = `sc-${Date.now()}`;
  const timestamp = new Date().toISOString();
  _settingsChanges.unshift({ ...entry, id, timestamp });
}
