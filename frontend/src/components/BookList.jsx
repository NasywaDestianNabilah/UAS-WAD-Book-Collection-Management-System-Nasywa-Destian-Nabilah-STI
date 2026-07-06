import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { spineColor } from '../catalog';

const BookList = ({ token }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const fetchBooks = async (keyword = '') => {
    setLoading(true);
    setError('');
    try {
      const url = keyword ? `/books/search?keyword=${keyword}` : '/books';
      const res = await api.get(url);
      setBooks(res.data);
    } catch (err) {
      setError('Gagal memuat data buku');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus buku ini?')) return;
    try {
      await api.delete(`/books/${id}`);
      fetchBooks(search);
    } catch (err) {
      alert('Gagal menghapus buku');
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="book-list-container">
      <div className="book-list-header">
        <h2 className="page-title">
          Daftar Buku
          <span className="book-count">{books.length} buku</span>
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchBooks(search);
          }}
          className="search-form"
        >
          <input
            className="search-input"
            placeholder="Cari judul atau penulis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Cari
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearch('');
              fetchBooks();
            }}
          >
            Reset
          </button>
        </form>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {books.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p className="empty-text">Belum ada buku dalam koleksi.</p>
          {token && (
            <Link to="/add" className="btn btn-primary">
              Tambah Buku
            </Link>
          )}
        </div>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <div
              key={book.id}
              className="book-card"
              style={{ '--spine': spineColor(book.category) }}
            >
              <div className="book-card-header">
                <h3 className="book-title">{book.title}</h3>
                <span className={`book-status book-status-${book.status}`}>
                  {book.status === 'available' ? 'Tersedia' : 'Tidak Tersedia'}
                </span>
              </div>

              <div className="book-card-body">
                <div className="book-meta">
                  <span className="meta-label">Penulis</span>
                  <span className="meta-value">{book.author}</span>
                </div>
                <div className="book-meta">
                  <span className="meta-label">Kategori</span>
                  <span className="meta-value">{book.category}</span>
                </div>
                <div className="book-meta">
                  <span className="meta-label">Stok</span>
                  <span className="meta-value">{book.stock} eksemplar</span>
                </div>
              </div>

              <div className="book-card-actions">
                <Link to={`/books/${book.id}`} className="btn btn-outline btn-sm">
                  Detail
                </Link>
                {token && (
                  <>
                    <Link to={`/edit/${book.id}`} className="btn btn-warning btn-sm">
                      Edit
                    </Link>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(book.id)}
                    >
                      Hapus
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;