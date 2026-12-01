import { defineConfig } from 'vite';
import { claddingApi } from './server/cladding-api.mjs';

export default defineConfig({
  plugins: [claddingApi()],
  server: {
    host: '0.0.0.0',
    port: 5180,
    strictPort: true,
    allowedHosts: ['enloring.iicp.net', 'localhost', '127.0.0.1'],
  },
});
