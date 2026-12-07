# Osmocheese — Ocean Blue Digital Store

Website toko produk digital dengan konsep desain **Ocean Blue & Pearl Aesthetic** yang lembut, feminin, elegan, bersih, dan responsif untuk traffic **bio Instagram**.

## Struktur File
- `index.html` — Halaman utama toko digital lengkap (Navbar, Hero, Categories, Best Seller, All Products + Search/Filter, Why Choose Us, How to Order, Testimonials, FAQ Accordion, Footer, Product Detail Modal, dan Admin Dashboard).
- `styles.css` — Desain sistem Ocean Blue (`#EAF7FC`, `#D3EEF8`, `#A7D9EA`, `#65B5D0`, `#347F9D`, `#FFFFFF`, `#263C4A`) dengan tipografi *Cormorant Garamond* & *Plus Jakarta Sans*.
- `app.js` — Logika katalog interaktif, sistem **WhatsApp Direct Checkout**, dan **Admin Dashboard** (CRUD Produk & Harga Dinamis).
- `supabase-schema.sql` — Skrip SQL untuk menghubungkan database cloud **Supabase** (opsional namun direkomendasikan untuk sinkronisasi permanen lintas perangkat).

## Cara Menggunakan & Deploy
1. **Jalankan Secara Lokal**: Ekstrak file `.zip` ini dan buka file `index.html` langsung di browser.
2. **Deploy Gratis ke Hosting (Untuk Link Bio Instagram)**:
   - Unggah seluruh folder ke **Netlify Drop**, **Vercel**, **GitHub Pages**, atau **cPanel**.
   - Pasang URL website yang sudah online ke profil **Bio Instagram** Osmocheese.

## Cara Mengelola Produk, Harga & WhatsApp Admin
1. Klik **Admin Portal** di bagian footer website.
2. Login menggunakan akun default:
   - **Email**: `admin@osmocheese.com`
   - **Password**: `osmocheese2026`
3. Di dalam **Admin Dashboard**, kamu bisa:
   - **Manage Products**: Tambah produk baru, ubah harga, atur varian durasi (`Nama Varian | Harga`), ubah status tersedia/habis, dan tandai Best Seller. Setiap perubahan harga otomatis memperbarui katalog, detail produk, dan format pesan WhatsApp.
   - **Testimonials**: Menambahkan ulasan pelanggan asli.
   - **Store & Database Settings**: Mengganti nomor WhatsApp admin (`628...`), username Instagram, serta menghubungkan **Supabase URL & Anon Key**.
