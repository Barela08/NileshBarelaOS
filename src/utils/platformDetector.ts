import type { ExperienceOverride, OSPlatform, TabletBrand } from '../types/os';

export interface PlatformDetectionResult {
  detectedPlatform: OSPlatform;
  activePlatform: OSPlatform;
  tabletBrand: TabletBrand;
  isMobileViewport: boolean;
  isTabletViewport: boolean;
  isTouchDevice: boolean;
  viewportWidth: number;
  viewportHeight: number;
  orientation: 'portrait' | 'landscape';
  userAgentSummary: string;
}

interface NavigatorUAData {
  platform?: string;
  mobile?: boolean;
}

export function detectHardwarePlatform(): { platform: OSPlatform; tabletBrand: TabletBrand } {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { platform: 'windows', tabletBrand: 'generic' };
  }

  const ua = navigator.userAgent || '';
  const uaData = (navigator as Navigator & { userAgentData?: NavigatorUAData }).userAgentData;
  const navPlatform = uaData?.platform || navigator.platform || '';
  const maxTouchPoints = navigator.maxTouchPoints || 0;

  const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const hasNoHover = window.matchMedia?.('(hover: none)').matches ?? false;
  const minScreenDim = Math.min(
    window.screen?.width || window.innerWidth,
    window.screen?.height || window.innerHeight
  );
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const minViewport = Math.min(vw, vh);

  // 1. Detect iPhone / iPod specifically via UA (not width alone)
  if (/iPhone|iPod/i.test(ua)) {
    return { platform: 'ios', tabletBrand: 'ipad' };
  }

  // 2. Detect iPad (explicit iPad UA or iPadOS reporting MacIntel with touch points)
  const isIPad =
    /iPad/i.test(ua) ||
    ((/Mac/i.test(navPlatform) || /Macintosh/i.test(ua)) && maxTouchPoints > 1);
  if (isIPad) {
    return { platform: 'tablet', tabletBrand: 'ipad' };
  }

  // 3. Detect Android (distinguish Android Phone vs Android Tablet using UA + touch + screen dimensions)
  if (/Android/i.test(ua) || /Android/i.test(navPlatform)) {
    const explicitlyMobile = /Mobile/i.test(ua) || uaData?.mobile === true;
    const isTabletSize = !explicitlyMobile || minScreenDim >= 600 || minViewport >= 600;
    if (!explicitlyMobile && isTabletSize) {
      return { platform: 'tablet', tabletBrand: 'android' };
    }
    if (minScreenDim >= 680 && !explicitlyMobile) {
      return { platform: 'tablet', tabletBrand: 'android' };
    }
    return { platform: 'android', tabletBrand: 'android' };
  }

  // 4. Other touch-first mobile devices (do not rely on width alone)
  const isTouchCapable = maxTouchPoints > 0 || 'ontouchstart' in window;
  if (/Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua) || (uaData?.mobile === true)) {
    return { platform: 'universal-mobile', tabletBrand: 'generic' };
  }

  // 5. macOS Desktop / MacBook (fine pointer / non-touch Mac)
  if (/Mac|Darwin/i.test(navPlatform) || /Macintosh|Mac OS X/i.test(ua)) {
    return { platform: 'macos', tabletBrand: 'generic' };
  }

  // 6. Windows Desktop / Laptop (including touchscreen Windows laptops)
  if (/Win/i.test(navPlatform) || /Windows/i.test(ua)) {
    return { platform: 'windows', tabletBrand: 'generic' };
  }

  // 7. Generic Tablet detection (touch device with coarse pointer & tablet dimensions)
  if (isTouchCapable && (isCoarsePointer || hasNoHover) && minViewport >= 600 && vw < 1280) {
    return { platform: 'tablet', tabletBrand: 'generic' };
  }
  if (isTouchCapable && isCoarsePointer && minViewport < 600) {
    return { platform: 'universal-mobile', tabletBrand: 'generic' };
  }

  return { platform: 'windows', tabletBrand: 'generic' };
}

export function getPlatformSnapshot(override: ExperienceOverride = 'auto'): PlatformDetectionResult {
  const hardware = detectHardwarePlatform();
  const width = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const height = typeof window !== 'undefined' ? window.innerHeight : 900;
  const maxTouchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0;

  let activePlatform: OSPlatform = override === 'auto' ? hardware.platform : override;

  // If a desktop user narrows browser window below 640px in Auto mode, avoid squishing a full desktop
  if (
    override === 'auto' &&
    width < 640 &&
    (hardware.platform === 'windows' || hardware.platform === 'macos')
  ) {
    activePlatform = 'universal-mobile';
  }

  const isMobileShell =
    activePlatform === 'ios' ||
    activePlatform === 'android' ||
    activePlatform === 'universal-mobile';
  const isTabletShell = activePlatform === 'tablet';

  return {
    detectedPlatform: hardware.platform,
    activePlatform,
    tabletBrand: hardware.tabletBrand,
    isMobileViewport: isMobileShell,
    isTabletViewport: isTabletShell,
    isTouchDevice:
      maxTouchPoints > 0 || (typeof window !== 'undefined' && 'ontouchstart' in window),
    viewportWidth: width,
    viewportHeight: height,
    orientation: width >= height ? 'landscape' : 'portrait',
    userAgentSummary: typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown',
  };
}

export function getPlatformLabel(platform: OSPlatform, tabletBrand: TabletBrand = 'generic'): string {
  switch (platform) {
    case 'windows':
      return 'Windows Desktop';
    case 'macos':
      return 'macOS Desktop';
    case 'ios':
      return 'iOS (iPhone)';
    case 'android':
      return 'Android Phone';
    case 'tablet':
      return tabletBrand === 'ipad'
        ? 'iPadOS Tablet'
        : tabletBrand === 'android'
          ? 'Android Tablet'
          : 'Tablet OS';
    case 'universal-mobile':
      return 'Mobile OS';
  }
}
