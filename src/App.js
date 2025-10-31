import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import UserList from './components/UserList';
import UserForm from './components/UserForm';

// 🔹 Pantalla de Login con Tailwind
function LoginScreen({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // 🔸 Login simulado (sin backend)
  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Simulación de validación
    if (email === 'admin@correo.com' && password === '1234') {
      const user = { nombre: 'Administrador', email, rol: 'admin' };
      localStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
      navigate('/');
    } else if (email === 'usuario@correo.com' && password === '1234') {
      const user = { nombre: 'Usuario', email, rol: 'usuario' };
      localStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
      navigate('/');
    } else {
      setError('Credenciales incorrectas. Intenta de nuevo.');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-primary to-secondary">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-semibold text-center text-primary mb-4">
          Iniciar Sesión
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Correo</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-red-600 text-center text-sm">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-white font-medium py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Entrar
          </button>
        </form>

        <div className="mt-4 text-xs text-gray-500 text-center">
          <p><strong>Admin:</strong> admin@correo.com / 1234</p>
          <p><strong>Usuario:</strong> usuario@correo.com / 1234</p>
        </div>
      </div>
    </div>
  );
}

// 🔹 App principal (panel de usuarios)
function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="*" element={<LoginScreen onLogin={setUser} />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="p-6 bg-gray-100 min-h-screen">
        <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-primary">
            Bienvenido, {user.nombre}
          </h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Cerrar sesión
          </button>
        </div>

        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/create" element={<UserForm />} />
          <Route path="/edit/:id" element={<UserForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
