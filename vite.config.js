import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Libraries change far less often than the site, so returning visitors
        // keep these cached across deploys.
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          gsap: ["gsap", "gsap/ScrollSmoother", "gsap/ScrollTrigger"],
        },
      },
    },
  },
})
