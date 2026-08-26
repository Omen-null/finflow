import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    define: {
      'import.meta.env.VITE_DB_NAME': JSON.stringify(env.DB_NAME || 's40_pg2'),
      'import.meta.env.VITE_DB_HOST': JSON.stringify(env.DB_HOST || 'db.noctiscloud.com'),
      'import.meta.env.VITE_DB_PORT': JSON.stringify(env.DB_PORT || '3306'),
      'import.meta.env.VITE_DB_USER': JSON.stringify(env.DB_USER || 'u40_NlE3HNm7gF'),
    },
    server: {
      port: 5173,
      host: true,
    },
  };
});
