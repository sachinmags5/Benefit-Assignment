
import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setErr('');
    try {
      const res = await API.post('/auth/login', form);
      sessionStorage.setItem('token', res.data.token);
      nav('/policy');
    } catch (e) {
      setErr(e.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {err && <div className="errs">{err}</div>}
      <div><label>Email <input name="email" value={form.email} onChange={handle} /></label></div>
      <div><label>Password <input name="password" type="password" value={form.password} onChange={handle} /></label></div>
      <button onClick={submit}>Login</button>
    </div>
  )
}
