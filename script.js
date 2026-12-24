/**
     * 1. DATA IKON (42 Ikon Minimalist Line seragam across 6 Kategori)
     * Seluruh path dirancang pada viewBox="0 0 24 24"
     */
    const CATEGORIES = ['Semua', 'UI', 'Arrows', 'Media', 'Commerce', 'Files'];

    const ICONS_DATA = [
      // --- UI (10 icons) ---
      { id: 'ui-01', name: 'home', category: 'UI', tags: ['rumah', 'beranda', 'house', 'main', 'utama'], body: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>` },
      { id: 'ui-02', name: 'search', category: 'UI', tags: ['cari', 'pencarian', 'find', 'magnifier', 'kaca pembesar'], body: `<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>` },
      { id: 'ui-03', name: 'settings', category: 'UI', tags: ['pengaturan', 'setelan', 'gear', 'roda gigi', 'config'], body: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>` },
      { id: 'ui-04', name: 'user', category: 'UI', tags: ['pengguna', 'profil', 'akun', 'profile', 'account', 'orang'], body: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>` },
      { id: 'ui-05', name: 'bell', category: 'UI', tags: ['lonceng', 'notifikasi', 'pemberitahuan', 'notification', 'alarm'], body: `<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>` },
      { id: 'ui-06', name: 'heart', category: 'UI', tags: ['hati', 'suka', 'favorit', 'love', 'like', 'cinta'], body: `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>` },
      { id: 'ui-07', name: 'star', category: 'UI', tags: ['bintang', 'rating', 'favorit', 'favorite', 'nilai'], body: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>` },
      { id: 'ui-08', name: 'check-circle', category: 'UI', tags: ['centang', 'sukses', 'selesai', 'done', 'verified', 'berhasil'], body: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>` },
      { id: 'ui-09', name: 'lock', category: 'UI', tags: ['kunci', 'gembok', 'keamanan', 'security', 'password', 'sandi'], body: `<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>` },
      { id: 'ui-10', name: 'menu', category: 'UI', tags: ['hamburger', 'navigasi', 'daftar', 'bars', 'nav'], body: `<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>` },

      // --- Arrows (8 icons) ---
      { id: 'ar-01', name: 'arrow-up', category: 'Arrows', tags: ['panah atas', 'atas', 'naik', 'up'], body: `<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>` },
      { id: 'ar-02', name: 'arrow-down', category: 'Arrows', tags: ['panah bawah', 'bawah', 'turun', 'down'], body: `<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>` },
      { id: 'ar-03', name: 'arrow-left', category: 'Arrows', tags: ['panah kiri', 'kiri', 'kembali', 'back', 'left'], body: `<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>` },
      { id: 'ar-04', name: 'arrow-right', category: 'Arrows', tags: ['panah kanan', 'kanan', 'lanjut', 'next', 'right'], body: `<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>` },
      { id: 'ar-05', name: 'chevron-down', category: 'Arrows', tags: ['dropdown', 'bawah', 'buka', 'expand'], body: `<polyline points="6 9 12 15 18 9"/>` },
      { id: 'ar-06', name: 'chevron-right', category: 'Arrows', tags: ['kanan', 'lanjut', 'more', 'next'], body: `<polyline points="9 18 15 12 9 6"/>` },
      { id: 'ar-07', name: 'refresh-cw', category: 'Arrows', tags: ['muat ulang', 'refresh', 'sync', 'sinkron', 'putar'], body: `<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>` },
      { id: 'ar-08', name: 'external-link', category: 'Arrows', tags: ['tautan luar', 'buka tab baru', 'open', 'link'], body: `<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>` },

      // --- Media (8 icons) ---
      { id: 'md-01', name: 'play', category: 'Media', tags: ['putar', 'mainkan', 'video', 'musik', 'audio'], body: `<polygon points="5 3 19 12 5 21 5 3"/>` },
      { id: 'md-02', name: 'pause', category: 'Media', tags: ['jeda', 'berhenti', 'stop', 'video', 'musik'], body: `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>` },
      { id: 'md-03', name: 'volume-2', category: 'Media', tags: ['suara', 'audio', 'speaker', 'bunyi', 'sound'], body: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>` },
      { id: 'md-04', name: 'camera', category: 'Media', tags: ['kamera', 'foto', 'gambar', 'photo', 'capture'], body: `<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>` },
      { id: 'md-05', name: 'image', category: 'Media', tags: ['gambar', 'foto', 'galeri', 'picture', 'gallery'], body: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>` },
      { id: 'md-06', name: 'video', category: 'Media', tags: ['rekam', 'film', 'kamera', 'movie', 'cam'], body: `<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>` },
      { id: 'md-07', name: 'mic', category: 'Media', tags: ['mikrofon', 'rekam', 'suara', 'voice', 'podcast'], body: `<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>` },
      { id: 'md-08', name: 'headphones', category: 'Media', tags: ['headset', 'musik', 'dengar', 'audio', 'lagu'], body: `<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>` },

      // --- Commerce (8 icons) ---
      { id: 'cm-01', name: 'shopping-cart', category: 'Commerce', tags: ['keranjang', 'belanja', 'toko', 'cart', 'shop', 'beli'], body: `<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>` },
      { id: 'cm-02', name: 'shopping-bag', category: 'Commerce', tags: ['tas belanja', 'belanja', 'bag', 'toko', 'produk'], body: `<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>` },
      { id: 'cm-03', name: 'credit-card', category: 'Commerce', tags: ['kartu kredit', 'pembayaran', 'bayar', 'payment', 'bank'], body: `<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>` },
      { id: 'cm-04', name: 'tag', category: 'Commerce', tags: ['label', 'harga', 'diskon', 'promo', 'price'], body: `<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>` },
      { id: 'cm-05', name: 'dollar-sign', category: 'Commerce', tags: ['uang', 'harga', 'duit', 'money', 'currency'], body: `<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>` },
      { id: 'cm-06', name: 'truck', category: 'Commerce', tags: ['pengiriman', 'kurir', 'kirim', 'delivery', 'shipping'], body: `<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>` },
      { id: 'cm-07', name: 'gift', category: 'Commerce', tags: ['hadiah', 'kado', 'bonus', 'reward', 'present'], body: `<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>` },
      { id: 'cm-08', name: 'package', category: 'Commerce', tags: ['paket', 'box', 'kotak', 'barang', 'order'], body: `<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>` },

      // --- Files (8 icons) ---
      { id: 'fl-01', name: 'file', category: 'Files', tags: ['berkas', 'dokumen', 'document', 'kertas'], body: `<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/>` },
      { id: 'fl-02', name: 'file-text', category: 'Files', tags: ['dokumen teks', 'artikel', 'catatan', 'note', 'berkas'], body: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>` },
      { id: 'fl-03', name: 'folder', category: 'Files', tags: ['direktori', 'map', 'arsip', 'directory'], body: `<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>` },
      { id: 'fl-04', name: 'download', category: 'Files', tags: ['unduh', 'simpan', 'save', 'ambil'], body: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>` },
      { id: 'fl-05', name: 'upload', category: 'Files', tags: ['unggah', 'kirim file', 'import', 'naik'], body: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>` },
      { id: 'fl-06', name: 'trash-2', category: 'Files', tags: ['hapus', 'sampah', 'buang', 'delete', 'remove'], body: `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>` },
      { id: 'fl-07', name: 'copy', category: 'Files', tags: ['salin', 'duplikat', 'clipboard', 'clone'], body: `<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>` },
      { id: 'fl-08', name: 'paperclip', category: 'Files', tags: ['lampiran', 'klip', 'attach', 'attachment'], body: `<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>` },
    
      {
    id: "ui-11",
    name: "calendar",
    category: "UI",
    tags: ["kalender", "tanggal", "jadwal", "date", "schedule", "event"],
    body: `<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`,
  },
  {
    id: "ui-12",
    name: "clock",
    category: "UI",
    tags: ["jam", "waktu", "time", "duration", "timer"],
    body: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  },
  {
    id: "ui-13",
    name: "map-pin",
    category: "UI",
    tags: ["lokasi", "peta", "alamat", "location", "gps", "pin"],
    body: `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>`,
  },
  {
    id: "ui-14",
    name: "sliders",
    category: "UI",
    tags: ["filter", "pengaturan", "kontrol", "settings", "equalizer"],
    body: `<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>`,
  },
  {
    id: "ui-15",
    name: "globe",
    category: "UI",
    tags: ["dunia", "bahasa", "internet", "web", "world", "language"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
  },
  {
    id: "ui-16",
    name: "bookmark",
    category: "UI",
    tags: ["simpan", "favorit", "tandai", "save", "mark"],
    body: `<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>`,
  },
  {
    id: "ar-09",
    name: "repeat",
    category: "Arrows",
    tags: ["tukar", "ulangi", "swap", "loop", "transfer"],
    body: `<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>`,
  },
  {
    id: "ar-10",
    name: "corner-up-left",
    category: "Arrows",
    tags: ["batal", "kembali", "undo", "back", "reply"],
    body: `<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>`,
  },
  {
    id: "ar-11",
    name: "corner-up-right",
    category: "Arrows",
    tags: ["ulang", "maju", "redo", "forward"],
    body: `<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>`,
  },
  {
    id: "ar-12",
    name: "maximize-2",
    category: "Arrows",
    tags: ["perbesar", "layar penuh", "expand", "fullscreen"],
    body: `<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>`,
  },
  {
    id: "ar-13",
    name: "arrow-up-right",
    category: "Arrows",
    tags: ["diagonal", "naik kanan", "trend", "out"],
    body: `<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>`,
  },
  {
    id: "ar-14",
    name: "arrow-down-left",
    category: "Arrows",
    tags: ["diagonal", "turun kiri", "in", "back"],
    body: `<line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/>`,
  },
  {
    id: "md-09",
    name: "volume-x",
    category: "Media",
    tags: ["bisu", "diam", "mute", "silent", "audio"],
    body: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`,
  },
  {
    id: "md-10",
    name: "film",
    category: "Media",
    tags: ["film", "bioskop", "klip", "movie", "cinema"],
    body: `<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>`,
  },
  {
    id: "md-11",
    name: "music",
    category: "Media",
    tags: ["musik", "nada", "lagu", "audio", "song"],
    body: `<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,
  },
  {
    id: "md-12",
    name: "tv",
    category: "Media",
    tags: ["televisi", "layar", "siaran", "monitor", "tv"],
    body: `<rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>`,
  },
  {
    id: "md-13",
    name: "skip-forward",
    category: "Media",
    tags: ["berikutnya", "lanjut", "next", "skip", "lagu"],
    body: `<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>`,
  },
  {
    id: "md-14",
    name: "skip-back",
    category: "Media",
    tags: ["sebelumnya", "kembali", "prev", "previous", "lagu"],
    body: `<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/>`,
  },
  {
    id: "cm-09",
    name: "wallet",
    category: "Commerce",
    tags: ["dompet", "uang", "bayar", "money", "payment", "saldo"],
    body: `<path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/>`,
  },
  {
    id: "cm-10",
    name: "percent",
    category: "Commerce",
    tags: ["diskon", "promo", "persen", "discount", "sale"],
    body: `<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>`,
  },
  {
    id: "cm-11",
    name: "store",
    category: "Commerce",
    tags: ["toko", "warung", "lapak", "shop", "market"],
    body: `<path d="M3 9l1-5h16l1 5"/><path d="M3 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/>`,
  },
  {
    id: "cm-12",
    name: "receipt",
    category: "Commerce",
    tags: ["struk", "nota", "tagihan", "invoice", "bill"],
    body: `<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="13" y2="15"/>`,
  },
  {
    id: "cm-13",
    name: "coins",
    category: "Commerce",
    tags: ["koin", "uang", "tabungan", "saldo", "cash"],
    body: `<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>`,
  },
  {
    id: "cm-14",
    name: "award",
    category: "Commerce",
    tags: ["penghargaan", "medali", "piala", "badge", "reward"],
    body: `<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>`,
  },
  {
    id: "fl-09",
    name: "folder-plus",
    category: "Files",
    tags: ["folder baru", "tambah", "direktori", "new folder"],
    body: `<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/>`,
  },
  {
    id: "fl-10",
    name: "paperclip",
    category: "Files",
    tags: ["lampiran", "klip", "attach", "attachment", "file"],
    body: `<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>`,
  },
  {
    id: "fl-11",
    name: "clipboard",
    category: "Files",
    tags: ["salin", "papan klip", "catatan", "paste", "note"],
    body: `<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>`,
  },
  {
    id: "fl-12",
    name: "archive",
    category: "Files",
    tags: ["arsip", "simpan", "zip", "box", "backup"],
    body: `<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>`,
  },
  {
    id: "fl-13",
    name: "upload-cloud",
    category: "Files",
    tags: ["unggah", "awan", "upload", "backup", "kirim"],
    body: `<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>`,
  },
  {
    id: "fl-14",
    name: "database",
    category: "Files",
    tags: ["basis data", "server", "storage", "sql", "data"],
    body: `<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>`,
  },
  {
    id: "ui-17",
    name: "mail",
    category: "UI",
    tags: ["email", "surat", "pesan", "inbox", "kotak masuk"],
    body: `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>`,
  },
  {
    id: "ui-18",
    name: "phone",
    category: "UI",
    tags: ["telepon", "panggilan", "kontak", "call", "hp"],
    body: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>`,
  },
  {
    id: "ui-19",
    name: "message-square",
    category: "UI",
    tags: ["chat", "obrolan", "komentar", "pesan", "comment"],
    body: `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,
  },
  {
    id: "ui-20",
    name: "eye",
    category: "UI",
    tags: ["mata", "lihat", "tampil", "view", "show", "preview"],
    body: `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`,
  },
  {
    id: "ui-21",
    name: "eye-off",
    category: "UI",
    tags: ["sembunyi", "tutup mata", "hide", "privasi", "hidden"],
    body: `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`,
  },
  {
    id: "ui-22",
    name: "trash-2",
    category: "UI",
    tags: ["hapus", "buang", "sampah", "delete", "remove", "bin"],
    body: `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>`,
  },
  {
    id: "ui-23",
    name: "edit-3",
    category: "UI",
    tags: ["ubah", "edit", "tulis", "pena", "write", "pencil"],
    body: `<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>`,
  },
  {
    id: "ui-24",
    name: "plus",
    category: "UI",
    tags: ["tambah", "baru", "add", "new", "plus"],
    body: `<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`,
  },
  {
    id: "ui-25",
    name: "x",
    category: "UI",
    tags: ["tutup", "batal", "silang", "close", "cancel", "exit"],
    body: `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,
  },
  {
    id: "ui-26",
    name: "info",
    category: "UI",
    tags: ["informasi", "bantuan", "detail", "info", "about"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>`,
  },
  {
    id: "ar-15",
    name: "chevrons-up",
    category: "Arrows",
    tags: ["ganda atas", "naik cepat", "double up", "top"],
    body: `<polyline points="17 11 12 6 7 11"/><polyline points="17 18 12 13 7 18"/>`,
  },
  {
    id: "ar-16",
    name: "chevrons-down",
    category: "Arrows",
    tags: ["ganda bawah", "turun cepat", "double down", "bottom"],
    body: `<polyline points="7 13 12 18 17 13"/><polyline points="7 6 12 11 17 6"/>`,
  },
  {
    id: "ar-17",
    name: "chevrons-left",
    category: "Arrows",
    tags: ["ganda kiri", "awal", "first", "rewind"],
    body: `<polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/>`,
  },
  {
    id: "ar-18",
    name: "chevrons-right",
    category: "Arrows",
    tags: ["ganda kanan", "akhir", "last", "fast forward"],
    body: `<polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/>`,
  },
  {
    id: "ar-19",
    name: "move",
    category: "Arrows",
    tags: ["pindah", "geser", "drag", "arah", "move"],
    body: `<polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/>`,
  },
  {
    id: "ar-20",
    name: "rotate-ccw",
    category: "Arrows",
    tags: ["putar balik", "undo", "reset", "counter clockwise"],
    body: `<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>`,
  },
  {
    id: "ar-21",
    name: "rotate-cw",
    category: "Arrows",
    tags: ["putar searah", "redo", "rotate", "clockwise"],
    body: `<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>`,
  },
  {
    id: "ar-22",
    name: "minimize-2",
    category: "Arrows",
    tags: ["perkecil", "keluar layar penuh", "minimize", "exit fullscreen"],
    body: `<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>`,
  },
  {
    id: "ar-23",
    name: "arrow-up-left",
    category: "Arrows",
    tags: ["diagonal kiri atas", "up left", "back"],
    body: `<line x1="17" y1="17" x2="7" y2="7"/><polyline points="7 17 7 7 17 7"/>`,
  },
  {
    id: "ar-24",
    name: "arrow-down-right",
    category: "Arrows",
    tags: ["diagonal kanan bawah", "down right", "trend down"],
    body: `<line x1="7" y1="7" x2="17" y2="17"/><polyline points="17 7 17 17 7 17"/>`,
  },
  {
    id: "md-15",
    name: "shuffle",
    category: "Media",
    tags: ["acak", "shuffle", "random", "playlist", "musik"],
    body: `<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>`,
  },
  {
    id: "md-16",
    name: "volume",
    category: "Media",
    tags: ["speaker", "suara rendah", "audio", "volume"],
    body: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>`,
  },
  {
    id: "md-17",
    name: "volume-1",
    category: "Media",
    tags: ["suara pelan", "volume kecil", "audio", "sound"],
    body: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>`,
  },
  {
    id: "md-18",
    name: "radio",
    category: "Media",
    tags: ["radio", "sinyal", "siaran", "broadcast", "live"],
    body: `<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/>`,
  },
  {
    id: "md-19",
    name: "disc",
    category: "Media",
    tags: ["cakram", "cd", "vinyl", "album", "musik"],
    body: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>`,
  },
  {
    id: "md-20",
    name: "aperture",
    category: "Media",
    tags: ["lensa", "kamera", "foto", "aperture", "fotografi"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="14.31" y1="8" x2="20.05" y2="17.94"/><line x1="9.69" y1="8" x2="21.17" y2="8"/><line x1="7.38" y1="12" x2="13.12" y2="2.06"/><line x1="9.69" y1="16" x2="3.95" y2="6.06"/><line x1="14.31" y1="16" x2="2.83" y2="16"/><line x1="16.62" y1="12" x2="10.88" y2="21.94"/>`,
  },
  {
    id: "md-21",
    name: "cast",
    category: "Media",
    tags: ["cast", "kirim layar", "chromecast", "tv", "stream"],
    body: `<path d="M2 16.1A5 5 0 0 1 5.9 20M2 12.05A9 9 0 0 1 9.95 20M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><line x1="2" y1="20" x2="2.01" y2="20"/>`,
  },
  {
    id: "md-22",
    name: "youtube",
    category: "Media",
    tags: ["video", "channel", "stream", "putar", "media"],
    body: `<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>`,
  },
  {
    id: "cm-15",
    name: "briefcase",
    category: "Commerce",
    tags: ["koper kerja", "bisnis", "tas kerja", "portofolio", "work"],
    body: `<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
  },
  {
    id: "cm-16",
    name: "trending-up",
    category: "Commerce",
    tags: ["naik", "grafik naik", "pertumbuhan", "profit", "growth"],
    body: `<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>`,
  },
  {
    id: "cm-17",
    name: "trending-down",
    category: "Commerce",
    tags: ["turun", "grafik turun", "penurunan", "loss", "decline"],
    body: `<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>`,
  },
  {
    id: "cm-18",
    name: "pie-chart",
    category: "Commerce",
    tags: ["diagram lingkaran", "statistik", "porsi", "analytics", "chart"],
    body: `<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>`,
  },
  {
    id: "cm-19",
    name: "bar-chart-2",
    category: "Commerce",
    tags: ["grafik batang", "statistik", "laporan", "penjualan", "stats"],
    body: `<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>`,
  },
  {
    id: "cm-20",
    name: "landmark",
    category: "Commerce",
    tags: ["bank", "keuangan", "gedung", "lembaga", "finance"],
    body: `<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>`,
  },
  {
    id: "cm-21",
    name: "ticket",
    category: "Commerce",
    tags: ["tiket", "kupon", "voucher", "pass", "karcis"],
    body: `<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>`,
  },
  {
    id: "cm-22",
    name: "scan",
    category: "Commerce",
    tags: ["pindai", "barcode", "qr", "scan", "kode"],
    body: `<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>`,
  },
  {
    id: "fl-15",
    name: "file-text",
    category: "Files",
    tags: ["dokumen teks", "artikel", "surat", "teks", "doc"],
    body: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>`,
  },
  {
    id: "fl-16",
    name: "file-plus",
    category: "Files",
    tags: ["file baru", "buat dokumen", "tambah file", "new file"],
    body: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/>`,
  },
  {
    id: "fl-17",
    name: "folder",
    category: "Files",
    tags: ["folder", "berkas", "direktori", "directory", "arsip"],
    body: `<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>`,
  },
  {
    id: "fl-18",
    name: "copy",
    category: "Files",
    tags: ["salin", "gandakan", "duplikat", "copy", "duplicate"],
    body: `<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,
  },
  {
    id: "fl-19",
    name: "download-cloud",
    category: "Files",
    tags: ["unduh awan", "download", "simpan", "cloud"],
    body: `<polyline points="8 17 12 21 16 17"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29"/>`,
  },
  {
    id: "fl-20",
    name: "hard-drive",
    category: "Files",
    tags: ["penyimpanan", "disk", "hdd", "ssd", "storage"],
    body: `<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>`,
  },
  {
    id: "fl-21",
    name: "file-check",
    category: "Files",
    tags: ["file selesai", "terverifikasi", "cek dokumen", "approved"],
    body: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/>`,
  },
  {
    id: "fl-22",
    name: "file-minus",
    category: "Files",
    tags: ["hapus isi file", "kurang", "remove", "file minus"],
    body: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/>`,
  },
  {
    id: "fl-23",
    name: "file-x",
    category: "Files",
    tags: ["file gagal", "tolak dokumen", "error file", "close file"],
    body: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9.5" y1="12.5" x2="14.5" y2="17.5"/><line x1="14.5" y1="12.5" x2="9.5" y2="17.5"/>`,
  },
  {
    id: "fl-24",
    name: "folder-minus",
    category: "Files",
    tags: ["folder kurang", "hapus folder", "folder minus"],
    body: `<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="9" y1="14" x2="15" y2="14"/>`,
  },
  {
    id: "ui-27",
    name: "sun",
    category: "UI",
    tags: ["matahari", "terang", "light", "siang", "cerah"],
    body: `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`,
  },
  {
    id: "ui-28",
    name: "moon",
    category: "UI",
    tags: ["bulan", "gelap", "dark", "malam", "night"],
    body: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`,
  },
  {
    id: "ui-29",
    name: "wifi",
    category: "UI",
    tags: ["sinyal", "internet", "jaringan", "network", "online"],
    body: `<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>`,
  },
  {
    id: "ui-30",
    name: "bluetooth",
    category: "UI",
    tags: ["nirkabel", "koneksi", "wireless", "device", "pairing"],
    body: `<polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/>`,
  },
  {
    id: "ui-31",
    name: "battery",
    category: "UI",
    tags: ["baterai", "daya", "power", "charge", "energi"],
    body: `<rect x="1" y="6" width="18" height="12" rx="2" ry="2"/><line x1="23" y1="13" x2="23" y2="11"/>`,
  },
  {
    id: "ui-32",
    name: "shield",
    category: "UI",
    tags: ["perisai", "keamanan", "aman", "security", "protect"],
    body: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`,
  },
  {
    id: "ui-33",
    name: "key",
    category: "UI",
    tags: ["kunci", "akses", "sandi", "password", "auth"],
    body: `<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>`,
  },
  {
    id: "ui-34",
    name: "unlock",
    category: "UI",
    tags: ["buka kunci", "gembok terbuka", "open", "access"],
    body: `<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>`,
  },
  {
    id: "ui-35",
    name: "filter",
    category: "UI",
    tags: ["saring", "filter", "pilah", "sort", "funnel"],
    body: `<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>`,
  },
  {
    id: "ui-36",
    name: "grid",
    category: "UI",
    tags: ["kisi", "kotak", "tampilan", "layout", "apps"],
    body: `<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>`,
  },
  {
    id: "ui-37",
    name: "list",
    category: "UI",
    tags: ["daftar", "list", "urutan", "bullet", "menu"],
    body: `<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>`,
  },
  {
    id: "ui-38",
    name: "layers",
    category: "UI",
    tags: ["lapisan", "stack", "tumpuk", "desain", "layer"],
    body: `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
  },
  {
    id: "ui-39",
    name: "layout",
    category: "UI",
    tags: ["tata letak", "halaman", "template", "grid", "ui"],
    body: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>`,
  },
  {
    id: "ui-40",
    name: "sidebar",
    category: "UI",
    tags: ["panel samping", "navigasi", "drawer", "menu"],
    body: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/>`,
  },
  {
    id: "ui-41",
    name: "more-horizontal",
    category: "UI",
    tags: ["lainnya", "opsi", "titik tiga", "menu", "dots"],
    body: `<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>`,
  },
  {
    id: "ui-42",
    name: "more-vertical",
    category: "UI",
    tags: ["opsi", "titik tiga vertikal", "menu", "kebab"],
    body: `<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>`,
  },
  {
    id: "ui-43",
    name: "help-circle",
    category: "UI",
    tags: ["bantuan", "tanya", "faq", "help", "support"],
    body: `<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,
  },
  {
    id: "ui-44",
    name: "alert-circle",
    category: "UI",
    tags: ["peringatan", "error", "penting", "warning", "alert"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>`,
  },
  {
    id: "ui-45",
    name: "alert-triangle",
    category: "UI",
    tags: ["bahaya", "peringatan", "caution", "warning", "segitiga"],
    body: `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,
  },
  {
    id: "ui-46",
    name: "power",
    category: "UI",
    tags: ["matikan", "nyalakan", "daya", "off", "shutdown"],
    body: `<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/>`,
  },
  {
    id: "ar-25",
    name: "arrow-up-circle",
    category: "Arrows",
    tags: ["panah atas bulat", "naik", "upload", "top"],
    body: `<circle cx="12" cy="12" r="10"/><polyline points="16 12 12 8 8 12"/><line x1="12" y1="16" x2="12" y2="8"/>`,
  },
  {
    id: "ar-26",
    name: "arrow-down-circle",
    category: "Arrows",
    tags: ["panah bawah bulat", "turun", "download", "bottom"],
    body: `<circle cx="12" cy="12" r="10"/><polyline points="8 12 12 16 16 12"/><line x1="12" y1="8" x2="12" y2="16"/>`,
  },
  {
    id: "ar-27",
    name: "arrow-left-circle",
    category: "Arrows",
    tags: ["panah kiri bulat", "kembali", "back", "prev"],
    body: `<circle cx="12" cy="12" r="10"/><polyline points="12 8 8 12 12 16"/><line x1="16" y1="12" x2="8" y2="12"/>`,
  },
  {
    id: "ar-28",
    name: "arrow-right-circle",
    category: "Arrows",
    tags: ["panah kanan bulat", "lanjut", "next", "forward"],
    body: `<circle cx="12" cy="12" r="10"/><polyline points="12 16 16 12 12 8"/><line x1="8" y1="12" x2="16" y2="12"/>`,
  },
  {
    id: "ar-29",
    name: "corner-down-left",
    category: "Arrows",
    tags: ["enter", "balik", "kiri bawah", "return"],
    body: `<polyline points="9 10 4 15 9 20"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>`,
  },
  {
    id: "ar-30",
    name: "corner-down-right",
    category: "Arrows",
    tags: ["belok kanan", "kanan bawah", "forward", "indent"],
    body: `<polyline points="15 10 20 15 15 20"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>`,
  },
  {
    id: "ar-31",
    name: "corner-left-up",
    category: "Arrows",
    tags: ["sudut kiri atas", "naik kiri", "turn"],
    body: `<polyline points="14 9 9 4 4 9"/><path d="M20 20h-7a4 4 0 0 1-4-4V4"/>`,
  },
  {
    id: "ar-32",
    name: "corner-right-up",
    category: "Arrows",
    tags: ["sudut kanan atas", "naik kanan", "turn"],
    body: `<polyline points="10 9 15 4 20 9"/><path d="M4 20h7a4 4 0 0 0 4-4V4"/>`,
  },
  {
    id: "ar-33",
    name: "log-in",
    category: "Arrows",
    tags: ["masuk", "login", "sign in", "akses"],
    body: `<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>`,
  },
  {
    id: "ar-34",
    name: "log-out",
    category: "Arrows",
    tags: ["keluar", "logout", "sign out", "exit"],
    body: `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>`,
  },
  {
    id: "ar-35",
    name: "share-2",
    category: "Arrows",
    tags: ["bagikan", "share", "kirim", "network"],
    body: `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>`,
  },
  {
    id: "ar-36",
    name: "navigation",
    category: "Arrows",
    tags: ["navigasi", "kompas", "arah", "gps", "map"],
    body: `<polygon points="3 11 22 2 13 21 11 13 3 11"/>`,
  },
  {
    id: "md-23",
    name: "play-circle",
    category: "Media",
    tags: ["putar bulat", "video", "mainkan", "play"],
    body: `<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>`,
  },
  {
    id: "md-24",
    name: "pause-circle",
    category: "Media",
    tags: ["jeda bulat", "stop", "pause", "video"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="10" y1="15" x2="10" y2="9"/><line x1="14" y1="15" x2="14" y2="9"/>`,
  },
  {
    id: "md-25",
    name: "stop-circle",
    category: "Media",
    tags: ["berhenti", "stop", "rekam", "kotak"],
    body: `<circle cx="12" cy="12" r="10"/><rect x="9" y="9" width="6" height="6"/>`,
  },
  {
    id: "md-26",
    name: "fast-forward",
    category: "Media",
    tags: ["percepat", "maju cepat", "next", "forward"],
    body: `<polygon points="13 19 22 12 13 5 13 19"/><polygon points="2 19 11 12 2 5 2 19"/>`,
  },
  {
    id: "md-27",
    name: "rewind",
    category: "Media",
    tags: ["mundur cepat", "kembali", "prev", "back"],
    body: `<polygon points="11 19 2 12 11 5 11 19"/><polygon points="22 19 13 12 22 5 22 19"/>`,
  },
  {
    id: "md-28",
    name: "mic-off",
    category: "Media",
    tags: ["bisu", "mikrofon mati", "mute", "voice off"],
    body: `<line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>`,
  },
  {
    id: "md-29",
    name: "video-off",
    category: "Media",
    tags: ["kamera mati", "video off", "no cam", "meeting"],
    body: `<path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"/><line x1="1" y1="1" x2="23" y2="23"/>`,
  },
  {
    id: "md-30",
    name: "camera-off",
    category: "Media",
    tags: ["foto mati", "kamera nonaktif", "no photo"],
    body: `<line x1="1" y1="1" x2="23" y2="23"/><path d="M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34m-7.72-2.06a4 4 0 1 1-5.56-5.56"/>`,
  },
  {
    id: "md-31",
    name: "speaker",
    category: "Media",
    tags: ["pengeras suara", "audio", "musik", "sound"],
    body: `<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><circle cx="12" cy="14" r="4"/><line x1="12" y1="6" x2="12.01" y2="6"/>`,
  },
  {
    id: "md-32",
    name: "airplay",
    category: "Media",
    tags: ["airplay", "kirim layar", "stream", "tv"],
    body: `<path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"/><polygon points="12 15 17 21 7 21 12 15"/>`,
  },
  {
    id: "md-33",
    name: "monitor",
    category: "Media",
    tags: ["layar", "komputer", "desktop", "screen", "pc"],
    body: `<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>`,
  },
  {
    id: "md-34",
    name: "smartphone",
    category: "Media",
    tags: ["hp", "ponsel", "mobile", "phone", "layar"],
    body: `<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>`,
  },
  {
    id: "cm-23",
    name: "badge-percent",
    category: "Commerce",
    tags: ["promo", "diskon", "label harga", "sale"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/>`,
  },
  {
    id: "cm-24",
    name: "banknote",
    category: "Commerce",
    tags: ["uang kertas", "tunai", "cash", "bayar", "rupiah"],
    body: `<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>`,
  },
  {
    id: "cm-25",
    name: "calculator",
    category: "Commerce",
    tags: ["kalkulator", "hitung", "keuangan", "pajak", "math"],
    body: `<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>`,
  },
  {
    id: "cm-26",
    name: "box",
    category: "Commerce",
    tags: ["kotak", "kardus", "paket", "gudang", "produk"],
    body: `<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>`,
  },
  {
    id: "cm-27",
    name: "building",
    category: "Commerce",
    tags: ["gedung", "kantor", "perusahaan", "office", "bisnis"],
    body: `<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>`,
  },
  {
    id: "cm-28",
    name: "bar-chart",
    category: "Commerce",
    tags: ["grafik", "batang", "laporan", "omzet", "chart"],
    body: `<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>`,
  },
  {
    id: "cm-29",
    name: "activity",
    category: "Commerce",
    tags: ["aktivitas", "grafik", "performa", "pulse", "monitor"],
    body: `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>`,
  },
  {
    id: "cm-30",
    name: "target",
    category: "Commerce",
    tags: ["target", "sasaran", "tujuan", "goal", "marketing"],
    body: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
  },
  {
    id: "cm-31",
    name: "thumbs-up",
    category: "Commerce",
    tags: ["jempol", "suka", "review", "rating", "bagus"],
    body: `<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>`,
  },
  {
    id: "cm-32",
    name: "thumbs-down",
    category: "Commerce",
    tags: ["tidak suka", "dislike", "review", "buruk"],
    body: `<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/>`,
  },
  {
    id: "cm-33",
    name: "compass",
    category: "Commerce",
    tags: ["kompas", "eksplor", "arah", "explore", "discover"],
    body: `<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`,
  },
  {
    id: "cm-34",
    name: "zap",
    category: "Commerce",
    tags: ["petir", "cepat", "flash sale", "kilat", "energi"],
    body: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
  },
  {
    id: "cm-35",
    name: "shield-check",
    category: "Commerce",
    tags: ["garansi", "aman", "terverifikasi", "trust", "verified"],
    body: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>`,
  },
  {
    id: "fl-25",
    name: "book",
    category: "Files",
    tags: ["buku", "panduan", "baca", "book", "docs"],
    body: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`,
  },
  {
    id: "fl-26",
    name: "book-open",
    category: "Files",
    tags: ["buku terbuka", "baca", "artikel", "manual", "read"],
    body: `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
  },
  {
    id: "fl-27",
    name: "bookmark-plus",
    category: "Files",
    tags: ["simpan baru", "tandai", "save", "add bookmark"],
    body: `<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><line x1="12" y1="7" x2="12" y2="13"/><line x1="15" y1="10" x2="9" y2="10"/>`,
  },
  {
    id: "fl-28",
    name: "code",
    category: "Files",
    tags: ["kode", "html", "pemrograman", "dev", "script"],
    body: `<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>`,
  },
  {
    id: "fl-29",
    name: "terminal",
    category: "Files",
    tags: ["terminal", "console", "cli", "kode", "cmd"],
    body: `<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>`,
  },
  {
    id: "fl-30",
    name: "git-branch",
    category: "Files",
    tags: ["git", "branch", "cabang", "versi", "repo"],
    body: `<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>`,
  },
  {
    id: "fl-31",
    name: "git-commit",
    category: "Files",
    tags: ["git", "commit", "riwayat", "versi", "save"],
    body: `<circle cx="12" cy="12" r="4"/><line x1="1.05" y1="12" x2="7" y2="12"/><line x1="17.01" y1="12" x2="22.96" y2="12"/>`,
  },
  {
    id: "fl-32",
    name: "server",
    category: "Files",
    tags: ["server", "hosting", "database", "cloud", "rack"],
    body: `<rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>`,
  },
  {
    id: "fl-33",
    name: "cloud",
    category: "Files",
    tags: ["awan", "cloud", "storage", "online", "backup"],
    body: `<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>`,
  },
  {
    id: "fl-34",
    name: "inbox",
    category: "Files",
    tags: ["kotak masuk", "pesan", "dokumen", "inbox", "surat"],
    body: `<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>`,
  },
  {
    id: "fl-35",
    name: "printer",
    category: "Files",
    tags: ["cetak", "print", "dokumen", "kertas", "printer"],
    body: `<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>`,
  },
  {
    id: "fl-36",
    name: "scissors",
    category: "Files",
    tags: ["gunting", "potong", "cut", "edit", "trim"],
    body: `<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>`,
  },
  {
    id: "fl-37",
    name: "save",
    category: "Files",
    tags: ["simpan", "disket", "floppy", "save", "backup"],
    body: `<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>`,
  },
  {
    id: "ui-47",
    name: "flag",
    category: "UI",
    tags: ["bendera", "lapor", "tandai", "report", "milestone"],
    body: `<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>`,
  },
  {
    id: "ui-48",
    name: "pin",
    category: "UI",
    tags: ["sematkan", "paku", "pin", "penting", "tancap"],
    body: `<line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>`,
  },
  {
    id: "ui-49",
    name: "check",
    category: "UI",
    tags: ["centang", "benar", "ok", "selesai", "done"],
    body: `<polyline points="20 6 9 17 4 12"/>`,
  },
  {
    id: "ui-50",
    name: "minus",
    category: "UI",
    tags: ["kurang", "hapus", "minus", "strip", "remove"],
    body: `<line x1="5" y1="12" x2="19" y2="12"/>`,
  },
  {
    id: "ui-51",
    name: "plus-circle",
    category: "UI",
    tags: ["tambah bulat", "baru", "add", "create"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>`,
  },
  {
    id: "ui-52",
    name: "minus-circle",
    category: "UI",
    tags: ["kurang bulat", "hapus", "remove", "minus"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/>`,
  },
  {
    id: "ui-53",
    name: "x-circle",
    category: "UI",
    tags: ["silang bulat", "tutup", "batal", "error", "close"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>`,
  },
  {
    id: "ui-54",
    name: "plus-square",
    category: "UI",
    tags: ["tambah kotak", "baru", "add", "box"],
    body: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>`,
  },
  {
    id: "ui-55",
    name: "minus-square",
    category: "UI",
    tags: ["kurang kotak", "hapus", "remove", "minus"],
    body: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="8" y1="12" x2="16" y2="12"/>`,
  },
  {
    id: "ui-56",
    name: "x-square",
    category: "UI",
    tags: ["silang kotak", "tutup", "batal", "close"],
    body: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/>`,
  },
  {
    id: "ui-57",
    name: "check-square",
    category: "UI",
    tags: ["checkbox", "centang kotak", "tugas", "selesai", "todo"],
    body: `<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>`,
  },
  {
    id: "ui-58",
    name: "toggle-left",
    category: "UI",
    tags: ["saklar mati", "off", "switch", "toggle"],
    body: `<rect x="1" y="5" width="22" height="14" rx="7" ry="7"/><circle cx="8" cy="12" r="3"/>`,
  },
  {
    id: "ui-59",
    name: "toggle-right",
    category: "UI",
    tags: ["saklar nyala", "on", "switch", "toggle"],
    body: `<rect x="1" y="5" width="22" height="14" rx="7" ry="7"/><circle cx="16" cy="12" r="3"/>`,
  },
  {
    id: "ui-60",
    name: "maximize",
    category: "UI",
    tags: ["perbesar", "penuh", "fullscreen", "zoom"],
    body: `<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>`,
  },
  {
    id: "ui-61",
    name: "minimize",
    category: "UI",
    tags: ["perkecil", "kecilkan", "exit", "window"],
    body: `<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>`,
  },
  {
    id: "ui-62",
    name: "zoom-in",
    category: "UI",
    tags: ["perbesar", "kaca pembesar", "zoom in", "lihat dekat"],
    body: `<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>`,
  },
  {
    id: "ui-63",
    name: "zoom-out",
    category: "UI",
    tags: ["perkecil", "kaca pembesar", "zoom out", "jauh"],
    body: `<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/>`,
  },
  {
    id: "ui-64",
    name: "command",
    category: "UI",
    tags: ["shortcut", "mac", "cmd", "perintah", "keyboard"],
    body: `<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>`,
  },
  {
    id: "ui-65",
    name: "hash",
    category: "UI",
    tags: ["pagar", "tagar", "hashtag", "nomor", "number"],
    body: `<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>`,
  },
  {
    id: "ui-66",
    name: "at-sign",
    category: "UI",
    tags: ["keong", "email", "mention", "akun", "at"],
    body: `<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>`,
  },
  {
    id: "ar-37",
    name: "chevron-up",
    category: "Arrows",
    tags: ["atas", "tutup", "collapse", "up"],
    body: `<polyline points="18 15 12 9 6 15"/>`,
  },
  {
    id: "ar-38",
    name: "chevron-left",
    category: "Arrows",
    tags: ["kiri", "sebelumnya", "back", "prev"],
    body: `<polyline points="15 18 9 12 15 6"/>`,
  },
  {
    id: "ar-39",
    name: "arrow-up-from-line",
    category: "Arrows",
    tags: ["unggah", "naik garis", "upload", "eject"],
    body: `<path d="m18 9-6-6-6 6"/><path d="M12 3v14"/><path d="M5 21h14"/>`,
  },
  {
    id: "ar-40",
    name: "arrow-down-to-line",
    category: "Arrows",
    tags: ["unduh", "turun garis", "download", "save"],
    body: `<path d="M12 17V3"/><path d="m6 11 6 6 6-6"/><path d="M19 21H5"/>`,
  },
  {
    id: "ar-41",
    name: "arrow-right-to-line",
    category: "Arrows",
    tags: ["kanan batas", "akhir", "next", "end"],
    body: `<path d="M17 12H3"/><path d="m11 18 6-6-6-6"/><path d="M21 5v14"/>`,
  },
  {
    id: "ar-42",
    name: "arrow-left-from-line",
    category: "Arrows",
    tags: ["kiri batas", "awal", "back", "start"],
    body: `<path d="m9 6-6 6 6 6"/><path d="M3 12h14"/><path d="M21 19V5"/>`,
  },
  {
    id: "ar-43",
    name: "arrow-left-right",
    category: "Arrows",
    tags: ["tukar", "bolak balik", "swap", "exchange"],
    body: `<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>`,
  },
  {
    id: "ar-44",
    name: "arrow-up-down",
    category: "Arrows",
    tags: ["urutkan", "atas bawah", "sort", "vertical"],
    body: `<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>`,
  },
  {
    id: "ar-45",
    name: "move-up",
    category: "Arrows",
    tags: ["pindah atas", "naik", "up", "arrow"],
    body: `<path d="M8 6L12 2L16 6"/><path d="M12 2V22"/>`,
  },
  {
    id: "ar-46",
    name: "move-down",
    category: "Arrows",
    tags: ["pindah bawah", "turun", "down", "arrow"],
    body: `<path d="M8 18L12 22L16 18"/><path d="M12 2V22"/>`,
  },
  {
    id: "ar-47",
    name: "move-left",
    category: "Arrows",
    tags: ["pindah kiri", "kiri", "left", "arrow"],
    body: `<path d="M6 8L2 12L6 16"/><path d="M2 12H22"/>`,
  },
  {
    id: "ar-48",
    name: "move-right",
    category: "Arrows",
    tags: ["pindah kanan", "kanan", "right", "arrow"],
    body: `<path d="M18 8L22 12L18 16"/><path d="M2 12H22"/>`,
  },
  {
    id: "ar-49",
    name: "undo",
    category: "Arrows",
    tags: ["batal", "kembali", "undo", "back"],
    body: `<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>`,
  },
  {
    id: "ar-50",
    name: "redo",
    category: "Arrows",
    tags: ["ulang", "maju", "redo", "forward"],
    body: `<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>`,
  },
  {
    id: "ar-51",
    name: "refresh-ccw",
    category: "Arrows",
    tags: ["muat ulang", "putar balik", "sync", "reload"],
    body: `<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>`,
  },
  {
    id: "ar-52",
    name: "repeat-1",
    category: "Arrows",
    tags: ["ulangi satu", "loop 1", "musik", "repeat"],
    body: `<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>`,
  },
  {
    id: "ar-53",
    name: "merge",
    category: "Arrows",
    tags: ["gabung", "merge", "git", "satu"],
    body: `<path d="m8 6 4-4 4 4"/><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"/><path d="m20 22-5-5"/>`,
  },
  {
    id: "ar-54",
    name: "split",
    category: "Arrows",
    tags: ["pisah", "bagi", "split", "cabang"],
    body: `<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>`,
  },
  {
    id: "ar-55",
    name: "reply",
    category: "Arrows",
    tags: ["balas", "jawab", "reply", "pesan"],
    body: `<polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>`,
  },
  {
    id: "ar-56",
    name: "forward",
    category: "Arrows",
    tags: ["teruskan", "kirim ulang", "forward", "share"],
    body: `<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>`,
  },
  {
    id: "md-35",
    name: "tablet",
    category: "Media",
    tags: ["tablet", "ipad", "layar", "device"],
    body: `<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>`,
  },
  {
    id: "md-36",
    name: "laptop",
    category: "Media",
    tags: ["laptop", "komputer", "notebook", "kerja"],
    body: `<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>`,
  },
  {
    id: "md-37",
    name: "tv-2",
    category: "Media",
    tags: ["televisi", "monitor", "layar lebar", "screen"],
    body: `<path d="M7 21h10"/><rect x="2" y="3" width="20" height="14" rx="2"/>`,
  },
  {
    id: "md-38",
    name: "clapperboard",
    category: "Media",
    tags: ["film", "syuting", "bioskop", "movie", "video"],
    body: `<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>`,
  },
  {
    id: "md-39",
    name: "image-plus",
    category: "Media",
    tags: ["tambah gambar", "unggah foto", "add photo"],
    body: `<path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/><line x1="16" y1="5" x2="22" y2="5"/><line x1="19" y1="2" x2="19" y2="8"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>`,
  },
  {
    id: "md-40",
    name: "image-off",
    category: "Media",
    tags: ["tanpa gambar", "foto rusak", "no image"],
    body: `<line x1="2" y1="2" x2="22" y2="22"/><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"/><line x1="13.5" y1="13.5" x2="6" y2="21"/><line x1="18" y1="12" x2="21" y2="15"/><path d="M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"/><path d="M21 15V5a2 2 0 0 0-2-2H9"/>`,
  },
  {
    id: "md-41",
    name: "album",
    category: "Media",
    tags: ["album", "galeri", "koleksi", "musik", "foto"],
    body: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><polyline points="11 3 11 11 14 8 17 11 17 3"/>`,
  },
  {
    id: "md-42",
    name: "podcast",
    category: "Media",
    tags: ["podcast", "audio", "siaran", "suara", "radio"],
    body: `<path d="M16.85 18.58a9 9 0 1 0-9.7 0"/><path d="M8 14a5 5 0 1 1 8 0"/><circle cx="12" cy="11" r="1"/><path d="M13 17a1 1 0 1 0-2 0l.5 4.5a.5.5 0 1 0 1 0Z"/>`,
  },
  {
    id: "md-43",
    name: "list-music",
    category: "Media",
    tags: ["playlist", "daftar lagu", "musik", "audio"],
    body: `<path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/>`,
  },
  {
    id: "md-44",
    name: "list-video",
    category: "Media",
    tags: ["daftar video", "playlist", "film", "media"],
    body: `<path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/><path d="m16 12 5 3-5 3v-6Z"/>`,
  },
  {
    id: "md-45",
    name: "subtitles",
    category: "Media",
    tags: ["teks terjemahan", "caption", "subtitle", "cc"],
    body: `<path d="M7 13h4"/><path d="M15 13h2"/><path d="M7 9h2"/><path d="M13 9h4"/><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>`,
  },
  {
    id: "md-46",
    name: "sliders-horizontal",
    category: "Media",
    tags: ["equalizer", "audio", "atur", "kontrol"],
    body: `<line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/><line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="22"/>`,
  },
  {
    id: "md-47",
    name: "mic-2",
    category: "Media",
    tags: ["mikrofon", "nyanyi", "vokal", "studio"],
    body: `<path d="m12 8-9.04 9.06a2.82 2.82 0 1 0 3.98 3.98L16 12"/><circle cx="17" cy="7" r="5"/>`,
  },
  {
    id: "md-48",
    name: "palette",
    category: "Media",
    tags: ["warna", "palet", "desain", "seni", "art"],
    body: `<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>`,
  },
  {
    id: "md-49",
    name: "brush",
    category: "Media",
    tags: ["kuas", "lukis", "desain", "gambar", "paint"],
    body: `<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>`,
  },
  {
    id: "md-50",
    name: "crop",
    category: "Media",
    tags: ["potong gambar", "crop", "edit foto", "ukuran"],
    body: `<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>`,
  },
  {
    id: "md-51",
    name: "focus",
    category: "Media",
    tags: ["fokus", "bidik", "kamera", "target"],
    body: `<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>`,
  },
  {
    id: "md-52",
    name: "contrast",
    category: "Media",
    tags: ["kontras", "gelap terang", "edit", "tema"],
    body: `<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>`,
  },
  {
    id: "md-53",
    name: "sparkles",
    category: "Media",
    tags: ["kilau", "bintang", "efek", "ai", "magic"],
    body: `<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>`,
  },
  {
    id: "md-54",
    name: "wand-2",
    category: "Media",
    tags: ["tongkat sihir", "otomatis", "edit", "magic"],
    body: `<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>`,
  },
  {
    id: "cm-36",
    name: "shopping-basket",
    category: "Commerce",
    tags: ["keranjang", "belanja", "pasar", "basket"],
    body: `<path d="m5 11 4-7"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8c.9 0 1.8-.7 2-1.6l1.7-7.4"/><path d="m9 11 1 9"/><path d="M4.5 15.5h15"/><path d="m15 11-1 9"/>`,
  },
  {
    id: "cm-37",
    name: "scale",
    category: "Commerce",
    tags: ["timbangan", "berat", "adil", "banding", "hukum"],
    body: `<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>`,
  },
  {
    id: "cm-38",
    name: "package-check",
    category: "Commerce",
    tags: ["paket sampai", "selesai", "diterima", "delivered"],
    body: `<path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/>`,
  },
  {
    id: "cm-39",
    name: "package-plus",
    category: "Commerce",
    tags: ["tambah produk", "stok masuk", "paket baru"],
    body: `<path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/>`,
  },
  {
    id: "cm-40",
    name: "package-minus",
    category: "Commerce",
    tags: ["kurang stok", "paket keluar", "retur"],
    body: `<path d="M16 16h6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/>`,
  },
  {
    id: "cm-41",
    name: "package-search",
    category: "Commerce",
    tags: ["lacak paket", "resi", "cek barang", "track"],
    body: `<path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/><circle cx="18.5" cy="15.5" r="2.5"/><path d="M20.27 17.27 22 19"/>`,
  },
  {
    id: "cm-42",
    name: "qr-code",
    category: "Commerce",
    tags: ["qris", "kode qr", "bayar", "scan"],
    body: `<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>`,
  },
  {
    id: "cm-43",
    name: "barcode",
    category: "Commerce",
    tags: ["barcode", "sku", "produk", "kasir", "scan"],
    body: `<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>`,
  },
  {
    id: "cm-44",
    name: "tags",
    category: "Commerce",
    tags: ["label", "kategori", "diskon", "harga"],
    body: `<path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"/><path d="M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="6.5" cy="9.5" r=".5"/>`,
  },
  {
    id: "cm-45",
    name: "handshake",
    category: "Commerce",
    tags: ["kerjasama", "deal", "sepakat", "bisnis", "partner"],
    body: `<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>`,
  },
  {
    id: "cm-46",
    name: "badge-check",
    category: "Commerce",
    tags: ["terverifikasi", "resmi", "official", "verified"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>`,
  },
  {
    id: "cm-47",
    name: "piggy-bank",
    category: "Commerce",
    tags: ["celengan", "tabungan", "hemat", "saving"],
    body: `<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2h0V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h0"/>`,
  },
  {
    id: "cm-48",
    name: "line-chart",
    category: "Commerce",
    tags: ["grafik garis", "tren", "laporan", "analytics"],
    body: `<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>`,
  },
  {
    id: "cm-49",
    name: "area-chart",
    category: "Commerce",
    tags: ["grafik area", "statistik", "data", "laporan"],
    body: `<path d="M3 3v18h18"/><path d="M7 12v5h12V8l-5 5-4-4Z"/>`,
  },
  {
    id: "cm-50",
    name: "warehouse",
    category: "Commerce",
    tags: ["gudang", "stok", "penyimpanan", "inventory"],
    body: `<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect x="6" y="10" width="12" height="12"/>`,
  },
  {
    id: "cm-51",
    name: "gem",
    category: "Commerce",
    tags: ["permata", "premium", "mewah", "berlian", "pro"],
    body: `<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>`,
  },
  {
    id: "cm-52",
    name: "crown",
    category: "Commerce",
    tags: ["mahkota", "vip", "terbaik", "juara", "premium"],
    body: `<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>`,
  },
  {
    id: "cm-53",
    name: "trophy",
    category: "Commerce",
    tags: ["piala", "juara", "menang", "reward", "hadiah"],
    body: `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>`,
  },
  {
    id: "cm-54",
    name: "megaphone",
    category: "Commerce",
    tags: ["pengumuman", "iklan", "promosi", "marketing", "promo"],
    body: `<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>`,
  },
  {
    id: "cm-55",
    name: "medal",
    category: "Commerce",
    tags: ["medali", "penghargaan", "lencana", "juara"],
    body: `<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>`,
  },
  {
    id: "fl-38",
    name: "file-code",
    category: "Files",
    tags: ["file kode", "script", "json", "html", "css"],
    body: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/>`,
  },
  {
    id: "fl-39",
    name: "file-json",
    category: "Files",
    tags: ["json", "data", "config", "api", "file"],
    body: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"/><path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"/>`,
  },
  {
    id: "fl-40",
    name: "file-spreadsheet",
    category: "Files",
    tags: ["excel", "tabel", "csv", "sheet", "laporan"],
    body: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h2"/><path d="M8 17h2"/><path d="M14 13h2"/><path d="M14 17h2"/>`,
  },
  {
    id: "fl-41",
    name: "file-archive",
    category: "Files",
    tags: ["zip", "rar", "kompres", "arsip", "bundle"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"/><polyline points="14 2 14 8 20 8"/><path d="M10 20v-1a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0Z"/><path d="M10 7h4"/><path d="M10 11h4"/><path d="M10 15h4"/>`,
  },
  {
    id: "fl-42",
    name: "file-image",
    category: "Files",
    tags: ["file gambar", "png", "jpg", "svg", "foto"],
    body: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="13" r="2"/><path d="m20 17-1.09-1.09a2 2 0 0 0-2.82 0L10 22"/>`,
  },
  {
    id: "fl-43",
    name: "file-audio",
    category: "Files",
    tags: ["file suara", "mp3", "wav", "audio", "musik"],
    body: `<path d="M17.5 22h.5c.5 0 1-.2 1.4-.6.4-.4.6-.9.6-1.4V7.5L14.5 2H6c-.5 0-1 .2-1.4.6C4.2 3 4 3.5 4 4v3"/><polyline points="14 2 14 8 20 8"/><path d="M10 20v-1a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0Z"/><path d="M6 20v-1a2 2 0 1 0-4 0v1a2 2 0 1 0 4 0Z"/><path d="M2 19v-3a6 6 0 0 1 12 0v3"/>`,
  },
  {
    id: "fl-44",
    name: "file-video",
    category: "Files",
    tags: ["file video", "mp4", "film", "klip", "media"],
    body: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m10 11 5 3-5 3v-6Z"/>`,
  },
  {
    id: "fl-45",
    name: "folder-open",
    category: "Files",
    tags: ["folder terbuka", "buka", "direktori", "open"],
    body: `<path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"/>`,
  },
  {
    id: "fl-46",
    name: "folder-check",
    category: "Files",
    tags: ["folder selesai", "aman", "terverifikasi", "checked"],
    body: `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="m9 13 2 2 4-4"/>`,
  },
  {
    id: "fl-47",
    name: "folder-lock",
    category: "Files",
    tags: ["folder rahasia", "terkunci", "privasi", "lock"],
    body: `<rect width="8" height="5" x="14" y="17" rx="1"/><path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"/><path d="M20 17v-2a2 2 0 1 0-4 0v2"/>`,
  },
  {
    id: "fl-48",
    name: "files",
    category: "Files",
    tags: ["banyak file", "dokumen", "tumpukan", "copies"],
    body: `<path d="M15.5 2H8.6c-.4 0-.8.2-1.1.5-.3.3-.5.7-.5 1.1v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8c.4 0 .8-.2 1.1-.5.3-.3.5-.7.5-1.1V6.5L15.5 2z"/><path d="M3 7.6v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8"/><path d="M15 2v5h5"/>`,
  },
  {
    id: "fl-49",
    name: "clipboard-check",
    category: "Files",
    tags: ["salin selesai", "terverifikasi", "copied", "done"],
    body: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>`,
  },
  {
    id: "fl-50",
    name: "clipboard-list",
    category: "Files",
    tags: ["daftar tugas", "checklist", "catatan", "todo"],
    body: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>`,
  },
  {
    id: "fl-51",
    name: "clipboard-copy",
    category: "Files",
    tags: ["salin teks", "copy", "papan klip", "paste"],
    body: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><path d="M16 4h2a2 2 0 0 1 2 2v4"/><path d="M21 14H11"/><path d="m15 10-4 4 4 4"/>`,
  },
  {
    id: "fl-52",
    name: "notebook",
    category: "Files",
    tags: ["buku catatan", "jurnal", "catatan", "notes"],
    body: `<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>`,
  },
  {
    id: "fl-53",
    name: "sticky-note",
    category: "Files",
    tags: ["catatan tempel", "memo", "pengingat", "note"],
    body: `<path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/>`,
  },
  {
    id: "fl-54",
    name: "paper-plane",
    category: "Files",
    tags: ["kirim", "pesan", "pesawat kertas", "send"],
    body: `<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>`,
  },
  {
    id: "fl-55",
    name: "link-2",
    category: "Files",
    tags: ["tautan", "url", "link", "rantai", "hubungkan"],
    body: `<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" y1="12" x2="16" y2="12"/>`,
  },
  {
    id: "fl-56",
    name: "unlink-2",
    category: "Files",
    tags: ["putus tautan", "lepas link", "unlink", "remove"],
    body: `<path d="M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2"/>`,
  },
  {
    id: "fl-57",
    name: "braces",
    category: "Files",
    tags: ["kurung kurawal", "json", "kode", "objek", "dev"],
    body: `<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>`,
  },
  {
    id: "ui-67",
    name: "bell-off",
    category: "UI",
    tags: ["notifikasi mati", "bisu", "senyap", "mute", "alarm"],
    body: `<path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="1" y1="1" x2="23" y2="23"/>`,
  },
  {
    id: "ui-68",
    name: "bell-ring",
    category: "UI",
    tags: ["lonceng berbunyi", "notifikasi", "pemberitahuan", "alarm"],
    body: `<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/><path d="M22 8c0-2.3-.8-4.3-2-6"/>`,
  },
  {
    id: "ui-69",
    name: "user-plus",
    category: "UI",
    tags: ["tambah pengguna", "undang", "akun baru", "daftar"],
    body: `<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>`,
  },
  {
    id: "ui-70",
    name: "user-minus",
    category: "UI",
    tags: ["hapus pengguna", "keluarkan", "akun", "remove"],
    body: `<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="23" y1="11" x2="17" y2="11"/>`,
  },
  {
    id: "ui-71",
    name: "user-check",
    category: "UI",
    tags: ["pengguna terverifikasi", "aktif", "disetujui", "verified"],
    body: `<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/>`,
  },
  {
    id: "ui-72",
    name: "users",
    category: "UI",
    tags: ["grup", "tim", "anggota", "komunitas", "banyak orang"],
    body: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
  },
  {
    id: "ui-73",
    name: "settings-2",
    category: "UI",
    tags: ["pengaturan", "preferensi", "opsi", "kontrol", "config"],
    body: `<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>`,
  },
  {
    id: "ui-74",
    name: "grip-vertical",
    category: "UI",
    tags: ["geser", "seret", "urutkan", "drag", "handle"],
    body: `<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>`,
  },
  {
    id: "ui-75",
    name: "grip-horizontal",
    category: "UI",
    tags: ["geser mendatar", "seret", "drag", "handle"],
    body: `<circle cx="12" cy="9" r="1"/><circle cx="19" cy="9" r="1"/><circle cx="5" cy="9" r="1"/><circle cx="12" cy="15" r="1"/><circle cx="19" cy="15" r="1"/><circle cx="5" cy="15" r="1"/>`,
  },
  {
    id: "ui-76",
    name: "loader",
    category: "UI",
    tags: ["memuat", "loading", "proses", "spinner", "tunggu"],
    body: `<line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>`,
  },
  {
    id: "ui-77",
    name: "hourglass",
    category: "UI",
    tags: ["jam pasir", "tunggu", "waktu", "loading", "pending"],
    body: `<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>`,
  },
  {
    id: "ui-78",
    name: "timer",
    category: "UI",
    tags: ["penghitung waktu", "stopwatch", "detik", "alarm"],
    body: `<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>`,
  },
  {
    id: "ui-79",
    name: "alarm-clock",
    category: "UI",
    tags: ["alarm", "pengingat", "bangun", "jam", "jadwal"],
    body: `<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/>`,
  },
  {
    id: "ui-80",
    name: "calendar-days",
    category: "UI",
    tags: ["kalender", "tanggal", "hari", "jadwal", "agenda"],
    body: `<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>`,
  },
  {
    id: "ui-81",
    name: "calendar-check",
    category: "UI",
    tags: ["jadwal selesai", "hadir", "booking", "tanggal"],
    body: `<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/>`,
  },
  {
    id: "ui-82",
    name: "map",
    category: "UI",
    tags: ["peta", "navigasi", "lokasi", "rute", "map"],
    body: `<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/>`,
  },
  {
    id: "ui-83",
    name: "locate",
    category: "UI",
    tags: ["lokasi saya", "gps", "titik", "koordinat"],
    body: `<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/>`,
  },
  {
    id: "ui-84",
    name: "wifi-off",
    category: "UI",
    tags: ["luring", "offline", "tanpa sinyal", "putus"],
    body: `<line x1="1" x2="23" y1="1" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" x2="12.01" y1="20" y2="20"/>`,
  },
  {
    id: "ui-85",
    name: "battery-charging",
    category: "UI",
    tags: ["mengisi daya", "cas", "baterai", "power"],
    body: `<path d="M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"/><path d="M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"/><path d="m11 7-3 5h4l-3 5"/><line x1="22" x2="22" y1="11" y2="13"/>`,
  },
  {
    id: "ui-86",
    name: "shield-alert",
    category: "UI",
    tags: ["bahaya", "peringatan keamanan", "alert", "risiko"],
    body: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>`,
  },
  {
    id: "ar-57",
    name: "arrow-up-square",
    category: "Arrows",
    tags: ["panah atas kotak", "naik", "up", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/>`,
  },
  {
    id: "ar-58",
    name: "arrow-down-square",
    category: "Arrows",
    tags: ["panah bawah kotak", "turun", "down", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/>`,
  },
  {
    id: "ar-59",
    name: "arrow-left-square",
    category: "Arrows",
    tags: ["panah kiri kotak", "kiri", "back", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m12 8-4 4 4 4"/><path d="M16 12H8"/>`,
  },
  {
    id: "ar-60",
    name: "arrow-right-square",
    category: "Arrows",
    tags: ["panah kanan kotak", "kanan", "next", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="m12 16 4-4-4-4"/>`,
  },
  {
    id: "ar-61",
    name: "arrow-up-right-square",
    category: "Arrows",
    tags: ["tautan luar", "diagonal", "open", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 8h8v8"/><path d="m8 16 8-8"/>`,
  },
  {
    id: "ar-62",
    name: "arrow-down-left-square",
    category: "Arrows",
    tags: ["masuk diagonal", "kiri bawah", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m16 8-8 8"/><path d="M16 16H8V8"/>`,
  },
  {
    id: "ar-63",
    name: "arrow-up-left-square",
    category: "Arrows",
    tags: ["kiri atas", "diagonal", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 16V8h8"/><path d="m16 16-8-8"/>`,
  },
  {
    id: "ar-64",
    name: "arrow-down-right-square",
    category: "Arrows",
    tags: ["kanan bawah", "diagonal", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m8 8 8 8"/><path d="M16 8v8H8"/>`,
  },
  {
    id: "ar-65",
    name: "arrow-big-up",
    category: "Arrows",
    tags: ["panah tebal atas", "upvote", "naik"],
    body: `<path d="M9 18v-6H5l7-7 7 7h-4v6H9z"/>`,
  },
  {
    id: "ar-66",
    name: "arrow-big-down",
    category: "Arrows",
    tags: ["panah tebal bawah", "downvote", "turun"],
    body: `<path d="M15 6v6h4l-7 7-7-7h4V6h6z"/>`,
  },
  {
    id: "ar-67",
    name: "arrow-big-left",
    category: "Arrows",
    tags: ["panah tebal kiri", "kembali", "back"],
    body: `<path d="M18 15h-6v4l-7-7 7-7v4h6v6z"/>`,
  },
  {
    id: "ar-68",
    name: "arrow-big-right",
    category: "Arrows",
    tags: ["panah tebal kanan", "lanjut", "next"],
    body: `<path d="M6 9h6V5l7 7-7 7v-4H6V9z"/>`,
  },
  {
    id: "ar-69",
    name: "move-diagonal",
    category: "Arrows",
    tags: ["ubah ukuran", "diagonal", "resize"],
    body: `<polyline points="13 5 19 5 19 11"/><polyline points="11 19 5 19 5 13"/><line x1="19" x2="5" y1="5" y2="19"/>`,
  },
  {
    id: "ar-70",
    name: "move-diagonal-2",
    category: "Arrows",
    tags: ["ubah ukuran", "diagonal", "resize"],
    body: `<polyline points="5 11 5 5 11 5"/><polyline points="19 13 19 19 13 19"/><line x1="5" x2="19" y1="5" y2="19"/>`,
  },
  {
    id: "ar-71",
    name: "move-horizontal",
    category: "Arrows",
    tags: ["geser mendatar", "lebar", "horizontal"],
    body: `<polyline points="18 8 22 12 18 16"/><polyline points="6 8 2 12 6 16"/><line x1="2" x2="22" y1="12" y2="12"/>`,
  },
  {
    id: "ar-72",
    name: "move-vertical",
    category: "Arrows",
    tags: ["geser tegak", "tinggi", "vertical"],
    body: `<polyline points="8 18 12 22 16 18"/><polyline points="8 6 12 2 16 6"/><line x1="12" x2="12" y1="2" y2="22"/>`,
  },
  {
    id: "ar-73",
    name: "fold-vertical",
    category: "Arrows",
    tags: ["lipat", "tutup", "collapse", "ringkas"],
    body: `<path d="M12 22v-6"/><path d="M12 8V2"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/><path d="m15 19-3-3-3 3"/><path d="m15 5-3 3-3-3"/>`,
  },
  {
    id: "ar-74",
    name: "unfold-vertical",
    category: "Arrows",
    tags: ["buka lipatan", "expand", "rentang"],
    body: `<path d="M12 22v-6"/><path d="M12 8V2"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/><path d="m15 19-3 3-3-3"/><path d="m15 5-3-3-3 3"/>`,
  },
  {
    id: "ar-75",
    name: "fold-horizontal",
    category: "Arrows",
    tags: ["lipat mendatar", "ringkas", "collapse"],
    body: `<path d="M2 12h6"/><path d="M22 12h-6"/><path d="M12 2v2"/><path d="M12 8v2"/><path d="M12 14v2"/><path d="M12 20v2"/><path d="m19 9-3 3 3 3"/><path d="m5 15 3-3-3-3"/>`,
  },
  {
    id: "ar-76",
    name: "unfold-horizontal",
    category: "Arrows",
    tags: ["buka mendatar", "rentang", "expand"],
    body: `<path d="M16 12h6"/><path d="M8 12H2"/><path d="M12 2v2"/><path d="M12 8v2"/><path d="M12 14v2"/><path d="M12 20v2"/><path d="m19 15 3-3-3-3"/><path d="m5 9-3 3 3 3"/>`,
  },
  {
    id: "md-55",
    name: "play-square",
    category: "Media",
    tags: ["putar kotak", "video", "mainkan", "player"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 8 6 4-6 4Z"/>`,
  },
  {
    id: "md-56",
    name: "pause-octagon",
    category: "Media",
    tags: ["jeda", "berhenti", "stop", "pause"],
    body: `<path d="M10 15V9"/><path d="M14 15V9"/><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/>`,
  },
  {
    id: "md-57",
    name: "disc-2",
    category: "Media",
    tags: ["piringan", "vinyl", "album", "musik"],
    body: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>`,
  },
  {
    id: "md-58",
    name: "guitar",
    category: "Media",
    tags: ["gitar", "musik", "instrumen", "band"],
    body: `<path d="m11.9 12.1 4.514-4.514"/><path d="M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z"/><path d="m6 16 2 2"/><path d="M8.2 9.9C8.7 8.8 9.8 8 11 8c2.8 0 5 2.2 5 5 0 1.2-.8 2.3-1.9 2.8l-.9.4A2 2 0 0 0 12 18a4 4 0 0 1-4 4c-3.3 0-6-2.7-6-6a4 4 0 0 1 4-4 2 2 0 0 0 1.8-1.2z"/><circle cx="11.5" cy="12.5" r=".5"/>`,
  },
  {
    id: "md-59",
    name: "drum",
    category: "Media",
    tags: ["drum", "musik", "pukul", "irama"],
    body: `<path d="m2 2 8 8"/><path d="m22 2-8 8"/><ellipse cx="12" cy="9" rx="10" ry="5"/><path d="M7 13.4v7.9"/><path d="M12 14v8"/><path d="M17 13.4v7.9"/><path d="M2 9v8a10 5 0 0 0 20 0V9"/>`,
  },
  {
    id: "md-60",
    name: "audio-lines",
    category: "Media",
    tags: ["gelombang suara", "audio", "musik", "waveform"],
    body: `<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>`,
  },
  {
    id: "md-61",
    name: "audio-waveform",
    category: "Media",
    tags: ["suara", "rekam", "frekuensi", "pulse"],
    body: `<path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"/>`,
  },
  {
    id: "md-62",
    name: "voicemail",
    category: "Media",
    tags: ["pesan suara", "voicemail", "telepon", "rekam"],
    body: `<circle cx="6" cy="12" r="4"/><circle cx="18" cy="12" r="4"/><line x1="6" x2="18" y1="16" y2="16"/>`,
  },
  {
    id: "md-63",
    name: "webcam",
    category: "Media",
    tags: ["kamera web", "webcam", "video", "meeting"],
    body: `<circle cx="12" cy="10" r="8"/><circle cx="12" cy="10" r="3"/><path d="M7 22h10"/><path d="M12 22v-4"/>`,
  },
  {
    id: "md-64",
    name: "projector",
    category: "Media",
    tags: ["proyektor", "presentasi", "layar", "film"],
    body: `<path d="M5 7 3 5"/><path d="M9 6V3"/><path d="m13 7 2-2"/><circle cx="9" cy="13" r="3"/><path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17"/><path d="M16 16h2"/>`,
  },
  {
    id: "md-65",
    name: "presentation",
    category: "Media",
    tags: ["presentasi", "slide", "rapat", "papan"],
    body: `<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>`,
  },
  {
    id: "md-66",
    name: "gallery-horizontal",
    category: "Media",
    tags: ["galeri", "carousel", "slider", "foto"],
    body: `<path d="M2 3v18"/><rect width="12" height="18" x="6" y="3" rx="2"/><path d="M22 3v18"/>`,
  },
  {
    id: "md-67",
    name: "gallery-vertical",
    category: "Media",
    tags: ["galeri tegak", "feed", "foto", "scroll"],
    body: `<path d="M3 2h18"/><rect width="18" height="12" x="3" y="6" rx="2"/><path d="M3 22h18"/>`,
  },
  {
    id: "md-68",
    name: "picture-in-picture",
    category: "Media",
    tags: ["pip", "layar mini", "video", "mengambang"],
    body: `<path d="M8 4.5v5H3m-1-6 6 6m13 0v-3c0-1.16-.84-2-2-2h-7m-9 9v2c0 1.05.95 2 2 2h3"/><rect width="10" height="7" x="12" y="13.5" ry="2"/>`,
  },
  {
    id: "md-69",
    name: "frame",
    category: "Media",
    tags: ["bingkai", "frame", "foto", "desain"],
    body: `<line x1="22" x2="2" y1="6" y2="6"/><line x1="22" x2="2" y1="18" y2="18"/><line x1="6" x2="6" y1="2" y2="22"/><line x1="18" x2="18" y1="2" y2="22"/>`,
  },
  {
    id: "md-70",
    name: "sun-medium",
    category: "Media",
    tags: ["kecerahan", "brightness", "cahaya", "edit"],
    body: `<circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>`,
  },
  {
    id: "md-71",
    name: "droplet",
    category: "Media",
    tags: ["tetesan", "blur", "warna", "saturasi"],
    body: `<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>`,
  },
  {
    id: "md-72",
    name: "feather",
    category: "Media",
    tags: ["bulu", "tulis", "vektor", "desain"],
    body: `<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/><line x1="17.5" x2="9" y1="15" y2="15"/>`,
  },
  {
    id: "md-73",
    name: "pen-tool",
    category: "Media",
    tags: ["pena", "vektor", "svg", "desain", "bezier"],
    body: `<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>`,
  },
  {
    id: "md-74",
    name: "pipette",
    category: "Media",
    tags: ["pipet", "ambil warna", "eyedropper", "hex"],
    body: `<path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/>`,
  },
  {
    id: "cm-56",
    name: "badge-dollar-sign",
    category: "Commerce",
    tags: ["harga", "bayar", "premium", "biaya"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>`,
  },
  {
    id: "cm-57",
    name: "circle-dollar-sign",
    category: "Commerce",
    tags: ["uang bulat", "koin", "harga", "saldo"],
    body: `<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>`,
  },
  {
    id: "cm-58",
    name: "wallet-2",
    category: "Commerce",
    tags: ["dompet", "uang", "e-wallet", "saldo"],
    body: `<path d="M17 14h.01"/><path d="M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14"/>`,
  },
  {
    id: "cm-59",
    name: "credit-card-off",
    category: "Commerce",
    tags: ["kartu diblokir", "gagal bayar", "expired"],
    body: `<path d="M2 2 22 22"/><path d="M2 10h8"/><path d="M14 10h8"/><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-.586 1.414"/><path d="M2 9v8a2 2 0 0 0 2 2h12"/>`,
  },
  {
    id: "cm-60",
    name: "hand-coins",
    category: "Commerce",
    tags: ["donasi", "tip", "sedekah", "terima uang"],
    body: `<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 16 6 6"/><circle cx="16" cy="9" r="2.9"/><circle cx="6" cy="5" r="3"/>`,
  },
  {
    id: "cm-61",
    name: "landmark-2",
    category: "Commerce",
    tags: ["kantor pajak", "bank", "gedung", "resmi"],
    body: `<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 9 5H3Z"/>`,
  },
  {
    id: "cm-62",
    name: "building-2",
    category: "Commerce",
    tags: ["gedung tinggi", "perusahaan", "kantor", "bisnis"],
    body: `<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>`,
  },
  {
    id: "cm-63",
    name: "factory",
    category: "Commerce",
    tags: ["pabrik", "produksi", "industri", "manufaktur"],
    body: `<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>`,
  },
  {
    id: "cm-64",
    name: "package-open",
    category: "Commerce",
    tags: ["buka paket", "unboxing", "kotak", "barang"],
    body: `<path d="M12 22v-9"/><path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"/><path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"/><path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z"/>`,
  },
  {
    id: "cm-65",
    name: "package-x",
    category: "Commerce",
    tags: ["batal kirim", "retur", "gagal", "paket"],
    body: `<path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/><path d="m17 13 5 5"/><path d="m22 13-5 5"/>`,
  },
  {
    id: "cm-66",
    name: "forklift",
    category: "Commerce",
    tags: ["logistik", "gudang", "angkut", "kirim"],
    body: `<path d="M12 12H5a2 2 0 0 0-2 2v5"/><circle cx="13" cy="19" r="2"/><circle cx="5" cy="19" r="2"/><path d="M8 19h3m5-17v17h6M6 12V7c0-1.1.9-2 2-2h3l5 5"/>`,
  },
  {
    id: "cm-67",
    name: "ship",
    category: "Commerce",
    tags: ["kapal", "kargo", "ekspor", "impor", "laut"],
    body: `<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>`,
  },
  {
    id: "cm-68",
    name: "plane",
    category: "Commerce",
    tags: ["pesawat", "kirim udara", "ekspedisi", "travel"],
    body: `<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>`,
  },
  {
    id: "cm-69",
    name: "ticket-percent",
    category: "Commerce",
    tags: ["kupon diskon", "voucher", "promo", "hemat"],
    body: `<path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M9 9h.01"/><path d="m15 9-6 6"/><path d="M15 15h.01"/>`,
  },
  {
    id: "cm-70",
    name: "ticket-check",
    category: "Commerce",
    tags: ["tiket valid", "terpakai", "terkonfirmasi"],
    body: `<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="m9 12 2 2 4-4"/>`,
  },
  {
    id: "cm-71",
    name: "award-2",
    category: "Commerce",
    tags: ["sertifikat", "lencana", "kualitas", "garansi"],
    body: `<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>`,
  },
  {
    id: "cm-72",
    name: "rocket",
    category: "Commerce",
    tags: ["roket", "peluncuran", "startup", "cepat", "boost"],
    body: `<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>`,
  },
  {
    id: "cm-73",
    name: "flame",
    category: "Commerce",
    tags: ["populer", "terlaris", "hot", "trending", "promo"],
    body: `<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`,
  },
  {
    id: "cm-74",
    name: "shopping-cart-plus",
    category: "Commerce",
    tags: ["masukkan keranjang", "tambah belanja", "buy"],
    body: `<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/><path d="M12 5v6"/><path d="M9 8h6"/>`,
  },
  {
    id: "cm-75",
    name: "timer-reset",
    category: "Commerce",
    tags: ["waktu promo", "countdown", "ulang", "flash sale"],
    body: `<path d="M10 2h4"/><path d="M12 14v-4"/><path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6"/><path d="M9 17H4v5"/>`,
  },
  {
    id: "fl-58",
    name: "file-badge",
    category: "Files",
    tags: ["sertifikat", "piagam", "dokumen resmi", "lisensi"],
    body: `<path d="M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M7 16.5 8 22l-3-1-3 1 1-5.5"/>`,
  },
  {
    id: "fl-59",
    name: "file-clock",
    category: "Files",
    tags: ["riwayat file", "versi lama", "log", "waktu"],
    body: `<path d="M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="8" cy="16" r="6"/><path d="M9.5 17.5 8 16.25V14"/>`,
  },
  {
    id: "fl-60",
    name: "file-search",
    category: "Files",
    tags: ["cari file", "temukan", "scan dokumen", "lookup"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="5" cy="14" r="3"/><path d="m9 18-1.5-1.5"/>`,
  },
  {
    id: "fl-61",
    name: "file-lock",
    category: "Files",
    tags: ["file rahasia", "terkunci", "privasi", "sandi"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><rect width="8" height="6" x="8" y="12" rx="1"/><path d="M10 12v-2a2 2 0 1 1 4 0v2"/>`,
  },
  {
    id: "fl-62",
    name: "file-key",
    category: "Files",
    tags: ["file kunci", "enkripsi", "sertifikat", "ssh"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><circle cx="10" cy="16" r="2"/><path d="m16 10-4.5 4.5"/><path d="m15 11 1 1"/>`,
  },
  {
    id: "fl-63",
    name: "file-warning",
    category: "Files",
    tags: ["file rusak", "peringatan", "error", "korup"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
  },
  {
    id: "fl-64",
    name: "file-signature",
    category: "Files",
    tags: ["tanda tangan", "kontrak", "surat", "legal"],
    body: `<path d="M20 19.5v.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8.5L18 5.5"/><path d="M8 18h1"/><path d="M18.42 9.61a2.1 2.1 0 1 1 2.97 2.97L16.95 17 13 18l.99-3.95 4.43-4.44Z"/>`,
  },
  {
    id: "fl-65",
    name: "file-diff",
    category: "Files",
    tags: ["perbedaan", "bandingkan", "git", "revisi"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M9 10h6"/><path d="M12 13V7"/><path d="M9 17h6"/>`,
  },
  {
    id: "fl-66",
    name: "file-output",
    category: "Files",
    tags: ["ekspor file", "keluarkan", "export", "download"],
    body: `<path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4 7V4a2 2 0 0 1 2-2 2 2 0 0 0-2 2"/><path d="M4.063 20.999a2 2 0 0 0 2 1L18 22a2 2 0 0 0 2-2V7l-5-5H6"/><path d="m5 11-3 3"/><path d="m5 17-3-3h10"/>`,
  },
  {
    id: "fl-67",
    name: "file-input",
    category: "Files",
    tags: ["impor file", "masukkan", "import", "upload"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M2 15h10"/><path d="m9 18 3-3-3-3"/>`,
  },
  {
    id: "fl-68",
    name: "folder-git-2",
    category: "Files",
    tags: ["folder proyek", "repositori", "git", "kode"],
    body: `<path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><path d="M18 19c-2.8 0-5-2.2-5-5v8"/><circle cx="20" cy="19" r="2"/>`,
  },
  {
    id: "fl-69",
    name: "folder-search",
    category: "Files",
    tags: ["cari folder", "telusuri", "direktori", "lookup"],
    body: `<circle cx="17" cy="17" r="3"/><path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1"/><path d="m21 21-1.9-1.9"/>`,
  },
  {
    id: "fl-70",
    name: "folder-archive",
    category: "Files",
    tags: ["folder arsip", "zip", "simpan", "backup"],
    body: `<circle cx="15" cy="19" r="2"/><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"/><path d="M15 11v-1"/><path d="M15 17v-2"/>`,
  },
  {
    id: "fl-71",
    name: "folder-down",
    category: "Files",
    tags: ["unduh folder", "export", "simpan"],
    body: `<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M12 10v6"/><path d="m15 13-3 3-3-3"/>`,
  },
  {
    id: "fl-72",
    name: "folder-up",
    category: "Files",
    tags: ["unggah folder", "upload", "import"],
    body: `<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M12 10v6"/><path d="m9 13 3-3 3 3"/>`,
  },
  {
    id: "fl-73",
    name: "folder-sync",
    category: "Files",
    tags: ["sinkron folder", "cloud", "update", "backup"],
    body: `<path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1"/><path d="M12 10v4h4"/><path d="m12 14 1.5-1.5c.9-.9 2.2-1.5 3.5-1.5s2.6.6 3.5 1.5c.4.4.8 1 1 1.5"/><path d="M22 22v-4h-4"/><path d="m22 18-1.5 1.5c-.9.9-2.2 1.5-3.5 1.5s-2.6-.6-3.5-1.5c-.4-.4-.8-1-1-1.5"/>`,
  },
  {
    id: "fl-74",
    name: "brackets",
    category: "Files",
    tags: ["kurung siku", "array", "kode", "dev"],
    body: `<path d="M16 3h3v18h-3"/><path d="M8 21H5V3h3"/>`,
  },
  {
    id: "fl-75",
    name: "binary",
    category: "Files",
    tags: ["biner", "data", "kode", "01", "komputer"],
    body: `<rect x="14" y="14" width="4" height="6" rx="2"/><rect x="6" y="4" width="4" height="6" rx="2"/><path d="M6 20h4"/><path d="M14 10h4"/><path d="M6 14h2v6"/><path d="M14 4h2v6"/>`,
  },
  {
    id: "fl-76",
    name: "cpu",
    category: "Files",
    tags: ["prosesor", "chip", "hardware", "sistem", "cpu"],
    body: `<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>`,
  },
  {
    id: "fl-77",
    name: "usb",
    category: "Files",
    tags: ["usb", "flashdisk", "konektor", "transfer", "data"],
    body: `<circle cx="10" cy="7" r="1"/><circle cx="4" cy="20" r="1"/><path d="M4.7 19.3 19 5"/><path d="m21 3-3 1 2 2Z"/><path d="M9.26 7.68 5 12l2 5"/><path d="m10 14 5 2 3.5-3.5"/><path d="m18 12 1-1 1 1-1 1Z"/>`,
  },{
    id: "ui-87",
    name: "sun-dim",
    category: "UI",
    tags: ["redup", "cahaya", "terang", "tema", "brightness"],
    body: `<circle cx="12" cy="12" r="4"/><path d="M12 4h.01"/><path d="M20 12h.01"/><path d="M12 20h.01"/><path d="M4 12h.01"/><path d="M17.657 6.343h.01"/><path d="M17.657 17.657h.01"/><path d="M6.343 17.657h.01"/><path d="M6.343 6.343h.01"/>`,
  },
  {
    id: "ui-88",
    name: "moon-star",
    category: "UI",
    tags: ["malam", "bulan bintang", "gelap", "tidur", "dark"],
    body: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/>`,
  },
  {
    id: "ui-89",
    name: "compass-2",
    category: "UI",
    tags: ["arah", "kompas", "navigasi", "jelajah"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z"/>`,
  },
  {
    id: "ui-90",
    name: "map-pin-off",
    category: "UI",
    tags: ["tanpa lokasi", "gps mati", "lokasi disembunyikan"],
    body: `<path d="M12.75 7.09a3 3 0 0 1 2.16 2.16"/><path d="M17.215 11.556a9 9 0 0 0-9.77-9.77"/><path d="M10.2 17.9c-.7-.9-1.2-1.9-1.5-2.9"/><path d="m2 2 20 20"/><path d="M15.41 15.41c-1.3 1.7-2.5 3.1-3.41 4.09-2.8-3.1-7-8.7-7-12.5 0-1.6.5-3.1 1.4-4.3"/>`,
  },
  {
    id: "ui-91",
    name: "navigation-2",
    category: "UI",
    tags: ["penunjuk arah", "lokasi", "navigasi", "panah"],
    body: `<polygon points="12 2 19 21 12 17 5 21 12 2"/>`,
  },
  {
    id: "ui-92",
    name: "phone-call",
    category: "UI",
    tags: ["panggilan masuk", "telepon", "dering", "hubungi"],
    body: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/><path d="M14.05 2a9 9 0 0 1 8 7.94"/><path d="M14.05 6A5 5 0 0 1 18 10"/>`,
  },
  {
    id: "ui-93",
    name: "phone-off",
    category: "UI",
    tags: ["tutup telepon", "panggilan mati", "bisu", "call off"],
    body: `<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="22" x2="2" y1="2" y2="22"/>`,
  },
  {
    id: "ui-94",
    name: "mail-open",
    category: "UI",
    tags: ["email terbaca", "buka surat", "pesan", "inbox"],
    body: `<path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"/><path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/>`,
  },
  {
    id: "ui-95",
    name: "message-circle",
    category: "UI",
    tags: ["obrolan", "chat bulat", "pesan", "balas"],
    body: `<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>`,
  },
  {
    id: "ui-96",
    name: "messages-square",
    category: "UI",
    tags: ["percakapan", "grup chat", "diskusi", "forum"],
    body: `<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>`,
  },
  {
    id: "ui-97",
    name: "smile",
    category: "UI",
    tags: ["senyum", "bahagia", "emosi", "emoji", "senang"],
    body: `<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>`,
  },
  {
    id: "ui-98",
    name: "frown",
    category: "UI",
    tags: ["sedih", "cemberut", "kecewa", "emosi", "emoji"],
    body: `<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>`,
  },
  {
    id: "ui-99",
    name: "meh",
    category: "UI",
    tags: ["datar", "biasa saja", "netral", "emosi", "emoji"],
    body: `<circle cx="12" cy="12" r="10"/><line x1="8" x2="16" y1="15" y2="15"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>`,
  },
  {
    id: "ui-100",
    name: "sparkles-2",
    category: "UI",
    tags: ["baru", "sorotan", "unggulan", "bintang", "fitur"],
    body: `<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>`,
  },
  {
    id: "ui-101",
    name: "circle-dot",
    category: "UI",
    tags: ["titik", "aktif", "radio button", "pilih"],
    body: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>`,
  },
  {
    id: "ui-102",
    name: "circle",
    category: "UI",
    tags: ["lingkaran", "kosong", "bulat", "bentuk"],
    body: `<circle cx="12" cy="12" r="10"/>`,
  },
  {
    id: "ui-103",
    name: "square",
    category: "UI",
    tags: ["persegi", "kotak", "bentuk", "box"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/>`,
  },
  {
    id: "ui-104",
    name: "triangle",
    category: "UI",
    tags: ["segitiga", "bentuk", "arah", "polygon"],
    body: `<path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>`,
  },
  {
    id: "ui-105",
    name: "octagon",
    category: "UI",
    tags: ["segi delapan", "berhenti", "stop", "polygon"],
    body: `<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/>`,
  },
  {
    id: "ui-106",
    name: "hexagon",
    category: "UI",
    tags: ["segi enam", "sarang", "polygon", "web3"],
    body: `<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>`,
  },
  {
    id: "ui-107",
    name: "sliders-vertical",
    category: "UI",
    tags: ["pengaturan tegak", "slider", "filter", "kontrol"],
    body: `<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>`,
  },
  {
    id: "ui-108",
    name: "panel-left",
    category: "UI",
    tags: ["panel kiri", "sidebar", "tata letak", "layout"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>`,
  },
  {
    id: "ui-109",
    name: "panel-right",
    category: "UI",
    tags: ["panel kanan", "sidebar", "inspector", "layout"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>`,
  },
  {
    id: "ui-110",
    name: "panel-top",
    category: "UI",
    tags: ["panel atas", "header", "topbar", "layout"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>`,
  },
  {
    id: "ar-77",
    name: "circle-chevron-up",
    category: "Arrows",
    tags: ["chevron atas bulat", "naik", "collapse"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m8 14 4-4 4 4"/>`,
  },
  {
    id: "ar-78",
    name: "circle-chevron-down",
    category: "Arrows",
    tags: ["chevron bawah bulat", "turun", "expand"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m16 10-4 4-4-4"/>`,
  },
  {
    id: "ar-79",
    name: "circle-chevron-left",
    category: "Arrows",
    tags: ["chevron kiri bulat", "kembali", "prev"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m14 16-4-4 4-4"/>`,
  },
  {
    id: "ar-80",
    name: "circle-chevron-right",
    category: "Arrows",
    tags: ["chevron kanan bulat", "lanjut", "next"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m10 8 4 4-4 4"/>`,
  },
  {
    id: "ar-81",
    name: "square-chevron-up",
    category: "Arrows",
    tags: ["chevron atas kotak", "naik", "up"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m8 14 4-4 4 4"/>`,
  },
  {
    id: "ar-82",
    name: "square-chevron-down",
    category: "Arrows",
    tags: ["chevron bawah kotak", "turun", "down"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m16 10-4 4-4-4"/>`,
  },
  {
    id: "ar-83",
    name: "square-chevron-left",
    category: "Arrows",
    tags: ["chevron kiri kotak", "kiri", "back"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m14 16-4-4 4-4"/>`,
  },
  {
    id: "ar-84",
    name: "square-chevron-right",
    category: "Arrows",
    tags: ["chevron kanan kotak", "kanan", "next"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m10 8 4 4-4 4"/>`,
  },
  {
    id: "ar-85",
    name: "circle-arrow-up",
    category: "Arrows",
    tags: ["panah atas lingkaran", "naik", "upload"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/>`,
  },
  {
    id: "ar-86",
    name: "circle-arrow-down",
    category: "Arrows",
    tags: ["panah bawah lingkaran", "turun", "download"],
    body: `<circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/>`,
  },
  {
    id: "ar-87",
    name: "circle-arrow-left",
    category: "Arrows",
    tags: ["panah kiri lingkaran", "kembali", "back"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m12 8-4 4 4 4"/><path d="M16 12H8"/>`,
  },
  {
    id: "ar-88",
    name: "circle-arrow-right",
    category: "Arrows",
    tags: ["panah kanan lingkaran", "lanjut", "next"],
    body: `<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="m12 16 4-4-4-4"/>`,
  },
  {
    id: "ar-89",
    name: "square-arrow-up",
    category: "Arrows",
    tags: ["panah atas persegi", "naik", "top"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/>`,
  },
  {
    id: "ar-90",
    name: "square-arrow-down",
    category: "Arrows",
    tags: ["panah bawah persegi", "turun", "bottom"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/>`,
  },
  {
    id: "ar-91",
    name: "square-arrow-left",
    category: "Arrows",
    tags: ["panah kiri persegi", "kiri", "prev"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m12 8-4 4 4 4"/><path d="M16 12H8"/>`,
  },
  {
    id: "ar-92",
    name: "square-arrow-right",
    category: "Arrows",
    tags: ["panah kanan persegi", "kanan", "next"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="m12 16 4-4-4-4"/>`,
  },
  {
    id: "ar-93",
    name: "corner-left-down",
    category: "Arrows",
    tags: ["belok kiri bawah", "sudut", "turn"],
    body: `<polyline points="14 15 9 20 4 15"/><path d="M20 4h-7a4 4 0 0 0-4 4v12"/>`,
  },
  {
    id: "ar-94",
    name: "corner-right-down",
    category: "Arrows",
    tags: ["belok kanan bawah", "sudut", "turn"],
    body: `<polyline points="10 15 15 20 20 15"/><path d="M4 4h7a4 4 0 0 1 4 4v12"/>`,
  },
  {
    id: "ar-95",
    name: "arrow-up-right-from-square",
    category: "Arrows",
    tags: ["buka jendela baru", "eksternal", "popout"],
    body: `<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>`,
  },
  {
    id: "ar-96",
    name: "git-pull-request",
    category: "Arrows",
    tags: ["pull request", "git", "gabung kode", "pr"],
    body: `<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" x2="6" y1="9" y2="21"/>`,
  },
  {
    id: "ar-97",
    name: "git-merge",
    category: "Arrows",
    tags: ["gabung branch", "git", "merge", "kode"],
    body: `<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>`,
  },
  {
    id: "ar-98",
    name: "git-fork",
    category: "Arrows",
    tags: ["cabang baru", "fork", "git", "repo"],
    body: `<circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/>`,
  },
  {
    id: "ar-99",
    name: "send-horizontal",
    category: "Arrows",
    tags: ["kirim pesan", "panah kirim", "send", "chat"],
    body: `<path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"/><path d="M6 12h16"/>`,
  },
  {
    id: "ar-100",
    name: "redo-2",
    category: "Arrows",
    tags: ["ulang lagi", "maju", "redo", "forward"],
    body: `<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/>`,
  },
  {
    id: "md-75",
    name: "film-strip",
    category: "Media",
    tags: ["rol film", "sinema", "video", "klip"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>`,
  },
  {
    id: "md-76",
    name: "camera-roll",
    category: "Media",
    tags: ["rol kamera", "foto", "galeri", "film"],
    body: `<rect width="8" height="12" x="2" y="6" rx="2"/><path d="M12 8h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4"/><path d="M10 12h8"/><path d="M10 16h8"/>`,
  },
  {
    id: "md-77",
    name: "image-minus",
    category: "Media",
    tags: ["hapus gambar", "kurang foto", "remove image"],
    body: `<path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/><line x1="16" x2="22" y1="5" y2="5"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>`,
  },
  {
    id: "md-78",
    name: "images",
    category: "Media",
    tags: ["banyak gambar", "galeri foto", "koleksi", "album"],
    body: `<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>`,
  },
  {
    id: "md-79",
    name: "piano",
    category: "Media",
    tags: ["piano", "keyboard", "musik", "tuts", "instrumen"],
    body: `<path d="M18 3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M10 3v11"/><path d="M14 3v11"/><path d="M10 14H8"/><path d="M16 14h-2"/>`,
  },
  {
    id: "md-80",
    name: "headphones-off",
    category: "Media",
    tags: ["headset mati", "tanpa audio", "bisu", "mute"],
    body: `<path d="M21 14v1a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 14v1a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/><line x1="2" x2="22" y1="2" y2="22"/><path d="M5 10a7 7 0 0 1 12.1-4.9"/><path d="M19.8 9.8A7 7 0 0 1 21 12"/>`,
  },
  {
    id: "md-81",
    name: "radio-tower",
    category: "Media",
    tags: ["menara siaran", "sinyal", "live", "broadcast"],
    body: `<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>`,
  },
  {
    id: "md-82",
    name: "tv-minimal",
    category: "Media",
    tags: ["layar tv", "monitor", "siaran", "minimalis"],
    body: `<path d="M7 21h10"/><rect width="20" height="14" x="2" y="3" rx="2"/>`,
  },
  {
    id: "md-83",
    name: "tv-minimal-play",
    category: "Media",
    tags: ["putar tv", "streaming", "video", "layar"],
    body: `<path d="M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z"/><path d="M7 21h10"/><rect width="20" height="14" x="2" y="3" rx="2"/>`,
  },
  {
    id: "md-84",
    name: "screen-share",
    category: "Media",
    tags: ["bagikan layar", "presentasi", "meeting", "share"],
    body: `<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m17 8 5-5"/><path d="M17 3h5v5"/>`,
  },
  {
    id: "md-85",
    name: "screen-share-off",
    category: "Media",
    tags: ["stop share layar", "matikan layar", "meeting"],
    body: `<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m22 3-5 5"/><path d="m17 3 5 5"/>`,
  },
  {
    id: "md-86",
    name: "flip-horizontal",
    category: "Media",
    tags: ["balik mendatar", "cermin", "flip", "gambar"],
    body: `<path d="M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3"/><path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/><path d="M12 20v2"/><path d="M12 14v2"/><path d="M12 8v2"/><path d="M12 2v2"/>`,
  },
  {
    id: "md-87",
    name: "flip-vertical",
    category: "Media",
    tags: ["balik tegak", "cermin", "flip", "gambar"],
    body: `<path d="M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3"/><path d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/>`,
  },
  {
    id: "md-88",
    name: "rotate-3d",
    category: "Media",
    tags: ["putar 3d", "objek 3d", "model", "desain"],
    body: `<path d="M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"/><path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M19 15.57c-1.804.885-4.274 1.435-7 1.435-5.523 0-10-4.477-10-10 0-4.258 2.66-7.895 6.407-9.33"/>`,
  },
  {
    id: "md-89",
    name: "view",
    category: "Media",
    tags: ["tampilan", "pratinjau", "lihat", "preview"],
    body: `<path d="M5 12s2.545-5 7-5c4.454 0 7 5 7 5s-2.546 5-7 5c-4.455 0-7-5-7-5z"/><path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>`,
  },
  {
    id: "md-90",
    name: "scan-line",
    category: "Media",
    tags: ["pindai garis", "qr", "barcode", "kamera"],
    body: `<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>`,
  },
  {
    id: "md-91",
    name: "scan-face",
    category: "Media",
    tags: ["face id", "pindai wajah", "kamera", "keamanan"],
    body: `<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>`,
  },
  {
    id: "md-92",
    name: "swatch-book",
    category: "Media",
    tags: ["katalog warna", "swatch", "desain", "cat"],
    body: `<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"/><path d="M 7 17h.01"/><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.4 0l2.6 2.6a2.4 2.4 0 0 1 0 3.4L13 18"/>`,
  },
  {
    id: "md-93",
    name: "paint-bucket",
    category: "Media",
    tags: ["ember cat", "isi warna", "fill", "desain"],
    body: `<path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/><path d="m5 2 5 5"/><path d="M2 13h15"/><path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z"/>`,
  },
  {
    id: "md-94",
    name: "eraser",
    category: "Media",
    tags: ["penghapus", "hapus gambar", "erase", "edit"],
    body: `<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>`,
  },
  {
    id: "md-95",
    name: "stamp",
    category: "Media",
    tags: ["stempel", "cap", "resmi", "tanda"],
    body: `<path d="M5 22h14"/><path d="M19.27 13.93a2.81 2.81 0 0 0-1.72-2.6l-2.55-.85a1 1 0 0 1-.69-.95V8.5a2.5 2.5 0 0 0-5 0v1.03a1 1 0 0 1-.69.95l-2.55.85a2.81 2.81 0 0 0-1.72 2.6V15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2Z"/>`,
  },
  {
    id: "md-96",
    name: "highlighter",
    category: "Media",
    tags: ["stabilo", "sorot teks", "marker", "tanda"],
    body: `<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>`,
  },
  {
    id: "md-97",
    name: "shapes",
    category: "Media",
    tags: ["bentuk", "geometri", "desain", "objek"],
    body: `<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>`,
  },
  {
    id: "md-98",
    name: "group",
    category: "Media",
    tags: ["kelompok objek", "group", "desain", "frame"],
    body: `<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><rect width="7" height="5" x="7" y="7" rx="1"/><rect width="7" height="5" x="10" y="12" rx="1"/>`,
  },
  {
    id: "cm-76",
    name: "shopping-cart-check",
    category: "Commerce",
    tags: ["checkout selesai", "keranjang centang", "terbeli"],
    body: `<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/><path d="m12 9 2 2 4-4"/>`,
  },
  {
    id: "cm-77",
    name: "shopping-bag-check",
    category: "Commerce",
    tags: ["tas belanja selesai", "order sukses", "bayar"],
    body: `<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/><path d="m9 15 2 2 4-4"/>`,
  },
  {
    id: "cm-78",
    name: "coins-swap",
    category: "Commerce",
    tags: ["tukar mata uang", "valas", "konversi", "saldo"],
    body: `<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>`,
  },
  {
    id: "cm-79",
    name: "circle-percent",
    category: "Commerce",
    tags: ["diskon bulat", "persen", "promo", "hemat"],
    body: `<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/>`,
  },
  {
    id: "cm-80",
    name: "square-percent",
    category: "Commerce",
    tags: ["diskon kotak", "persen", "promo", "sale"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/>`,
  },
  {
    id: "cm-81",
    name: "receipt-text",
    category: "Commerce",
    tags: ["rincian tagihan", "struk", "invoice", "nota"],
    body: `<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/>`,
  },
  {
    id: "cm-82",
    name: "receipt-percent",
    category: "Commerce",
    tags: ["struk diskon", "pajak", "promo", "nota"],
    body: `<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/>`,
  },
  {
    id: "cm-83",
    name: "wallet-cards",
    category: "Commerce",
    tags: ["dompet kartu", "e-money", "kartu", "bayar"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>`,
  },
  {
    id: "cm-84",
    name: "banknote-2",
    category: "Commerce",
    tags: ["uang tunai", "lembaran uang", "kas", "bayar"],
    body: `<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01"/><path d="M18 12h.01"/>`,
  },
  {
    id: "cm-85",
    name: "chart-candlestick",
    category: "Commerce",
    tags: ["saham", "trading", "grafik", "pasar", "investasi"],
    body: `<path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/>`,
  },
  {
    id: "cm-86",
    name: "chart-network",
    category: "Commerce",
    tags: ["jaringan bisnis", "afiliasi", "relasi", "distribusi"],
    body: `<path d="m13.11 7.664 1.78 2.672"/><path d="m14.162 12.788-3.324 1.424"/><path d="m20 4-6.06 1.515"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/><circle cx="12" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="9" cy="15" r="2"/>`,
  },
  {
    id: "cm-87",
    name: "chart-spline",
    category: "Commerce",
    tags: ["grafik kurva", "pertumbuhan", "statistik", "tren"],
    body: `<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7"/>`,
  },
  {
    id: "cm-88",
    name: "chart-column",
    category: "Commerce",
    tags: ["diagram kolom", "laporan", "penjualan", "data"],
    body: `<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>`,
  },
  {
    id: "cm-89",
    name: "chart-bar",
    category: "Commerce",
    tags: ["grafik horizontal", "perbandingan", "statistik"],
    body: `<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16h8"/><path d="M7 11h12"/><path d="M7 6h3"/>`,
  },
  {
    id: "cm-90",
    name: "briefcase-business",
    category: "Commerce",
    tags: ["koper bisnis", "perusahaan", "kantor", "kerja"],
    body: `<path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/>`,
  },
  {
    id: "cm-91",
    name: "briefcase-medical",
    category: "Commerce",
    tags: ["tas medis", "kesehatan", "klinik", "apotek"],
    body: `<path d="M12 11v4"/><path d="M14 13h-4"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M18 6v14"/><path d="M6 6v14"/><rect width="20" height="14" x="2" y="6" rx="2"/>`,
  },
  {
    id: "cm-92",
    name: "container",
    category: "Commerce",
    tags: ["kontainer", "kargo", "pengiriman", "logistik"],
    body: `<path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-.9.9-1.5Z"/><path d="M10 21.9V14L2.1 9.1"/><path d="m10 14 11.9-6.9"/><path d="M14 19.8v-8.1"/><path d="M18 17.5V9.4"/>`,
  },
  {
    id: "cm-93",
    name: "train-freight",
    category: "Commerce",
    tags: ["kereta barang", "kargo", "distribusi", "pengiriman"],
    body: `<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>`,
  },
  {
    id: "cm-94",
    name: "gift-2",
    category: "Commerce",
    tags: ["kado spesial", "hadiah", "bonus", "reward"],
    body: `<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>`,
  },
  {
    id: "cm-95",
    name: "gem-2",
    category: "Commerce",
    tags: ["berlian", "eksklusif", "member", "pro"],
    body: `<path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2"/>`,
  },
  {
    id: "cm-96",
    name: "sparkles-3",
    category: "Commerce",
    tags: ["promo spesial", "kilau", "baru", "unggulan"],
    body: `<path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.7-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="3"/>`,
  },
  {
    id: "cm-97",
    name: "percent-2",
    category: "Commerce",
    tags: ["bunga", "diskon", "persentase", "keuangan"],
    body: `<circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/><path d="M19 5 5 19"/>`,
  },
  {
    id: "cm-98",
    name: "wallet-minimal",
    category: "Commerce",
    tags: ["dompet simpel", "uang", "saldo", "bayar"],
    body: `<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>`,
  },
  {
    id: "cm-99",
    name: "credit-card-2",
    category: "Commerce",
    tags: ["kartu pembayaran", "debit", "kredit", "transaksi"],
    body: `<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>`,
  },
  {
    id: "fl-78",
    name: "file-question",
    category: "Files",
    tags: ["file tidak dikenal", "tanya dokumen", "unknown file"],
    body: `<path d="M12 17h.01"/><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"/>`,
  },
  {
    id: "fl-79",
    name: "file-heart",
    category: "Files",
    tags: ["file favorit", "dokumen penting", "simpan"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M3.62 18.8A2.25 2.25 0 1 1 7 15.83a2.25 2.25 0 1 1 3.38 2.97L7 22Z"/>`,
  },
  {
    id: "fl-80",
    name: "file-stack",
    category: "Files",
    tags: ["tumpukan file", "banyak dokumen", "arsip"],
    body: `<path d="M21 7h-3a2 2 0 0 1-2-2V2"/><path d="M21 6v6.5c0 .8-.7 1.5-1.5 1.5h-7c-.8 0-1.5-.7-1.5-1.5v-9c0-.8.7-1.5 1.5-1.5H17Z"/><path d="M7 8v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H15"/><path d="M3 12v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H11"/>`,
  },
  {
    id: "fl-81",
    name: "file-symlink",
    category: "Files",
    tags: ["shortcut file", "tautan file", "symlink", "link"],
    body: `<path d="m10 18 3-3-3-3"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v7"/><path d="M3 15h6.5a3.5 3.5 0 0 1 3.5 3.5V22"/>`,
  },
  {
    id: "fl-82",
    name: "file-terminal",
    category: "Files",
    tags: ["file skrip", "shell", "sh", "bash", "kode"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="m7 14 3-3-3-3"/><path d="M11 16h4"/>`,
  },
  {
    id: "fl-83",
    name: "file-type",
    category: "Files",
    tags: ["font", "tipografi", "teks", "dokumen"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M9 13v-1h6v1"/><path d="M12 12v6"/><path d="M11 18h2"/>`,
  },
  {
    id: "fl-84",
    name: "file-type-2",
    category: "Files",
    tags: ["huruf dokumen", "teks", "format", "font"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M2 13v-1h8v1"/><path d="M6 12v6"/><path d="M5 18h2"/>`,
  },
  {
    id: "fl-85",
    name: "file-box",
    category: "Files",
    tags: ["file paket", "arsip kotak", "bundle", "data"],
    body: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 13v4"/><path d="m9 12 3 1.7 3-1.7"/><path d="m9 16 3 1.7 3-1.7"/>`,
  },
  {
    id: "fl-86",
    name: "folder-cog",
    category: "Files",
    tags: ["pengaturan folder", "konfigurasi", "opsi", "direktori"],
    body: `<circle cx="17" cy="17" r="3"/><path d="M10.3 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"/><path d="m15.2 14.4-.9-.3"/><path d="m18.7 19.6.9.3"/><path d="m14.4 18.8-.3.9"/><path d="m19.6 15.3.3-.9"/><path d="m14.8 15.6-.6-.6"/><path d="m19.2 18.4.6.6"/><path d="m14.8 18.4-.6.6"/><path d="m19.2 15.6.6-.6"/>`,
  },
  {
    id: "fl-87",
    name: "folder-heart",
    category: "Files",
    tags: ["folder favorit", "simpan", "koleksi", "love"],
    body: `<path d="M10.62 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.4"/><path d="M16.62 15.38A2.25 2.25 0 0 1 20 18.35a2.25 2.25 0 0 1-3.38 2.97L13.24 18a2.25 2.25 0 0 1 3.38-2.62Z"/>`,
  },
  {
    id: "fl-88",
    name: "folder-key",
    category: "Files",
    tags: ["folder akses", "rahasia", "kunci", "privasi"],
    body: `<circle cx="16" cy="16" r="2"/><path d="M10.3 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.5"/><path d="m22 14-4.5 4.5"/><path d="m21 15 1 1"/>`,
  },
  {
    id: "fl-89",
    name: "folder-kanban",
    category: "Files",
    tags: ["papan proyek", "kanban", "tugas", "folder"],
    body: `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>`,
  },
  {
    id: "fl-90",
    name: "folder-output",
    category: "Files",
    tags: ["keluarkan folder", "ekspor", "pindah", "out"],
    body: `<path d="M2 7.5V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2.5"/><path d="M2 13h10"/><path d="m9 16 3-3-3-3"/>`,
  },
  {
    id: "fl-91",
    name: "folder-root",
    category: "Files",
    tags: ["folder utama", "root", "direktori", "sistem"],
    body: `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><circle cx="12" cy="13" r="2"/>`,
  },
  {
    id: "fl-92",
    name: "folder-symlink",
    category: "Files",
    tags: ["tautan folder", "shortcut", "link", "direktori"],
    body: `<path d="M9 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H19a2 2 0 0 1 2 2v2.3"/><path d="m17 18 4-4-4-4"/><path d="M21 14h-8a2 2 0 0 0-2 2v4"/>`,
  },
  {
    id: "fl-93",
    name: "folder-tree",
    category: "Files",
    tags: ["struktur folder", "pohon direktori", "hierarki"],
    body: `<path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M3 5v12a2 2 0 0 0 2 2h7"/><path d="M3 12h9"/>`,
  },
  {
    id: "fl-94",
    name: "folder-x",
    category: "Files",
    tags: ["folder gagal", "hapus", "tolak", "error"],
    body: `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="m14.5 10.5-5 5"/><path d="m9.5 10.5 5 5"/>`,
  },
  {
    id: "fl-95",
    name: "book-copy",
    category: "Files",
    tags: ["salinan buku", "dokumentasi", "panduan", "arsip"],
    body: `<path d="M2 16V4a2 2 0 0 1 2-2h11"/><path d="M22 18H11a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h11"/><path d="M22 18V6a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v12"/><path d="M5 19H2v-3"/>`,
  },
  {
    id: "fl-96",
    name: "book-marked",
    category: "Files",
    tags: ["buku bertanda", "referensi", "panduan", "simpan"],
    body: `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><polyline points="10 2 10 10 13 7 16 10 16 2"/>`,
  },
  {
    id: "fl-97",
    name: "book-plus",
    category: "Files",
    tags: ["tambah buku", "panduan baru", "catatan"],
    body: `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="M12 7v6"/><path d="M9 10h6"/>`,
  },
  {
    id: "fl-98",
    name: "book-text",
    category: "Files",
    tags: ["buku teks", "artikel", "dokumentasi", "baca"],
    body: `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h8"/>`,
  },
  {
    id: "fl-99",
    name: "clipboard-x",
    category: "Files",
    tags: ["gagal salin", "tolak", "hapus catatan", "error"],
    body: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m14.5 12.5-5 5"/><path d="m9.5 12.5 5 5"/>`,
  },
  {
    id: "fl-100",
    name: "clipboard-paste",
    category: "Files",
    tags: ["tempel", "paste", "papan klip", "masukkan"],
    body: `<path d="M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M11 14h10"/><path d="m18 11 3 3-3 3"/>`,
  },
  {
    id: "fl-101",
    name: "book-check",
    category: "Files",
    tags: ["buku selesai", "materi selesai", "terverifikasi"],
    body: `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m9 9.5 2 2 4-4"/>`,
  },
  {
    id: "ui-111",
    name: "panel-bottom",
    category: "UI",
    tags: ["panel bawah", "footer", "drawer", "layout"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 15h18"/>`,
  },
  {
    id: "ui-112",
    name: "panel-left-close",
    category: "UI",
    tags: ["tutup sidebar kiri", "sembunyi panel", "collapse"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>`,
  },
  {
    id: "ui-113",
    name: "panel-left-open",
    category: "UI",
    tags: ["buka sidebar kiri", "tampil panel", "expand"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>`,
  },
  {
    id: "ui-114",
    name: "panel-right-close",
    category: "UI",
    tags: ["tutup sidebar kanan", "sembunyi panel", "collapse"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="m10 9-3 3 3 3"/>`,
  },
  {
    id: "ui-115",
    name: "panel-right-open",
    category: "UI",
    tags: ["buka sidebar kanan", "tampil panel", "expand"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="m8 15 3-3-3-3"/>`,
  },
  {
    id: "ui-116",
    name: "layout-grid",
    category: "UI",
    tags: ["tata letak kisi", "katalog", "grid", "apps"],
    body: `<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`,
  },
  {
    id: "ui-117",
    name: "layout-list",
    category: "UI",
    tags: ["tata letak daftar", "list", "baris", "menu"],
    body: `<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 4h7"/><path d="M14 9h7"/><path d="M14 15h7"/><path d="M14 20h7"/>`,
  },
  {
    id: "ui-118",
    name: "layout-dashboard",
    category: "UI",
    tags: ["dasbor", "panel utama", "statistik", "ringkasan"],
    body: `<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>`,
  },
  {
    id: "ui-119",
    name: "layout-template",
    category: "UI",
    tags: ["templat halaman", "wireframe", "layout", "web"],
    body: `<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>`,
  },
  {
    id: "ui-120",
    name: "columns-2",
    category: "UI",
    tags: ["dua kolom", "split view", "kolom", "layout"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>`,
  },
  {
    id: "ui-121",
    name: "columns-3",
    category: "UI",
    tags: ["tiga kolom", "grid kolom", "layout", "tampilan"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>`,
  },
  {
    id: "ui-122",
    name: "rows-2",
    category: "UI",
    tags: ["dua baris", "baris", "split horizontal", "layout"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 12h18"/>`,
  },
  {
    id: "ui-123",
    name: "rows-3",
    category: "UI",
    tags: ["tiga baris", "baris", "tabel", "layout"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>`,
  },
  {
    id: "ui-124",
    name: "table-2",
    category: "UI",
    tags: ["tabel", "spreadsheet", "data", "kolom baris"],
    body: `<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>`,
  },
  {
    id: "ui-125",
    name: "kanban",
    category: "UI",
    tags: ["papan tugas", "proyek", "kolom", "workflow"],
    body: `<path d="M6 5v11"/><path d="M12 5v6"/><path d="M18 5v14"/>`,
  },
  {
    id: "ui-126",
    name: "list-check",
    category: "UI",
    tags: ["daftar centang", "tugas selesai", "todo", "checklist"],
    body: `<path d="M11 18H3"/><path d="m15 18 2 2 4-4"/><path d="M16 12H3"/><path d="M16 6H3"/>`,
  },
  {
    id: "ui-127",
    name: "list-filter",
    category: "UI",
    tags: ["saring daftar", "filter list", "urutkan"],
    body: `<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>`,
  },
  {
    id: "ui-128",
    name: "list-plus",
    category: "UI",
    tags: ["tambah ke daftar", "antrean", "playlist", "add"],
    body: `<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 16v-6"/><path d="M21 13h-6"/>`,
  },
  {
    id: "ui-129",
    name: "list-x",
    category: "UI",
    tags: ["hapus dari daftar", "bersihkan list", "remove"],
    body: `<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="m19 10-4 4"/><path d="m15 10 4 4"/>`,
  },
  {
    id: "ui-130",
    name: "list-ordered",
    category: "UI",
    tags: ["daftar bernomor", "urutan angka", "langkah", "steps"],
    body: `<line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>`,
  },
  {
    id: "ui-131",
    name: "text-search",
    category: "UI",
    tags: ["cari teks", "temukan kata", "find text", "dokumen"],
    body: `<path d="M21 6H3"/><path d="M10 12H3"/><path d="M10 18H3"/><circle cx="17" cy="15" r="3"/><path d="m21 19-1.9-1.9"/>`,
  },
  {
    id: "ui-132",
    name: "search-check",
    category: "UI",
    tags: ["pencarian cocok", "ditemukan", "hasil valid"],
    body: `<path d="m8 11 2 2 4-4"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
  },
  {
    id: "ui-133",
    name: "search-x",
    category: "UI",
    tags: ["tidak ditemukan", "hasil kosong", "no match"],
    body: `<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
  },
  {
    id: "ui-134",
    name: "search-plus",
    category: "UI",
    tags: ["perbesar pencarian", "zoom search", "cari lebih"],
    body: `<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>`,
  },
  {
    id: "ar-101",
    name: "undo-2",
    category: "Arrows",
    tags: ["batalkan aksi", "kembali", "undo", "revert"],
    body: `<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/>`,
  },
  {
    id: "ar-102",
    name: "corner-down-right-2",
    category: "Arrows",
    tags: ["sub-item", "indentasi", "turunan", "next"],
    body: `<polyline points="15 10 20 15 15 20"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>`,
  },
  {
    id: "ar-103",
    name: "arrow-up-down-2",
    category: "Arrows",
    tags: ["geser atas bawah", "sortir", "vertikal"],
    body: `<path d="m7 20 4-4-4-4"/><path d="M11 16H3"/><path d="m17 4-4 4 4 4"/><path d="M13 8h8"/>`,
  },
  {
    id: "ar-104",
    name: "arrow-left-right-2",
    category: "Arrows",
    tags: ["geser kiri kanan", "tukar", "horizontal"],
    body: `<path d="M18 8L22 12L18 16"/><path d="M2 12H22"/><path d="M6 16L2 12L6 8"/>`,
  },
  {
    id: "ar-105",
    name: "chevrons-up-down",
    category: "Arrows",
    tags: ["combobox", "dropdown pilih", "urutkan", "select"],
    body: `<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>`,
  },
  {
    id: "ar-106",
    name: "chevrons-left-right",
    category: "Arrows",
    tags: ["lebar", "geser kiri kanan", "resize horizontal"],
    body: `<path d="m9 7-5 5 5 5"/><path d="m15 7 5 5-5 5"/>`,
  },
  {
    id: "ar-107",
    name: "move-up-left",
    category: "Arrows",
    tags: ["geser kiri atas", "diagonal", "up left"],
    body: `<path d="M13 5H5V13"/><path d="M5 5L19 19"/>`,
  },
  {
    id: "ar-108",
    name: "move-up-right",
    category: "Arrows",
    tags: ["geser kanan atas", "diagonal", "up right"],
    body: `<path d="M13 5H19V11"/><path d="M19 5L5 19"/>`,
  },
  {
    id: "ar-109",
    name: "move-down-left",
    category: "Arrows",
    tags: ["geser kiri bawah", "diagonal", "down left"],
    body: `<path d="M11 19H5V13"/><path d="M5 19L19 5"/>`,
  },
  {
    id: "ar-110",
    name: "move-down-right",
    category: "Arrows",
    tags: ["geser kanan bawah", "diagonal", "down right"],
    body: `<path d="M13 19H19V13"/><path d="M19 19L5 5"/>`,
  },
  {
    id: "ar-111",
    name: "arrow-up-0-1",
    category: "Arrows",
    tags: ["urutkan angka naik", "0 ke 1", "sort asc"],
    body: `<path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><rect width="4" height="6" x="15" y="4" rx="2"/><path d="M15 20h4"/><path d="M17 14v6"/>`,
  },
  {
    id: "ar-112",
    name: "arrow-down-1-0",
    category: "Arrows",
    tags: ["urutkan angka turun", "1 ke 0", "sort desc"],
    body: `<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M17 10V4h-2"/><path d="M15 10h4"/><rect width="4" height="6" x="15" y="14" rx="2"/>`,
  },
  {
    id: "ar-113",
    name: "arrow-up-a-z",
    category: "Arrows",
    tags: ["urutkan abjad a-z", "alfabet naik", "sort az"],
    body: `<path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="M20 8h-5"/><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10"/><path d="M15 14h5l-5 6h5"/>`,
  },
  {
    id: "ar-114",
    name: "arrow-down-z-a",
    category: "Arrows",
    tags: ["urutkan abjad z-a", "alfabet turun", "sort za"],
    body: `<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M20 8h-5l5-6h-5"/><path d="M15 14v3.5a2.5 2.5 0 0 0 5 0V14"/><path d="M20 16h-5"/>`,
  },
  {
    id: "ar-115",
    name: "arrow-up-wide-narrow",
    category: "Arrows",
    tags: ["lebar ke sempit naik", "sort width", "filter"],
    body: `<path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/>`,
  },
  {
    id: "ar-116",
    name: "arrow-down-narrow-wide",
    category: "Arrows",
    tags: ["sempit ke lebar turun", "sort width", "filter"],
    body: `<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h4"/><path d="M11 8h7"/><path d="M11 12h10"/>`,
  },
  {
    id: "ar-117",
    name: "corner-up-left-2",
    category: "Arrows",
    tags: ["balik arah", "kiri atas", "undo"],
    body: `<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>`,
  },
  {
    id: "ar-118",
    name: "corner-up-right-2",
    category: "Arrows",
    tags: ["maju arah", "kanan atas", "redo"],
    body: `<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>`,
  },
  {
    id: "ar-119",
    name: "send-2",
    category: "Arrows",
    tags: ["kirim", "pesawat kertas", "submit", "pesan"],
    body: `<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>`,
  },
  {
    id: "ar-120",
    name: "share",
    category: "Arrows",
    tags: ["bagikan", "ekspor", "kirim tautan", "share"],
    body: `<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>`,
  },
  {
    id: "ar-121",
    name: "arrow-up-from-dot",
    category: "Arrows",
    tags: ["naik dari titik", "unggah", "upload", "launch"],
    body: `<path d="m5 9 7-7 7 7"/><path d="M12 16V2"/><circle cx="12" cy="21" r="1"/>`,
  },
  {
    id: "ar-122",
    name: "arrow-down-from-line",
    category: "Arrows",
    tags: ["turun dari garis", "jatuh", "drop", "down"],
    body: `<path d="M19 3H5"/><path d="M12 21V7"/><path d="m6 15 6 6 6-6"/>`,
  },
  {
    id: "ar-123",
    name: "arrow-up-to-line",
    category: "Arrows",
    tags: ["naik ke atas", "top", "scroll up"],
    body: `<path d="M5 3h14"/><path d="m18 13-6-6-6 6"/><path d="M12 7v14"/>`,
  },
  {
    id: "ar-124",
    name: "arrow-left-to-line",
    category: "Arrows",
    tags: ["geser ke kiri mentok", "awal baris", "left"],
    body: `<path d="M3 19V5"/><path d="m13 6-6 6 6 6"/><path d="M7 12h14"/>`,
  },
  {
    id: "md-99",
    name: "camera-2",
    category: "Media",
    tags: ["kamera foto", "jepret", "potret", "lens"],
    body: `<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>`,
  },
  {
    id: "md-100",
    name: "video-2",
    category: "Media",
    tags: ["kamera video", "rekam", "film", "camcorder"],
    body: `<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>`,
  },
  {
    id: "md-101",
    name: "mic-3",
    category: "Media",
    tags: ["mikrofon vokal", "rekam suara", "audio", "studio"],
    body: `<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>`,
  },
  {
    id: "md-102",
    name: "music-2",
    category: "Media",
    tags: ["not balok", "lagu", "musik", "audio"],
    body: `<circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/>`,
  },
  {
    id: "md-103",
    name: "music-3",
    category: "Media",
    tags: ["not musik", "nada", "lagu", "melodi"],
    body: `<circle cx="9" cy="18" r="4"/><path d="M13 18V3l6-1v15"/><circle cx="15" cy="17" r="4"/>`,
  },
  {
    id: "md-104",
    name: "music-4",
    category: "Media",
    tags: ["nada lagu", "musik", "audio", "playlist"],
    body: `<path d="M9 18V5l12-2v13"/><path d="m9 9 12-2"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,
  },
  {
    id: "md-105",
    name: "headphones-2",
    category: "Media",
    tags: ["headphone", "dengar musik", "audio", "studio"],
    body: `<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>`,
  },
  {
    id: "md-106",
    name: "volume-off",
    category: "Media",
    tags: ["tanpa suara", "mute", "senyap", "audio off"],
    body: `<path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/><path d="M22 2 2 22"/><path d="M11 5 6 9H2v6h4l5 4V5Z"/>`,
  },
  {
    id: "md-107",
    name: "play-2",
    category: "Media",
    tags: ["tombol putar", "mainkan", "video", "musik"],
    body: `<polygon points="6 3 20 12 6 21 6 3"/>`,
  },
  {
    id: "md-108",
    name: "pause-2",
    category: "Media",
    tags: ["tombol jeda", "tahan", "video", "audio"],
    body: `<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>`,
  },
  {
    id: "md-109",
    name: "square-play",
    category: "Media",
    tags: ["putar kotak", "video", "player", "media"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 8 6 4-6 4Z"/>`,
  },
  {
    id: "md-110",
    name: "circle-play",
    category: "Media",
    tags: ["putar lingkaran", "video", "mainkan", "media"],
    body: `<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>`,
  },
  {
    id: "md-111",
    name: "image-2",
    category: "Media",
    tags: ["foto pemandangan", "gambar", "galeri", "ilustrasi"],
    body: `<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>`,
  },
  {
    id: "md-112",
    name: "crop-2",
    category: "Media",
    tags: ["pangkas foto", "crop", "bingkai", "edit"],
    body: `<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>`,
  },
  {
    id: "md-113",
    name: "brush-2",
    category: "Media",
    tags: ["kuas lukis", "cat", "desain", "ilustrasi"],
    body: `<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>`,
  },
  {
    id: "md-114",
    name: "palette-2",
    category: "Media",
    tags: ["palet warna", "desain", "warna", "kreatif"],
    body: `<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>`,
  },
  {
    id: "md-115",
    name: "pen-line",
    category: "Media",
    tags: ["pena garis", "tanda tangan", "tulis", "vektor"],
    body: `<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.837a.5.5 0 0 1-.62-.62l.837-2.872a2 2 0 0 1 .506-.854z"/>`,
  },
  {
    id: "md-116",
    name: "pencil-ruler",
    category: "Media",
    tags: ["pensil penggaris", "desain", "ukur", "gambar"],
    body: `<path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m18 16 2-2"/><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>`,
  },
  {
    id: "md-117",
    name: "ruler",
    category: "Media",
    tags: ["penggaris", "ukur", "jarak", "desain"],
    body: `<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>`,
  },
  {
    id: "md-118",
    name: "monitor-play",
    category: "Media",
    tags: ["putar di layar", "presentasi video", "monitor"],
    body: `<path d="M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z"/><path d="M12 17v4"/><path d="M8 21h8"/><rect x="2" y="3" width="20" height="14" rx="2"/>`,
  },
  {
    id: "md-119",
    name: "smartphone-charging",
    category: "Media",
    tags: ["cas hp", "mengisi daya", "ponsel", "baterai"],
    body: `<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12.667 8 10 12h4l-2.667 4"/>`,
  },
  {
    id: "md-120",
    name: "tablet-2",
    category: "Media",
    tags: ["tablet layar", "ipad", "perangkat", "digital"],
    body: `<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/>`,
  },
  {
    id: "md-121",
    name: "laptop-2",
    category: "Media",
    tags: ["komputer jinjing", "laptop", "notebook", "kerja"],
    body: `<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>`,
  },
  {
    id: "md-122",
    name: "clapperboard-2",
    category: "Media",
    tags: ["film", "video", "syuting", "produksi"],
    body: `<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>`,
  },
  {
    id: "cm-100",
    name: "store-2",
    category: "Commerce",
    tags: ["toko fisik", "minimarket", "outlet", "usaha"],
    body: `<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>`,
  },
  {
    id: "cm-101",
    name: "shopping-bag-2",
    category: "Commerce",
    tags: ["tas belanja", "kantong toko", "produk", "belanja"],
    body: `<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>`,
  },
  {
    id: "cm-102",
    name: "shopping-cart-2",
    category: "Commerce",
    tags: ["keranjang belanja", "troli", "toko", "checkout"],
    body: `<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>`,
  },
  {
    id: "cm-103",
    name: "tag-2",
    category: "Commerce",
    tags: ["label harga", "tag", "kategori", "diskon"],
    body: `<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>`,
  },
  {
    id: "cm-104",
    name: "truck-2",
    category: "Commerce",
    tags: ["truk kirim", "ekspedisi", "logistik", "antar"],
    body: `<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>`,
  },
  {
    id: "cm-105",
    name: "package-2",
    category: "Commerce",
    tags: ["paket barang", "kotak kirim", "order", "stok"],
    body: `<path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/>`,
  },
  {
    id: "cm-106",
    name: "coins-2",
    category: "Commerce",
    tags: ["koin emas", "tabungan", "uang", "saldo"],
    body: `<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>`,
  },
  {
    id: "cm-107",
    name: "calculator-2",
    category: "Commerce",
    tags: ["kalkulator hitung", "biaya", "laba", "pajak"],
    body: `<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>`,
  },
  {
    id: "cm-108",
    name: "percent-3",
    category: "Commerce",
    tags: ["diskon persen", "promo", "potongan harga"],
    body: `<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>`,
  },
  {
    id: "cm-109",
    name: "receipt-2",
    category: "Commerce",
    tags: ["struk belanja", "nota pembayaran", "invoice"],
    body: `<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>`,
  },
  {
    id: "cm-110",
    name: "badge-info",
    category: "Commerce",
    tags: ["info produk", "spesifikasi", "detail", "lencana"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>`,
  },
  {
    id: "cm-111",
    name: "badge-help",
    category: "Commerce",
    tags: ["bantuan", "tanya produk", "faq", "support"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" x2="12.01" y1="17" y2="17"/>`,
  },
  {
    id: "cm-112",
    name: "badge-alert",
    category: "Commerce",
    tags: ["stok menipis", "peringatan", "promo terbatas"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>`,
  },
  {
    id: "cm-113",
    name: "badge-x",
    category: "Commerce",
    tags: ["produk habis", "ditolak", "tidak tersedia"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>`,
  },
  {
    id: "cm-114",
    name: "badge-minus",
    category: "Commerce",
    tags: ["kurang kuota", "diskon kurang", "minus"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><line x1="8" x2="16" y1="12" y2="12"/>`,
  },
  {
    id: "cm-115",
    name: "badge-plus",
    category: "Commerce",
    tags: ["bonus tambah", "paket plus", "unggulan"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="8" x2="16" y1="12" y2="12"/>`,
  },
  {
    id: "cm-116",
    name: "badge-indian-rupee",
    category: "Commerce",
    tags: ["mata uang", "biaya", "tarif", "harga"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M8 8h8"/><path d="M8 12h8"/><path d="m13 17-5-1h1a4 4 0 0 0 0-8"/>`,
  },
  {
    id: "cm-117",
    name: "badge-euro",
    category: "Commerce",
    tags: ["euro", "valas", "mata uang", "internasional"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M7 12h5"/><path d="M15 8.8a4 4 0 1 0 0 6.4"/>`,
  },
  {
    id: "cm-118",
    name: "badge-pound-sterling",
    category: "Commerce",
    tags: ["pound", "valas", "mata uang", "keuangan"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M8 12h5"/><path d="M10 16V9.5a2.5 2.5 0 0 1 5 0"/><path d="M8 16h7"/>`,
  },
  {
    id: "cm-119",
    name: "badge-japanese-yen",
    category: "Commerce",
    tags: ["yen", "valas", "mata uang", "transaksi"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M9 12h6"/><path d="M9 15h6"/><path d="m9 8 3 4 3-4"/><path d="M12 12v5"/>`,
  },
  {
    id: "cm-120",
    name: "badge-swiss-franc",
    category: "Commerce",
    tags: ["franc", "valas", "mata uang", "keuangan"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M10 17V7h5"/><path d="M10 12h4"/><path d="M8 15h5"/>`,
  },
  {
    id: "cm-121",
    name: "badge-russian-ruble",
    category: "Commerce",
    tags: ["ruble", "valas", "mata uang", "keuangan"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M9 12h4.5a2.5 2.5 0 0 0 0-5H10v10"/><path d="M8 15h4"/>`,
  },
  {
    id: "cm-122",
    name: "badge-turkish-lira",
    category: "Commerce",
    tags: ["lira", "valas", "mata uang", "keuangan"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M15 8.8a4 4 0 1 0 0 6.4"/><path d="M9 7v10"/><path d="m13 10-6 2"/>`,
  },
  {
    id: "cm-123",
    name: "badge-bitcoin",
    category: "Commerce",
    tags: ["kripto", "aset digital", "koin", "blockchain"],
    body: `<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M11 6v1"/><path d="M11 17v1"/><path d="M13 6v1"/><path d="M13 17v1"/><path d="M9 8h4.5a2 2 0 0 1 0 4H9h5a2 2 0 0 1 0 4H9"/>`,
  },
  {
    id: "fl-102",
    name: "file-spreadsheet-2",
    category: "Files",
    tags: ["tabel data", "sheet", "csv", "excel"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>`,
  },
  {
    id: "fl-103",
    name: "file-code-2",
    category: "Files",
    tags: ["berkas kode", "source code", "dev", "skrip"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m5 12-3 3 3 3"/><path d="m9 18 3-3-3-3"/>`,
  },
  {
    id: "fl-104",
    name: "file-json-2",
    category: "Files",
    tags: ["file json", "struktur data", "konfigurasi"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"/><path d="M8 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"/>`,
  },
  {
    id: "fl-105",
    name: "file-text-2",
    category: "Files",
    tags: ["dokumen teks", "catatan", "laporan", "surat"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`,
  },
  {
    id: "fl-106",
    name: "file-image-2",
    category: "Files",
    tags: ["berkas gambar", "foto", "grafis", "png"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="10" cy="13" r="2"/><path d="m20 17-1.09-1.09a2 2 0 0 0-2.82 0L10 22"/>`,
  },
  {
    id: "fl-107",
    name: "file-video-2",
    category: "Files",
    tags: ["berkas video", "rekaman", "film", "mp4"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m2 19 4-2v4l-4-2Z"/><rect width="8" height="6" x="6" y="16" rx="1"/>`,
  },
  {
    id: "fl-108",
    name: "file-audio-2",
    category: "Files",
    tags: ["berkas audio", "lagu", "rekaman suara", "mp3"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 17v-5l4-1v5"/><circle cx="6" cy="17" r="2"/><circle cx="10" cy="16" r="2"/>`,
  },
  {
    id: "fl-109",
    name: "file-archive-2",
    category: "Files",
    tags: ["berkas arsip", "zip", "paket file", "kompres"],
    body: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="10" cy="20" r="2"/><path d="M10 7V6"/><path d="M10 12v-2"/><path d="M10 18v-2"/>`,
  },
  {
    id: "fl-110",
    name: "file-check-2",
    category: "Files",
    tags: ["file disetujui", "selesai dicek", "valid"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m3 15 2 2 4-4"/>`,
  },
  {
    id: "fl-111",
    name: "file-plus-2",
    category: "Files",
    tags: ["buat file baru", "tambah dokumen", "new"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M5 12v6"/><path d="M2 15h6"/>`,
  },
  {
    id: "fl-112",
    name: "file-minus-2",
    category: "Files",
    tags: ["hapus bagian file", "kurang", "remove"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M2 15h6"/>`,
  },
  {
    id: "fl-113",
    name: "file-x-2",
    category: "Files",
    tags: ["tolak file", "hapus dokumen", "error"],
    body: `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m2 13 6 6"/><path d="m8 13-6 6"/>`,
  },
  {
    id: "fl-114",
    name: "folder-plus-2",
    category: "Files",
    tags: ["folder baru", "tambah direktori", "new folder"],
    body: `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M12 10v6"/><path d="M9 13h6"/>`,
  },
  {
    id: "fl-115",
    name: "folder-minus-2",
    category: "Files",
    tags: ["folder kurang", "hapus direktori", "minus"],
    body: `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M9 13h6"/>`,
  },
  {
    id: "fl-116",
    name: "folder-open-2",
    category: "Files",
    tags: ["buka folder", "direktori terbuka", "open"],
    body: `<path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"/>`,
  },
  {
    id: "fl-117",
    name: "folder-check-2",
    category: "Files",
    tags: ["folder terverifikasi", "selesai", "aman"],
    body: `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="m9 13 2 2 4-4"/>`,
  },
  {
    id: "fl-118",
    name: "folder-lock-2",
    category: "Files",
    tags: ["folder terkunci", "rahasia", "privasi"],
    body: `<rect width="8" height="5" x="14" y="17" rx="1"/><path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"/><path d="M20 17v-2a2 2 0 1 0-4 0v2"/>`,
  },
  {
    id: "fl-119",
    name: "clipboard-2",
    category: "Files",
    tags: ["papan klip", "salin", "tempel", "catatan"],
    body: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>`,
  },
  {
    id: "fl-120",
    name: "clipboard-check-2",
    category: "Files",
    tags: ["salinan valid", "selesai disalin", "cek"],
    body: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>`,
  },
  {
    id: "fl-121",
    name: "clipboard-list-2",
    category: "Files",
    tags: ["daftar periksa", "catatan tugas", "todo"],
    body: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>`,
  },
  {
    id: "fl-122",
    name: "book-2",
    category: "Files",
    tags: ["buku panduan", "dokumentasi", "baca"],
    body: `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>`,
  },
  {
    id: "fl-123",
    name: "book-open-2",
    category: "Files",
    tags: ["baca buku", "artikel", "panduan terbuka"],
    body: `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
  },
  {
    id: "fl-124",
    name: "database-2",
    category: "Files",
    tags: ["basis data", "penyimpanan data", "server", "sql"],
    body: `<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>`,
  },
  {
    id: "fl-125",
    name: "server-2",
    category: "Files",
    tags: ["server rack", "hosting", "infrastruktur", "data"],
    body: `<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>`,
  }
    ];

    /**
     * 2. STATE APLIKASI
     */
    const state = {
      searchQuery: '',
      activeCategory: 'Semua',
      color: '#1e293b',
      size: 24,
      strokeWidth: 2
    };

    /**
     * 3. REFERENSI DOM
     */
    const dom = {
      grid: document.getElementById('icon-grid'),
      emptyState: document.getElementById('empty-state'),
      resultsInfo: document.getElementById('results-info'),
      totalBadge: document.getElementById('total-count-badge'),
      searchInput: document.getElementById('search-input'),
      clearSearchBtn: document.getElementById('clear-search-btn'),
      categoryPills: document.getElementById('category-pills'),
      colorPicker: document.getElementById('color-picker'),
      colorHexInput: document.getElementById('color-hex-input'),
      colorPresets: document.getElementById('color-presets'),
      sizeSlider: document.getElementById('size-slider'),
      sizeValue: document.getElementById('size-value'),
      strokeSlider: document.getElementById('stroke-slider'),
      strokeValue: document.getElementById('stroke-value'),
      resetCustomizerBtn: document.getElementById('reset-customizer-btn'),
      emptyResetBtn: document.getElementById('empty-reset-btn'),
      themeToggleBtn: document.getElementById('theme-toggle-btn'),
      downloadZipBtn: document.getElementById('download-zip-btn'),
      toast: document.getElementById('toast'),
      toastMessage: document.getElementById('toast-message')
    };

    let toastTimeout = null;

    /**
     * 4. HELPER FUNCTIONS (Export, Clipboard, Toast)
     */
    function buildSvgString(icon, { color = state.color, size = state.size, strokeWidth = state.strokeWidth } = {}) {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${icon.body}</svg>`;
    }

    function buildJsxString(icon) {
      const jsxBody = icon.body
        .replace(/stroke-width/g, 'strokeWidth')
        .replace(/stroke-linecap/g, 'strokeLinecap')
        .replace(/stroke-linejoin/g, 'strokeLinejoin');
      return `<svg xmlns="http://www.w3.org/2000/svg" width={${state.size}} height={${state.size}} viewBox="0 0 24 24" fill="none" stroke="${state.color}" strokeWidth={${state.strokeWidth}} strokeLinecap="round" strokeLinejoin="round" className="icon icon-${icon.name}">${jsxBody}</svg>`;
    }

    function showToast(message) {
      dom.toastMessage.textContent = message;
      dom.toast.classList.remove('opacity-0', 'translate-y-4');
      dom.toast.classList.add('opacity-100', 'translate-y-0');

      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        dom.toast.classList.remove('opacity-100', 'translate-y-0');
        dom.toast.classList.add('opacity-0', 'translate-y-4');
      }, 2200);
    }

    function copyTextToClipboard(text, successMsg) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch (err) {
        showToast('Gagal menyalin ke clipboard');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    function downloadSvg(icon) {
      const svgContent = buildSvgString(icon);
      const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${icon.name}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast(`Diunduh: ${icon.name}.svg`);
    }

    function downloadPng(icon) {
      const svgContent = buildSvgString(icon);
      const exportSize = Math.max(state.size, 64); // Pastikan PNG tetap tajam
      const canvas = document.createElement('canvas');
      canvas.width = exportSize;
      canvas.height = exportSize;
      const ctx = canvas.getContext('2d');

      const img = new Image();
      const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, exportSize, exportSize);
        URL.revokeObjectURL(url);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `${icon.name}-${exportSize}px.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(`Diunduh: ${icon.name}.png`);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        showToast('Gagal mengonversi ke PNG');
      };
      img.src = url;
    }

    async function downloadAllZip() {
      if (typeof JSZip === 'undefined') {
        showToast('Library JSZip belum dimuat');
        return;
      }
      const btn = dom.downloadZipBtn;
      const originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span class="animate-pulse">Mengemas .ZIP...</span>`;

      try {
        const zip = new JSZip();
        const folder = zip.folder('garisikon-minimalist-line');
        ICONS_DATA.forEach(icon => {
          folder.file(`${icon.name}.svg`, buildSvgString(icon));
        });
        const content = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(content);
        const link = document.createElement('a');
        link.href = url;
        link.download = `garisikon-all-${ICONS_DATA.length}-icons.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast(`${ICONS_DATA.length} ikon dikemas ke .ZIP!`);
      } catch (err) {
        console.error(err);
        showToast('Gagal membuat file .ZIP');
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }
    }

    /**
     * 5. RENDER FUNCTIONS
     */
    function renderCategoryPills() {
      dom.categoryPills.innerHTML = CATEGORIES.map(cat => {
        const isActive = state.activeCategory === cat;
        const baseClasses = 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer';
        const activeClasses = isActive
          ? 'bg-black text-white shadow-sm shadow-brand-600/30'
          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-800';
        return `<button type="button" data-category="${cat}" class="${baseClasses} ${activeClasses}">${cat}</button>`;
      }).join('');
    }

    function getFilteredIcons() {
      const q = state.searchQuery.trim().toLowerCase();
      return ICONS_DATA.filter(icon => {
        const matchesCategory = state.activeCategory === 'Semua' || icon.category === state.activeCategory;
        if (!matchesCategory) return false;
        if (!q) return true;
        return (
          icon.name.toLowerCase().includes(q) ||
          icon.category.toLowerCase().includes(q) ||
          icon.tags.some(tag => tag.toLowerCase().includes(q))
        );
      });
    }

    function renderGrid() {
      const filtered = getFilteredIcons();
      dom.resultsInfo.innerHTML = `Menampilkan <span class="font-semibold text-slate-900 dark:text-white">${filtered.length}</span> dari ${ICONS_DATA.length} ikon`;

      if (filtered.length === 0) {
        dom.grid.innerHTML = '';
        dom.emptyState.classList.remove('hidden');
        return;
      }

      dom.emptyState.classList.add('hidden');
      dom.grid.innerHTML = filtered.map(icon => {
        const svgMarkup = buildSvgString(icon);
        return `
          <div class="icon-card group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center justify-between min-h-[140px] hover:border-brand-500/60 dark:hover:border-brand-500/60 hover:shadow-md transition-all duration-150 overflow-hidden" data-id="${icon.id}">
            <!-- Category Badge -->
            <span class="self-start text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">${icon.category}</span>

            <!-- Icon Preview -->
            <div class="icon-preview my-3 flex items-center justify-center transition-transform duration-150 group-hover:scale-110">
              ${svgMarkup}
            </div>

            <!-- Icon Name -->
            <span class="text-xs font-medium text-slate-600 dark:text-slate-300 truncate max-w-full">${icon.name}</span>

            <!-- Quick Actions Overlay (Hover / Focus) -->
            <div class="icon-actions absolute inset-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm opacity-0 translate-y-2 pointer-events-none transition-all duration-150 flex flex-col items-center justify-center gap-1.5 p-2.5">
              <div class="text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-0.5 truncate max-w-full">${icon.name}</div>
              <div class="grid grid-cols-2 gap-1.5 w-full">
                <button type="button" data-action="copy-svg" data-id="${icon.id}" class="py-1.5 px-2 rounded-lg text-[11px] font-semibold bg-brand-600 hover:bg-brand-700 text-white transition-colors">
                  Copy SVG
                </button>
                <button type="button" data-action="copy-jsx" data-id="${icon.id}" class="py-1.5 px-2 rounded-lg text-[11px] font-semibold bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 text-white transition-colors">
                  Copy JSX
                </button>
                <button type="button" data-action="dl-svg" data-id="${icon.id}" class="py-1.5 px-2 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors">
                  SVG ↓
                </button>
                <button type="button" data-action="dl-png" data-id="${icon.id}" class="py-1.5 px-2 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors">
                  PNG ↓
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function updatePresetRings() {
      const buttons = dom.colorPresets.querySelectorAll('button');
      buttons.forEach(btn => {
        if (btn.dataset.color.toLowerCase() === state.color.toLowerCase()) {
          btn.classList.add('ring-brand-500');
          btn.classList.remove('ring-transparent');
        } else {
          btn.classList.remove('ring-brand-500');
          btn.classList.add('ring-transparent');
        }
      });
    }

    function syncThemeDefaultColor() {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark && state.color.toLowerCase() === '#1e293b') {
        state.color = '#f8fafc';
        dom.colorPicker.value = state.color;
        dom.colorHexInput.value = state.color;
      } else if (!isDark && state.color.toLowerCase() === '#f8fafc') {
        state.color = '#1e293b';
        dom.colorPicker.value = state.color;
        dom.colorHexInput.value = state.color;
      }
      updatePresetRings();
    }

    /**
     * 6. EVENT LISTENERS (Event Delegation untuk performa 60fps)
     */
    function bindEvents() {
      // Search input
      dom.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        dom.clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
        renderGrid();
      });

      dom.clearSearchBtn.addEventListener('click', () => {
        state.searchQuery = '';
        dom.searchInput.value = '';
        dom.clearSearchBtn.classList.add('hidden');
        dom.searchInput.focus();
        renderGrid();
      });

      // Category pills
      dom.categoryPills.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-category]');
        if (!btn) return;
        state.activeCategory = btn.dataset.category;
        renderCategoryPills();
        renderGrid();
      });

      // Color Picker & HEX
      dom.colorPicker.addEventListener('input', (e) => {
        state.color = e.target.value;
        dom.colorHexInput.value = state.color;
        updatePresetRings();
        renderGrid();
      });

      dom.colorHexInput.addEventListener('input', (e) => {
        let val = e.target.value.trim();
        if (!val.startsWith('#')) val = '#' + val;
        if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
          state.color = val;
          dom.colorPicker.value = val;
          updatePresetRings();
          renderGrid();
        }
      });

      dom.colorPresets.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-color]');
        if (!btn) return;
        state.color = btn.dataset.color;
        dom.colorPicker.value = state.color;
        dom.colorHexInput.value = state.color;
        updatePresetRings();
        renderGrid();
      });

      // Sliders
      dom.sizeSlider.addEventListener('input', (e) => {
        state.size = Number(e.target.value);
        dom.sizeValue.textContent = `${state.size}px`;
        renderGrid();
      });

      dom.strokeSlider.addEventListener('input', (e) => {
        state.strokeWidth = Number(e.target.value);
        dom.strokeValue.textContent = `${state.strokeWidth}px`;
        renderGrid();
      });

      // Reset Customizer
      dom.resetCustomizerBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.contains('dark');
        state.color = isDark ? '#f8fafc' : '#1e293b';
        state.size = 24;
        state.strokeWidth = 2;
        dom.colorPicker.value = state.color;
        dom.colorHexInput.value = state.color;
        dom.sizeSlider.value = 24;
        dom.sizeValue.textContent = '24px';
        dom.strokeSlider.value = 2;
        dom.strokeValue.textContent = '2px';
        updatePresetRings();
        renderGrid();
        showToast('Pengaturan direset ke default');
      });

      // Empty state reset
      dom.emptyResetBtn.addEventListener('click', () => {
        state.searchQuery = '';
        state.activeCategory = 'Semua';
        dom.searchInput.value = '';
        dom.clearSearchBtn.classList.add('hidden');
        renderCategoryPills();
        renderGrid();
      });

      // Dark / Light Mode Toggle
      dom.themeToggleBtn.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        syncThemeDefaultColor();
        renderGrid();
      });

      // Download All (.ZIP)
      dom.downloadZipBtn.addEventListener('click', downloadAllZip);

      // Grid Quick Actions (Event Delegation)
      dom.grid.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const iconId = btn.dataset.id;
        const action = btn.dataset.action;
        const icon = ICONS_DATA.find(item => item.id === iconId);
        if (!icon) return;

        if (action === 'copy-svg') {
          copyTextToClipboard(buildSvgString(icon), `SVG "${icon.name}" disalin!`);
        } else if (action === 'copy-jsx') {
          copyTextToClipboard(buildJsxString(icon), `JSX "${icon.name}" disalin!`);
        } else if (action === 'dl-svg') {
          downloadSvg(icon);
        } else if (action === 'dl-png') {
          downloadPng(icon);
        }
      });
    }

    /**
     * 7. INISIALISASI
     */
    function init() {
      dom.totalBadge.textContent = `${ICONS_DATA.length} Ikon`;
      renderCategoryPills();
      updatePresetRings();
      renderGrid();
      bindEvents();
    }

    init();