import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  plugins: [react(), imagetools()],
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
