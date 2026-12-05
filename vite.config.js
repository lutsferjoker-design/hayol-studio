import { defineConfig } from 'vite';
import { aiGatewayPlugin } from './server/aiGateway.mjs';

export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    watch: {
      ignored: ['**/dist/**', '**/*.mp4', '**/*.wav', '**/ovoz/**', '**/.git/**'],
    },
  },
  preview: { host: '127.0.0.1' },
  plugins: [aiGatewayPlugin()],
});

