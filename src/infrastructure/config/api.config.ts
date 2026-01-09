/**
 * Configuración de la API
 * La URL se obtiene de la variable de entorno VITE_API_URL
 * Si no está definida, usa http://localhost:3000 por defecto
 */
export const apiConfig = {
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
};

// Validación en desarrollo
if (import.meta.env.DEV && !import.meta.env.VITE_API_URL) {
  console.warn(
    '⚠️ VITE_API_URL no está definida en .env. Usando valor por defecto: http://localhost:3000'
  );
}
