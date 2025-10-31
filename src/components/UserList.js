import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

function UserList() {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    const res = await api.get('/api/usuarios');
    setUsers(res.data);
  };

  useEffect(() => { getUsers(); }, []);

  const deleteUser = async (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este usuario?')) {
      await api.delete(`/api/usuarios/${id}`);
      getUsers();
    }
  };

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <Link to="/create"><button>Nuevo Usuario</button></Link>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.telefono}</td>
              <td>
                <Link to={`/edit/${u.id}`}><button>Editar</button></Link>
                <button onClick={() => deleteUser(u.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
