import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration: use the React plugin for fast refresh + JSX support.
export default defineConfig({
  plugins: [react()],
})