/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API: string;
  // readonly VITE_VUE: string;
  // Adicione outras variáveis aqui...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
