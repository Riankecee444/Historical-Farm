# Historical Farm — Website Jualan Telur Ayam (Mobile-First + WhatsApp Order)

Website landing page & pemesanan telur ayam **Historical Farm** dengan tema hijau tua, kuning emas, dan putih bersih. Didesain rapi untuk HP maupun desktop, lengkap dengan **keranjang otomatis** dan tombol **kirim pesanan langsung ke WhatsApp (`wa.me`)**.

## Cara Ganti Nomor WhatsApp, Harga & Alamat
Buka file `js/config.js`, lalu ubah bagian ini:
- `whatsappNumber`: nomor WA dengan awalan `62` tanpa tanda `+` atau spasi (contoh: `"6281234567890"`)
- `whatsappDisplay`: format tampilan nomor di halaman (contoh: `"+62 812-3456-7890"`)
- `address` & `hours`: alamat kandang/toko dan jam buka
- `products`: daftar jenis telur, satuan, harga, deskripsi
- `gallery`: foto-foto kandang & telur (bisa ganti ke file foto asli di folder `assets/`)

## Cara Buka Website
Klik dua kali file `index.html` untuk langsung mencobanya di browser.
Untuk tes tampilan HP di laptop: buka di Chrome/Edge → tekan `F12` → klik ikon HP/tablet.
