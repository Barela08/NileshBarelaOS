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
  const rawNavPlatform = navigator.platform || '';
  const uaDataPlatform = uaData?.platform || '';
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

  // 1. iPhone / iPod (via UA, regardless of portrait/landscape width)
  if (/iPhone|iPod/i.test(ua)) {
    return { platform: 'ios', tabletBrand: 'ipad' };
  }

  // 2. iPad (explicit iPad UA or iPadOS reporting MacIntel with multi-touch, excluding Windows touch laptops)
  const isIPad =
    /iPad/i.test(ua) ||
    (!/Windows/i.test(ua) &&
      (/Macintosh/i.test(ua) || /MacIntel/i.test(rawNavPlatform)) &&
      maxTouchPoints > 1);
  if (isIPad) {
    return { platform: 'tablet', tabletBrand: 'ipad' };
  }

  // 3. Android (distinguish Android Phone vs Android Tablet)
  if (/Android/i.test(ua) || /Android/i.test(rawNavPlatform) || /Android/i.test(uaDataPlatform)) {
    const explicitlyMobile = /Mobile/i.test(ua) || uaData?.mobile === true;
    const isTabletSize = !explicitlyMobile && (minScreenDim >= 600 || minViewport >= 600);
    if (isTabletSize) {
      return { platform: 'tablet', tabletBrand: 'android' };
    }
    return { platform: 'android', tabletBrand: 'android' };
  }

  // 4. Other explicit mobile devices
  const isTouchCapable = maxTouchPoints > 0 || 'ontouchstart' in window;
  if (/Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua) || uaData?.mobile === true) {
    return { platform: 'universal-mobile', tabletBrand: 'generic' };
  }

  // 5. Coarse-pointer touch emulation (e.g. tablet or mobile device emulation in browser DevTools)
  if (isCoarsePointer && hasNoHover) {
    if (minViewport >= 600 && vw <= 1366) {
      return { platform: 'tablet', tabletBrand: 'generic' };
    }
    if (minViewport < 600) {
      return { platform: 'universal-mobile', tabletBrand: 'generic' };
    }
  }

  // 6. Explicit User-Agent check for macOS vs Windows (takes priority over cached uaData.platform in DevTools emulation)
  if (/Macintosh|Mac OS X/i.test(ua)) {
    return { platform: 'macos', tabletBrand: 'generic' };
  }
  if (/Windows/i.test(ua)) {
    return { platform: 'windows', tabletBrand: 'generic' };
  }

  // 7. Navigator platform / Client Hints fallback when UA omits desktop OS
  const fallbackPlatform = rawNavPlatform || uaDataPlatform;
  if (/Mac|Darwin/i.test(fallbackPlatform)) {
    return { platform: 'macos', tabletBrand: 'generic' };
  }
  if (/Win/i.test(fallbackPlatform)) {
    return { platform: 'windows', tabletBrand: 'generic' };
  }

  // 8. Fallback for other touch tablets/phones if OS unknown
  if (isTouchCapable && minViewport >= 600 && vw <= 1366) {
    return { platform: 'tablet', tabletBrand: 'generic' };
  }
  if (isTouchCapable && minViewport < 600) {
    return { platform: 'universal-mobile', tabletBrand: 'generic' };
  }

  // Default desktop fallback: Windows-inspired interface
  return { platform: 'windows', tabletBrand: 'generic' };
}

export function getPlatformSnapshot(override: ExperienceOverride = 'auto'): PlatformDetectionResult {
  const hardware = detectHardwarePlatform();
  const width = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const height = typeof window !== 'undefined' ? window.innerHeight : 900;
  const maxTouchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0;

  let activePlatform: OSPlatform = override === 'auto' ? hardware.platform : override;

  // Responsive fallback when a desktop browser window is shrunk to phone width
  if (
    override === 'auto' &&
    width < 700 &&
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
