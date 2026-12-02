import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const port = Number(env.PORT)

  // Solo se exige al levantar el servidor (dev / preview), no al hacer build.
  if (command === 'serve') {
    if (!Number.isInteger(port) || port <= 0) {
      throw new Error(
        'Falta definir PORT en el archivo .env (ej: PORT=5173). Copiá .env.example a .env.',
      )
    }
    if (!env.VITE_API_URL) {
      throw new Error(
        'Falta definir VITE_API_URL en el archivo .env. Copiá .env.example a .env.',
      )
    }
  }

  return {
    plugins: [react(), tailwindcss()],
    // strictPort: si el puerto está ocupado falla en vez de usar otro sin avisar.
    server: { port, strictPort: true },
    preview: { port, strictPort: true },
  }
})