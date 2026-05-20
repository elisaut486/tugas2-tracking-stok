const DEFAULT_STOCKS = [
  { kode: 'EKMA4116', nama: 'Pengantar Manajemen', kategori: 'MK Wajib', lokasi: 'Jakarta', rak: 'R1-A3', harga: 65000, stok: 28, minimum: 20 },
  { kode: 'EKMA4115', nama: 'Pengantar Akuntansi', kategori: 'MK Wajib', lokasi: 'Jakarta', rak: 'R1-A4', harga: 60000, stok: 7, minimum: 15 },
  { kode: 'BIOL4201', nama: 'Biologi Umum (Praktikum)', kategori: 'Praktikum', lokasi: 'Surabaya', rak: 'R3-B2', harga: 80000, stok: 12, minimum: 10 },
  { kode: 'FISIP4001', nama: 'Dasar-Dasar Sosiologi', kategori: 'MK Pilihan', lokasi: 'Makassar', rak: 'R2-C1', harga: 55000, stok: 2, minimum: 8 },
  { kode: 'ADPU4330', nama: 'Perkembangan Administrasi', kategori: 'MK Wajib', lokasi: 'Padang', rak: 'R2-D1', harga: 70000, stok: 0, minimum: 10 },
  { kode: 'MPDR5301', nama: 'Penelitian Tindakan Kelas', kategori: 'Problem-Based', lokasi: 'Denpasar', rak: 'R4-E2', harga: 90000, stok: 35, minimum: 15 }
];

const DEFAULT_TRACKINGS = [
  {
    noDO: 'DO2025-0001',
    nama: 'Rina Wulandari',
    ekspedisi: 'JNE',
    paket: 'PAKET-UT-001',
    total: 120000,
    tanggal: '2025-08-25',
    status: 'Dalam Perjalanan',
    timeline: [
      { waktu: '2025-08-25 10:12:20', keterangan: 'DO diterima oleh petugas gudang.' },
      { waktu: '2025-08-25 14:07:56', keterangan: 'Paket masuk ke hub Jakarta Selatan.' },
      { waktu: '2025-08-26 08:44:01', keterangan: 'Paket diteruskan ke kantor tujuan.' }
    ]
  },
  {
    noDO: 'DO2025-0002',
    nama: 'Agus Pranoto',
    ekspedisi: 'Pos Indonesia',
    paket: 'PAKET-UT-002',
    total: 140000,
    tanggal: '2025-08-26',
    status: 'Terkirim',
    timeline: [
      { waktu: '2025-08-26 09:05:00', keterangan: 'DO diterima dan diproses.' },
      { waktu: '2025-08-26 13:25:00', keterangan: 'Paket dalam perjalanan.' },
      { waktu: '2025-08-27 15:10:00', keterangan: 'Paket tiba di tujuan.' },
      { waktu: '2025-08-27 16:00:00', keterangan: 'Paket telah diterima penerima.' }
    ]
  },
  {
    noDO: 'DO2025-0003',
    nama: 'Elisa Maulana Putri',
    ekspedisi: 'SPX EXPRESS',
    paket: 'PAKET-UT-003',
    total: 150000,
    tanggal: '2026-05-19',
    status: 'Terkirim',
    timeline: [
      { waktu: '2026-05-19 10:10:00', keterangan: 'DO diterima dan diproses.' },
      { waktu: '2026-05-19 12:12:00', keterangan: 'Paket dalam perjalanan.' },
      { waktu: '2026-05-20 18:20:00', keterangan: 'Paket tiba di tujuan.' },
      { waktu: '2026-05-20 20:00:00', keterangan: 'Paket telah diterima penerima.' }
    ]
  }
];

const STATUS_STEPS = ['Pemesanan', 'Penerimaan', 'Dalam Perjalanan', 'Tiba di Tujuan', 'Terkirim'];
