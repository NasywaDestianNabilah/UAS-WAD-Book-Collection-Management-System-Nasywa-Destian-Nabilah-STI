import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import BookList from './components/BookList';
import BookDetail from './components/BookDetail';
import BookForm from './components/BookForm';
import Navbar from './components/Navbar';
import './index.css';

function App() {
  const [token, setToken] = useState(sessionStorage.getItem('token') || '');
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      const userData = JSON.parse(sessionStorage.getItem('user') || '{}');
      setUser(userData);
    } else {
      setUser(null);
    }
  }, [token]);

  const handleLogin = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    sessionStorage.setItem('token', tokenData);
    sessionStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setToken('');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
  };

  // Hanya melindungi halaman Tambah & Edit buku (aksi admin)
  const PrivateRoute = ({ children }) => {
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <BrowserRouter>
      <Navbar user={user} token={token} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          {/* Publik — bisa diakses siapa saja tanpa login (BR-5, BR-6, BR-7) */}
          <Route path="/" element={<BookList token={token} />} />
          <Route path="/books/:id" element={<BookDetail token={token} />} />

          {/* Login admin */}
          <Route path="/login" element={<Login onLogin={handleLogin} />} />

          {/* Hanya admin yang sudah login (BR-2, BR-3, BR-4) */}
          <Route path="/add" element={<PrivateRoute><BookForm token={token} /></PrivateRoute>} />
          <Route path="/edit/:id" element={<PrivateRoute><BookForm token={token} /></PrivateRoute>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;