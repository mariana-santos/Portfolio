import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

// The page is rendered by JavaScript, so the browser would only find the hero
// photo (the largest paint) after running it. This writes a preload into the
// HTML with the same files and sizes the <img> in components/Hero uses.
function preloadHeroImage() {
  return {
    name: 'preload-hero-image',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const srcSet = Object.values(bundle)
          .map((file) => file.code?.match(/"([^"]*main-picture-[\w-]+\.webp 260w,[^"]*1400w)"/)?.[1])
          .find(Boolean)
        if (!srcSet) throw new Error('preload-hero-image: hero srcset not found in the bundle')

        return [{
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            imagesrcset: srcSet,
            imagesizes: '(max-width: 768px) min(60vw, 420px), min(calc(40vw - 96px), 420px)',
            fetchpriority: 'high',
          },
          injectTo: 'head',
        }]
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), imagetools(), preloadHeroImage()],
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
