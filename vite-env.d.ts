/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DEVIC_API_KEY: string;
  readonly VITE_DEVIC_ASSISTANT_ID: string;
  readonly VITE_DEVIC_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
