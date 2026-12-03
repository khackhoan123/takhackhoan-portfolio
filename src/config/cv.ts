import type { Locale } from '@/i18n/types';

export const EN_CV_PATH = '/Ta-Khac-Khoan-CV-EN.pdf';
export const VI_CV_PATH = '/Ta-Khac-Khoan-CV-VI.pdf';

/**
 * Flip this to `true` once `public/Ta-Khac-Khoan-CV-VI.pdf` is added.
 * While `false`, Vietnamese mode gracefully falls back to the English PDF.
 */
export const HAS_VI_CV = false;

export function getCvDownloadInfo(locale: Locale) {
  const useVi = locale === 'vi' && HAS_VI_CV;
  const href = useVi ? VI_CV_PATH : EN_CV_PATH;
  const filename = useVi ? 'Ta-Khac-Khoan-CV-VI.pdf' : 'Ta-Khac-Khoan-CV-EN.pdf';

  return {
    href,
    filename,
    isFallbackToEn: locale === 'vi' && !HAS_VI_CV,
  };
}
