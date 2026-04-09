Rumah Sate — Website Menu Sate (HTML / CSS / JS)

Deskripsi:
Situs statis menampilkan menu sate dengan desain modern (tema hitam, merah, oranye), layout seperti majalah, font besar & bold, dan banyak elemen bulat.

File utama:
- `index.html`  — Struktur halaman utama (Navbar, Hero, Menu, Booking, Contact)
- `styles.css`  — Semua gaya dan tata letak (dengan dukungan light mode)
- `script.js`   — Interaksi: booking form, smooth scroll, toasts, animasi reveal, theme toggle

Assets & lokal:
- `assets/` — berisi beberapa SVG stylized sate yang digunakan oleh halaman (hero + menu items)
- `data/bookings.json` — fallback untuk menyimpan booking jika DB tidak dikonfigurasi

Server / Penyimpanan reservasi (opsional):
Anda dapat mengaktifkan penyimpanan reservasi di server menggunakan `submit_booking.php`.

1) Konfigurasi MySQL (opsional):
- Edit `db_config.php` untuk menyesuaikan DB_HOST, DB_USER, DB_PASS, DB_NAME.
- Buat database dan tabel dengan mengimpor `db.sql` melalui phpMyAdmin atau menggunakan MySQL CLI. Contoh (PowerShell):

```powershell
cd C:\xampp\htdocs\menumakan
mysql -u root < db.sql
```

Jika Anda menggunakan phpMyAdmin, buka phpMyAdmin -> import -> pilih `db.sql`.

2) Fallback file:
- Jika DB tidak dapat digunakan, `submit_booking.php` akan menyimpan entri ke `data/bookings.json` secara otomatis.

Cara kerja form booking:
- Form melakukan validasi client-side (nama, email, datetime, jumlah orang).
- Setelah valid, form dikirim via POST ke `submit_booking.php`.
- Respons JSON dari server ditampilkan sebagai toast.

Tema & UI:
- Ada toggle tema di navbar (ikon matahari/bulan). Pilihan tersimpan di `localStorage`.
- Warna utama: hitam, merah, oranye; juga tersedia mode terang untuk cetakan atau preferensi pengguna.

Menjalankan lokal:
1. Pastikan folder ini berada di web root XAMPP: `c:\xampp\htdocs\menumakan`.
2. Buka browser dan akses:

```
http://localhost/menumakan/index.html
```

Catatan tambahan:
- SVG di `assets/` adalah ilustrasi sederhana. Jika ingin foto real, ganti `img` src dengan file JPG/PNG lokal yang Anda simpan di `assets/`.
- Jika Anda ingin bantuan menghubungkan ke MySQL dengan kredensial spesifik, beri tahu saya dan saya bantu menyesuaikan `db_config.php` dan menguji penyimpanan.

Lisensi: contoh demo UI — gunakan atau modifikasi sesuai kebutuhan.
