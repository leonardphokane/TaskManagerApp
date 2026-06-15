import React, { useState } from 'react';
import API from '../api';
import { Navigate } from 'react-router-dom';

export default function Login({ setAuth }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [redirect, setRedirect] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await API.post('/auth/login', form);
    localStorage.setItem('token', data.token);
    setAuth(true);
    setRedirect(true);
  };

  if (redirect) {
    return <Navigate to="/tasks" />;
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit">Login</button>
    </form>
  );
}
