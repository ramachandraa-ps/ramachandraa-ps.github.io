import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    envDir: '.',
    // Ensure environment variables are exposed to the client
    define: {
      'process.env.VITE_AIRTABLE_API_KEY': JSON.stringify(env.VITE_AIRTABLE_API_KEY),
      'process.env.VITE_AIRTABLE_BASE_ID': JSON.stringify(env.VITE_AIRTABLE_BASE_ID),
    },
    build: {
      outDir: 'dist',
      sourcemap: true,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
});
