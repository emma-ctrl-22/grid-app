import { KeyboardTypeOptions } from 'react-native';

export interface UserDevice extends DeviceUser {
  currentStatus:  'on' | 'off'|null;
}

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  createdAt: Date | null;
  phone:string|null
}

export interface SignupProfile {
  name: string;
  phone: string;
}

export interface AuthStore {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, profile: SignupProfile) => Promise<void>;
  logout: () => Promise<void>;
}

export type InputFieldProps = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardTypeOptions | 'emailOrPhone';
};

export interface HeaderProps {
  title: string;
}
export interface DeviceTabsProps {
  activeTab: ActiveTab;
  onTabPress: (tab: ActiveTab) => void;
}

export interface ManualProps {
  deviceId: string;
  setDeviceId: (id: string) => void;
  deviceFound: boolean;
  deviceStatus: boolean | null;
  newPassword: string;
  setNewPassword: (pw: string) => void;
  newName: string;
  setNewName: (name: string) => void;
  selectedIcon: string;
  setSelectedIcon: (icon: string) => void;
  onSearch: () => void;
  isSearching: boolean;
  isSearchError: boolean;
  searchError: string | null;
  onIconSelect: (icon: string) => void;
}

export interface AddDeviceFooterProps {
  onSubmit: () => void;
  isAdding: boolean;
  addError?: Error | null;
}

export interface Device {
  id: string;
  deviceId: string;
  isNew: boolean;
  ownerId: string;
  password: string;
  currentStatus:  'on' | 'off';
  lastSignalAt: Date | null;
  lastUpdated: Date | null;
  createdAt: Date;
  voltage: number;
}

export interface DeviceUser {
  id: string;
  deviceId: string;
  userId: string;
  customName: string;
  icon: string;
  addedAt: Date;
  role: string;
  selected?:boolean;
}

export interface ClaimDeviceParams {
  deviceDocId: string;
  password: string;
  ownerId: string;
}

export interface BarCodeScanEvent {
  type: string;
  data: string;
}

export type DeviceStatus = boolean | null;
export type ActiveTab = "manual" | "qr";

export interface DeviceFormData {
  deviceId: string;
  newPassword: string;
  newName: string;
  selectedIcon: string;
}

export interface QrProps {
  scanned: boolean;
  setScanned: (val: boolean) => void;
  deviceId: string;
  setDeviceId: (id: string) => void;
  newPassword: string;
  setNewPassword: (pw: string) => void;
  newName: string;
  setNewName: (name: string) => void;
  selectedIcon: string;
  setSelectedIcon: (icon: string) => void;
  deviceFound: boolean;
  deviceStatus: boolean | null;
  onBarCodeScanned: (event: { type: string; data: string }) => void;
  onIconSelect: (icon: string) => void;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  isRead: boolean;
  userId: string;
}