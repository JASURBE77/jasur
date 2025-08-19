  import react from '@vitejs/plugin-react-swc'
  import { defineConfig } from 'vite'
  import tailwindcss from '@tailwindcss/vite'
  import { VitePWA } from 'vite-plugin-pwa'

  export default defineConfig({
    plugins: [
      tailwindcss(),
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        devOptions: { enabled: true },
        manifest: {
          name: 'OnlineMagazin',
          short_name: 'Magazin',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          background_color: '#ffffff',
          theme_color: '#000000',
          icons: [
            { src: './public/E-STORE.png', sizes: '192x192', type: 'image/png' },
            { src: './public/E-STORE.png', sizes: '512x512', type: 'image/png' },
            { src: './public/E-STORE.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
          ]
        }
      })
    ],
  })
