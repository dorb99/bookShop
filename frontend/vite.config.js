import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);

export default defineConfig({
  plugins: [react()],
  // Read VITE_* variables from the root .env (same file as the backend)
  envDir: projectRoot,
  server: {
    port: 5173,
  },
});
