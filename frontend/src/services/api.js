import axios from 'axios';

// Configuración principal de la API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Agregar el token de autenticación a cada solicitud
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cs-token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Obtener mensajes de error del servidor
export const errMsg = (error) => {
  if (error.response) {
    return error.response.data?.message ||
      'Ocurrió un error al procesar la solicitud.';
  }

  if (error.request) {
    return 'No pudimos conectar con el servidor. Inténtalo de nuevo.';
  }

  return error.message || 'Ocurrió un error inesperado.';
};

export default api;
