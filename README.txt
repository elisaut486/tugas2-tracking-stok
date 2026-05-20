WEB STOK & TRACKING SEDERHANA

Cara menjalankan:
1. Ekstrak file ZIP.
2. Buka index.html di browser.
3. Pilih menu Stok atau Tracking.

Struktur file:
- index.html           : halaman awal dengan 2 menu utama
- stok.html            : halaman manajemen stok
- tracking.html        : halaman tracking pengiriman
- traking.html         : alias otomatis ke tracking.html
- css/style.css        : tampilan web
- js/data.js           : data awal stok dan tracking
- js/app.js            : fungsi bantu umum
- js/stok.js           : logika halaman stok
- js/tracking.js       : logika halaman tracking

Catatan:
- Data disimpan di localStorage browser.
- Tidak memakai login, dashboard, histori, atau laporan.
- Tidak memakai framework/CDN, sehingga bisa dibuka langsung secara lokal.
