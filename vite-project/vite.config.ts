import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwind from '@tailwindcss/vite' // Importar el plugin

export default defineConfig({
  plugins: [react(), tailwind()], // Añadir el plugin
})