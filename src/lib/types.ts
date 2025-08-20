export interface Core {
  id: string;
  name: string;
  isConnected: boolean;
  signal: number;
  batteryLevel: number;
}

export interface Accessory {
  id: string;
  name: string;
  type: 'light' | 'fan' | 'lock' | 'thermostat' | 'bell' | 'speed' | 'range' | 'battery';
  isActive: boolean;
  value?: number;
  batteryLevel: number | null;
  [key: string]: unknown;
}

export interface AppState {
  isFirstVisit: boolean;
  connectedCores: Core[];
  accessories: Accessory[];
}
