
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import PolicyForm from './pages/PolicyForm'
import Illustration from './pages/Illustration'

export default function App(){
  return (
    <div className="container">
      <nav className="nav">
        <Link to="/">Login</Link> | <Link to="/register">Register</Link> | <Link to="/policy">Policy</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/policy" element={<PolicyForm/>} />
        <Route path="/illustration" element={<Illustration/>} />
      </Routes>
    </div>
  )
}
