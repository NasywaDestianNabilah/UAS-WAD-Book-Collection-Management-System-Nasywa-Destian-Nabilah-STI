import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ user, token, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm('Yakin keluar?')) {
      onLogout();
      navigate('/');
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">📚 Book Collection</Link>
      <div className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Daftar Buku</Link>
        {token && (
          <Link to="/add" className={location.pathname === '/add' ? 'active' : ''}>Tambah Buku</Link>
        )}
      </div>
      <div>
        {token ? (
          <>
            <span style={{ marginRight: '16px', color: '#666' }}>👤 {user?.username}</span>
            <button className="btn-logout" onClick={handleLogout}>Keluar</button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm">Login Admin</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;