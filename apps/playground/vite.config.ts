import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@vibe-ui/theme': resolve(__dirname, '../../packages/theme/src'),
      '@vibe-ui/react': resolve(__dirname, '../../packages/react/src'),
    },
  },
});
