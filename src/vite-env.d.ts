/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_HERO_PORTRAIT_ALT?: string;
  readonly VITE_GALLERY_ALT_01?: string;
  readonly VITE_GALLERY_ALT_02?: string;
  readonly VITE_GALLERY_ALT_03?: string;
  readonly VITE_GALLERY_ALT_04?: string;
  readonly VITE_GALLERY_ALT_05?: string;
  readonly VITE_GALLERY_ALT_06?: string;
  readonly VITE_GALLERY_ALT_07?: string;
  readonly VITE_GALLERY_ALT_08?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
