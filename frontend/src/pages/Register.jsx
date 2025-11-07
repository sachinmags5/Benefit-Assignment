
import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', dob: '' });
  const [msg, setMsg] = useState('');

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setMsg('');
    try {
      await API.post('/auth/register', form);
      setMsg('Registered. Please login.');
      setTimeout(() => nav('/'), 1000);
    } catch (e) {
      setMsg(e.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      {msg && <div className="errs">{msg}</div>}
      <div><label>Name <input name="name" value={form.name} onChange={handle} /></label></div>
      <div><label>Email <input name="email" value={form.email} onChange={handle} /></label></div>
      <div><label>Password <input name="password" type="password" value={form.password} onChange={handle} /></label></div>
      <div><label>DOB <input name="dob" type="date" value={form.dob} onChange={handle} /></label></div>
      <button onClick={submit}>Register</button>
    </div>
  )
}
