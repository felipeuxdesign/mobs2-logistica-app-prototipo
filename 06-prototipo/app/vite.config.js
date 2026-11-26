import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// O app lê o mock e os recursos de fora de 06-prototipo/app/ (a pasta é a fonte da verdade): nada é copiado pra dentro.
const raiz = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@dados': raiz('../../04-dados'),
      '@recursos': raiz('../../05-recursos'),
      '@ds': raiz('../../03-design-system'),
    },
  },
  server: { port: 5180, fs: { allow: [raiz('../..')] } },
  preview: { port: 5181 },
  build: { chunkSizeWarningLimit: 4000 },
});
