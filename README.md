# 🛍️ Fakestore Dashboard

Dashboard sederhana berbasis **Nuxt 3 + TailwindCSS** untuk mengelola Users, Products, dan Carts menggunakan [FakeStoreAPI](https://fakestoreapi.com).

## ✨ Features

- 🔑 Authentication (login/logout dengan cookies)
- 👤 User Management (CRUD users)
- 📦 Product Management (CRUD products + preview image)
- 🛒 Cart Management (lihat, tambah, edit, hapus cart untuk user yang sedang login)
- 🔍 Search dan Pagination di tabel (BaseTable reusable component)
- 🎨 UI dengan TailwindCSS + Modal untuk form

## ⚡ Installation & Run

1. Clone repo ini

   ```bash
   git clone https://github.com/your-username/fakestore-dashboard.git
   cd fakestore-dashboard
   ```

2. Install dependencies

   ```bash
   yarn install
   ```

3. Jalankan development server

   ```bash
   yarn dev
   ```

4. Buka di browser
   ```
   http://localhost:3000
   ```

## 📂 Project Structure

```
├── components/
│   ├── BaseTable.vue        # Tabel reusable + search + pagination
│   ├── ProductModal.vue     # Modal untuk CRUD produk
│   ├── UserModal.vue        # Modal untuk CRUD user
│   └── CartModal.vue        # Modal untuk cart
├── composables/
│   ├── useCart.js           # Logic cart reusable (fetch, create, update, delete)
│   ├── useNextId.js         # Fungsi reusable untuk generate ID baru
├── layouts/
│   └── default.vue          # Layout default (header, sidebar, footer)
├── middleware/
│   └── auth.js             # Middleware untuk proteksi route
├── pages/
│   ├── cart.vue             # Cart user login
│   ├── index.vue            # Dashboard
│   ├── login.vue            # Login page
│   ├── products.vue         # CRUD products + add to cart
│   └── users.vue            # CRUD users
├── utils/
│   └── auth.ts              # Helper untuk decode token
├── app.vue                  # Root component
└── README.md
```

## 🚀 Build for Production

```bash
yarn build
yarn preview
```

## 🧑️ Authentication

```
Username : johnd
Password : m38rmF$
```

## 📝 Notes

- Cookies `authToken` dan `userId` dipakai untuk login session.
- Logout akan menghapus cookies `authToken` dan `userId`.
- API menggunakan `https://fakestoreapi.com` (tidak perlu backend tambahan).
