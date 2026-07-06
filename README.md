# Book Collection Management System

UAS Web Advanced Development
Nasywa Destian Nabilah — 24110400005
Sistem Teknologi Informasi

Aplikasi web untuk mengelola koleksi buku. Pengguna umum dapat melihat dan
mencari buku tanpa perlu login, sedangkan admin dapat login menggunakan JWT
Authentication untuk menambah, mengubah, dan menghapus data buku.

## Struktur Folder

UAS-WAD-Book-Collection-Management-System/
├── backend/     -> REST API (Node.js + Express + Prisma + PostgreSQL + JWT)
├── frontend/    -> React.js + Vite
└── README.md

## Tech Stack

| Layer          | Teknologi                |
|----------------|--------------------------|
| Frontend       | React.js + Vite          |
| Backend        | Node.js + Express.js     |
| ORM            | Prisma                   |
| Database       | PostgreSQL               |
| Authentication | JWT                      |
| API Testing    | Postman                  |
| Version Control| Git & GitHub             |

## Cara Menjalankan Project

### 1. Setup Backend

```bash
cd backend
npm install
```

Copy file `.env.example` menjadi `.env`, lalu isi `DATABASE_URL` sesuai
koneksi PostgreSQL yang tersedia, dan isi `JWT_SECRET` dengan string bebas.

```bash
npm run prisma:migrate   # membuat tabel di database
npm run prisma:seed      # membuat akun admin default
npm run dev              # menjalankan server di http://localhost:5000
```

Biarkan terminal ini tetap terbuka selama aplikasi digunakan.

### 2. Setup Frontend

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev               # menjalankan di http://localhost:3000
```

Pastikan backend sudah berjalan di `http://localhost:5000` sebelum membuka
frontend.

## Kredensial Login Admin (Default)

| Username | Password  |
|----------|-----------|
| admin    | admin123  |

Akun ini otomatis dibuat saat menjalankan `npm run prisma:seed`.

## Alur Akses Aplikasi

- **Publik (tanpa login):** dapat langsung melihat daftar buku, melihat
  detail buku, dan mencari buku berdasarkan judul/penulis.
- **Admin (perlu login):** klik tombol "Login Admin" di navbar, login
  dengan kredensial di atas. Setelah login, tombol Tambah/Edit/Hapus buku
  akan muncul dan dapat digunakan.

## Daftar Endpoint REST API

| Method | Endpoint                          | Proteksi JWT | Keterangan                 |
|--------|-----------------------------------|:------------:|----------------------------|
| POST   | /api/auth/login                   | -            | Login admin                |
| GET    | /api/books                        | -            | Menampilkan semua buku     |
| GET    | /api/books/search?keyword=        | -            | Mencari buku               |
| GET    | /api/books/:id                    | -            | Menampilkan detail buku    |
| POST   | /api/books                        | ✅ Wajib     | Menambah buku              |
| PUT    | /api/books/:id                    | ✅ Wajib     | Mengubah data buku         |
| DELETE | /api/books/:id                    | ✅ Wajib     | Menghapus buku             |

Untuk endpoint yang membutuhkan JWT, sertakan header:

Authorization: Bearer <token dari hasil login>

## Entitas Data

**User** — id, username, password (hashed dengan bcrypt), role
**Book** — id, title, author, category, publisher, publishedYear, stock, status, createdAt

## Catatan Keamanan

- File `.env` tidak ikut ter-commit (sudah masuk `.gitignore`).
- Password admin di-hash menggunakan bcrypt sebelum disimpan ke database.
- Endpoint tambah, ubah, dan hapus buku diproteksi middleware JWT.
