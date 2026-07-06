import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const BookForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({ title: '', author: '', category: '', publisher: '', publishedYear: 2024, stock: 0, status: 'available' });
  const [loading, setLoading] = useState(isEdit);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.get(`/books/${id}`).then(res => {
        setForm(res.data);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api[isEdit ? 'put' : 'post'](isEdit ? `/books/${id}` : '/books', form);
      navigate('/');
    } catch (err) {
      setError('Gagal menyimpan');
    }
  };

  if (loading) return <div className="loading-state"><div className="loading-spinner"></div>Memuat...</div>;

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">{isEdit ? 'Edit Buku' : 'Tambah Buku'}</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-row">
            <div className="form-group"><label className="form-label">Judul <span className="required">*</span></label><input className="form-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
            <div className="form-group"><label className="form-label">Penulis <span className="required">*</span></label><input className="form-input" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} required /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Kategori <span className="required">*</span></label>
              <select className="form-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                <option value="">Pilih</option>
                <option>Fiksi</option><option>Non-Fiksi</option><option>Teknologi</option><option>Sains</option>
                <option>Sejarah</option><option>Filsafat</option><option>Pendidikan</option><option>Lainnya</option>
              </select>
            </div>
            <div className="form-group"><label className="form-label">Penerbit <span className="required">*</span></label><input className="form-input" value={form.publisher} onChange={(e) => setForm({ ...form, publisher: e.target.value })} required /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Tahun <span className="required">*</span></label><input type="number" className="form-input" value={form.publishedYear} onChange={(e) => setForm({ ...form, publishedYear: parseInt(e.target.value) })} required /></div>
            <div className="form-group"><label className="form-label">Stok</label><input type="number" className="form-input" value={form.stock} onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) })} /></div>
          </div>
          <div className="form-group"><label className="form-label">Status</label>
            <select className="form-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="available">Tersedia</option><option value="out_of_stock">Tidak Tersedia</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">{isEdit ? 'Update' : 'Simpan'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Batal</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;