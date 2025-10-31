import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function UserForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({ nombre: '', email: '', password: '', telefono: '', rol: 'user' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const getUser = async () => {
    const res = await api.get(`/api/usuarios/${id}`);
    setForm({ ...res.data, password: '' });
  };

  useEffect(() => { if (id) getUser(); }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) await api.put(`/api/usuarios/${id}`, form);
    else await api.post('/api/usuarios', form);
    navigate('/');
  };

  return (
    <div>
      <h2>{id ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
      <form onSubmit={handleSubmit}>
        <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre" required /><br/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required /><br/>
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Contraseña" /><br/>
        <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono" /><br/>
        <select name="rol" value={form.rol} onChange={handleChange}>
          <option value="user">Usuario</option>
          <option value="admin">Admin</option>
        </select><br/>
        <button type="submit">Guardar</button>
        <button type="button" onClick={() => navigate('/')}>Cancelar</button>
      </form>
    </div>
  );
}

export default UserForm;

