import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Crucial: Ensures Vite listens on all network interfaces
    port: 5173, // Your frontend port
    hmr: {
      // Replace with your actual frontend Ngrok hostname 
      host: 'pseudoapprehensive-lucia-unsubservient.ngrok-free.dev', 
      protocol: 'wss', 
    },
    // --- THIS IS THE CRITICAL CHANGE ---
    // Replace fs.allow with allowedHosts, as per Vite's error message
    allowedHosts: ['pseudoapprehensive-lucia-unsubservient.ngrok-free.dev'], 
    // --- END CRITICAL CHANGE ---

    // Keep your proxy if you have one, but it's not strictly necessary if you're
    // directly calling the backend ngrok URL from AuthContext.jsx
    // proxy: {
    //   '/api': {
    //     target: 'http://localhost:3001', 
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api/, '/api'),
    //   },
    // },
  },
  // You might also need to set base for proper asset paths if deploying to a subpath via ngrok,
  // but usually not needed for simple dev tunnel:
  // base: './', 
});