export type OSPlatform =
  | 'windows'
  | 'macos'
  | 'ios'
  | 'android'
  | 'tablet'
  | 'universal-mobile';

export type TabletBrand = 'ipad' | 'android' | 'generic';

export type ExperienceOverride = 'auto' | OSPlatform;

export type ThemeMode = 'dark' | 'light';

export type AccentId = 'emerald' | 'cyan' | 'lime' | 'teal';

export type WallpaperId = 'emerald-horizon' | 'mobile-canopy' | 'obsidian-grid' | 'pine-aurora';

export type AnimationIntensity = 'full' | 'reduced' | 'off';

export type AppId =
  | 'about'
  | 'projects'
  | 'hackifypro'
  | 'skills'
  | 'resume'
  | 'contact'
  | 'terminal'
  | 'explorer'
  | 'browser'
  | 'settings'
  | 'theme'
  | 'sysinfo'
  | 'gallery'
  | 'trash';

export interface AppDefinition {
  id: AppId;
  title: string;
  shortTitle: string;
  description: string;
  category: 'profile' | 'work' | 'system' | 'utilities';
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  pinOnDesktop?: boolean;
  pinOnDock?: boolean;
  accentColor: string;
}

export type WindowSnap = 'none' | 'left' | 'right';

export interface WindowState {
  id: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  snap: WindowSnap;
  payload?: Record<string, string>;
}

export interface OSNotification {
  id: string;
  appId?: AppId;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
}

export interface ThemePreferences {
  mode: ThemeMode;
  accent: AccentId;
  desktopWallpaper: WallpaperId;
  mobileWallpaper: WallpaperId;
  soundEnabled: boolean;
  animationIntensity: AnimationIntensity;
  experienceOverride: ExperienceOverride;
  skipBootAnimation: boolean;
}

export type ProjectStatus = 'Active Repository' | 'Prototype' | 'Experiment' | 'Concept';

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  editableNote?: string;
}

export interface VirtualFile {
  id: string;
  name: string;
  folder: 'Desktop' | 'Documents' | 'Projects' | 'HackifyPro' | 'System';
  kind: 'app' | 'document' | 'link' | 'folder';
  appId?: AppId;
  url?: string;
  sizeLabel: string;
  modifiedLabel: string;
  summary: string;
}

export interface TrashItem {
  id: string;
  name: string;
  originalFolder: 'Documents' | 'Projects' | 'System';
  kind: string;
  deletedAt: string;
  sizeLabel: string;
  contentPreview: string;
}
