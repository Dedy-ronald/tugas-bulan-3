# ☕ Web Kasir profit.co — Landing Page Showcase

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Status](https://img.shields.io/static/v1?label=Status&message=Pra-Coding&color=4A7C59)

**Landing Page Showcase & Dokumentasi Perancangan Sistem — Tugas Bulan 3 (Modul Pra-Coding)**

Proyek ini adalah landing page *showcase* yang memaparkan proses perancangan sistem digitalisasi operasional UMKM kedai kopi **profit.co**. Halaman ini menyajikan alur kerja secara runtut, mulai dari identifikasi masalah, *computational thinking*, diagram teknis (flowchart, ERD, wireframe), sampai peta pengembangan produk, sehingga mentor dan penguji dapat menilai proses berpikir di balik sistem sebelum satu baris kode aplikasi ditulis.

---

## 📌 Latar Belakang & Solusi

**Studi kasus:** kedai kopi **profit.co** milik Zainal Ilmi. Kedai ini berdiri 1 bulan, memiliki 4 karyawan, dan melayani rata-rata 35 pesanan/hari (±1.050 nota kertas/bulan).

| # | Kendala (hasil wawancara) | Solusi pada web kasir |
|---|---------------------------|-----------------------|
| 1 | Pencatatan pesanan dan perhitungan total manual dengan kertas-pulpen | Input pesanan berbasis katalog menu, subtotal dan total dihitung otomatis |
| 2 | Kasir menulis ulang pesanan untuk dapur | Pesanan langsung tampil di layar Dapur tanpa salin ulang |
| 3 | Pelanggan tertukar karena hanya diingat lewat wajah/warna baju | Nomor antrean harian otomatis (reset tiap hari) |
| 4 | Rekap omzet harian dihitung manual dari tumpukan nota | Dashboard Owner menghitung omzet otomatis dari pesanan berstatus `SELESAI` |

**Arsitektur singkat:** web kasir terpusat dan *mobile-first* dengan 3 peran (**Kasir**, **Dapur**, **Owner**). Siklus status pesanan: `BARU → DIPROSES → SELESAI`.

---

## 🧩 Artefak Perancangan yang Ditampilkan

1. **Identifikasi Masalah** — wawancara UMKM
2. **Computational Thinking** — dekomposisi, pola, abstraksi, dan pseudocode
3. **Flowchart Alur Sistem** — Kasir, Dapur, dan Rekap
4. **Entity Relationship Diagram (ERD)** — 4 entitas
5. **Blueprint & Tabel Audit Konsistensi**
6. **Wireframe Mobile-First** — tampilan Kasir, Dapur, dan Owner
7. **Persona & Value Proposition Canvas (VPC)**
8. **Prioritas Fitur (MoSCoW)**
9. **Peta Tahapan Pengembangan** — Slice Map 1–3
10. **Pitch Deck & Kesimpulan**

---

## 🛠️ Tech Stack & Fitur Antarmuka

### Teknologi
| Teknologi | Keterangan |
|-----------|------------|
| HTML5 Semantik | Struktur konten yang aksesibel |
| CSS3 Murni | Tema *"Kopi & Kertas"*, tanpa framework |
| Vanilla JavaScript | Tanpa library eksternal, ringan saat live demo |

### Fitur UI/UX
- Desain responsif *mobile-first*
- *Sidebar Scroll Progress* interaktif (label section saat hover, klik untuk lompat)
- *Smooth Scroll* antar-section
- Animasi *Scroll Reveal* dengan `IntersectionObserver`
- *Lightbox* untuk pratinjau diagram dan wireframe

---

## 📁 Struktur Folder Proyek

```text
tugas-bulan-3/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── flowchart-kasir.png
│   ├── flowchart-dapur-rekap.png
│   ├── erd-profitco.png
│   ├── wireframe-1-kasir.png
│   ├── wireframe-2-dapur.png
│   └── wireframe-3-owner.png
└── README.md
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

### Opsi 1 — Langsung
Buka file `index.html` langsung di browser (klik dua kali atau *Open with* browser pilihan).

### Opsi 2 — Local Server
- **VS Code:** pasang ekstensi **Live Server**, klik kanan `index.html`, lalu pilih **Open with Live Server**.
- **Terminal:**
  ```bash
  npx serve .
  ```
  Lalu buka alamat yang ditampilkan (umumnya `http://localhost:3000`).

---

## 👤 Author & Kredit

- **Nama:** Dedy Ronald
- **GitHub:** [github.com/Dedy-ronald](https://github.com/Dedy-ronald)
- **Keterangan:** Dibuat sebagai bagian dari tugas akhir **Modul Pra-Coding (Bulan 3)**.
