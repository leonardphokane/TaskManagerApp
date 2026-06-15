import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile'; // 👈 New Profile page
import Navbar from './components/Navbar';
import './App.css'; // 👈 Global Afro-futurist theme

function App() {
  // Check if token exists in localStorage to set initial auth state
  const [auth, setAuth] = useState(!!localStorage.getItem('token'));

  return (
    <BrowserRouter>
      <Navbar auth={auth} setAuth={setAuth} />
      <Routes>
        {!auth ? (
          <>
            <Route path="/" element={<Login setAuth={setAuth} />} />
            <Route path="/register" element={<Register />} />
          </>
        ) : (
          <>
            <Route
              path="/tasks"
              element={<Dashboard auth={auth} setAuth={setAuth} />}
            />
            <Route path="/profile" element={<Profile />} /> {/* 👈 Profile route */}
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
