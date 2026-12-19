declare const __BUILD_NUMBER__: string | undefined;

export const APP_VERSION = '1.1.0';
export const BUILD_NUMBER =
  typeof __BUILD_NUMBER__ !== 'undefined' && __BUILD_NUMBER__
    ? __BUILD_NUMBER__
    : 'local';

// ตัวอย่างรูปแบบแสดงผล: 1.1.0 (build 138) หรือ 1.1.0+138
export const DISPLAY_VERSION =
  BUILD_NUMBER === 'local' ? APP_VERSION : `${APP_VERSION} (build ${BUILD_NUMBER})`;
