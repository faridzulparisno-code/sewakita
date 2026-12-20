# SewaKita
Katalog penyewaan barang di Sintang, Kalimantan Barat. HTML + CSS + JavaScript murni, backend Supabase. Semua data adalah simulasi untuk tugas kuliah.

## 1. Atur Supabase
1. Buat project di https://supabase.com.
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu **Run** (membuat tabel, RLS, bucket foto, dan 15 data contoh).
3. **Authentication > Users > Add user**: buat akun admin (email + password, centang Auto Confirm). **Authentication > Providers > Email > matikan "Allow new users to sign up"** agar tidak ada yang bisa mendaftar sendiri.
4. Di SQL Editor jalankan (ganti email):
   `insert into public.admins(user_id) select id from auth.users where email='admin@contoh.com';`
5. **Project Settings > API**: salin *Project URL* dan *anon public key* ke `js/config.js`.
   (Anon key aman dipublikasikan karena RLS membatasi perubahan data hanya untuk admin. Jangan pernah memakai service_role key.)

## 2. Hosting di GitHub Pages
1. Buat repository baru, unggah seluruh isi folder ini (`index.html` harus di root).
2. **Settings > Pages > Source: Deploy from a branch > main / (root)** > Save.
3. Situs aktif di `https://username.github.io/nama-repo/`. Halaman admin: `/admin.html`.

## Catatan
- Tanpa konfigurasi Supabase, situs tetap tampil memakai data demo (`js/demo-data.js`), tetapi admin tidak aktif.
- Foto demo berasal dari loremflickr.com (acak per kata kunci). Unggah foto sendiri lewat dashboard admin untuk hasil yang pasti sesuai.
