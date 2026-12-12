import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths work when deployed at the Netlify site root
  // and also when hosted from a repository subpath.
  base: './',
});
