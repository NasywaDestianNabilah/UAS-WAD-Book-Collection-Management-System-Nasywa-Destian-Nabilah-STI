import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';

const BookDetail = ({ token }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/books/${id}`).then(res => { setBook(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Hapus buku ini?')) return;
    await api.delete(`/books/${id}`);
    navigate('/');
  };

  if (loading) return <div className="loading-state"><div className="loading-spinner"></div>Memuat...</div>;
  if (!book) return <div className="alert alert-danger">Buku tidak ditemukan</div>;

  return (
    <div className="detail-container">
      <Link to="/" className="detail-back">← Kembali</Link>
      <div className="detail-card">
        <h1 className="detail-title">{book.title}</h1>
        <p className="detail-subtitle">{book.author} · {book.category}</p>
        <hr className="detail-divider" />
        <div className="detail-grid">
          <div><div className="detail-item-label">Penulis</div><div className="detail-item-value">{book.author}</div></div>
          <div><div className="detail-item-label">Kategori</div><div className="detail-item-value">{book.category}</div></div>
          <div><div className="detail-item-label">Penerbit</div><div className="detail-item-value">{book.publisher}</div></div>
          <div><div className="detail-item-label">Tahun</div><div className="detail-item-value">{book.publishedYear}</div></div>
          <div><div className="detail-item-label">Stok</div><div className="detail-item-value">{book.stock}</div></div>
          <div><div className="detail-item-label">Status</div><div className="detail-item-value">{book.status === 'available' ? 'Tersedia' : 'Tidak Tersedia'}</div></div>
        </div>
        {token && (
          <>
            <hr className="detail-divider" />
            <div className="detail-actions">
              <Link to={`/edit/${book.id}`} className="btn btn-warning">Edit</Link>
              <button className="btn btn-danger" onClick={handleDelete}>Hapus</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BookDetail;