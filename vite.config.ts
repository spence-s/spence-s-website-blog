import path from 'node:path';
import {type UserConfig, createLogger} from 'vite';
import tailwindcss from '@tailwindcss/vite';
import {logger as viteLogger} from '@kosmic/logger';

const config: UserConfig = {
  root: path.join(import.meta.dirname, 'src', 'client'),
  plugins: [tailwindcss()],
  build: {
    manifest: true,
    rollupOptions: {
      input: path.join(import.meta.dirname, 'src', 'client', 'scripts', 'index.ts'),
    },
    outDir: path.join(import.meta.dirname, 'dist', 'src', 'public'),
    emptyOutDir: true,
  },
  customLogger: {
    ...createLogger(),
    info: viteLogger.info.bind(viteLogger),
    warn: viteLogger.warn.bind(viteLogger),
    error: viteLogger.error.bind(viteLogger),
  },
};

export default config;
