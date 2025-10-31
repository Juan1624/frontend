// frontend/src/services/api.js
import axios from 'axios';

// Aquí defines la URL base del backend.
// Asegúrate de que tu servidor Node (backend) esté corriendo en ese puerto.
const api = axios.create({
  baseURL: 'http://localhost:5001', // Cambia si usas otro puerto
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
