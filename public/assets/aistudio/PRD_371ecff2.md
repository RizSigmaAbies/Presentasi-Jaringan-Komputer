# PRD: Web Presentasi "Konsep Kunci Privat dan Algoritma AES"

| Atribut | Keterangan |
| --- | --- |
| Nama produk | Web Presentasi Kunci Privat dan AES |
| Mata kuliah | Jaringan Komputer (Semester 1) |
| Versi dokumen | 1.0 |
| Tanggal | 4 Desember 2026 |
| Status | Rilis awal (v1.0 sudah berjalan) |
| Jenis produk | Web slide deck satu halaman (HTML, CSS, JavaScript) |
| Bahasa | Indonesia |

---

## 1. Ringkasan Produk

Web presentasi interaktif untuk menyampaikan materi **Konsep Kunci Privat dan Algoritma AES** dalam waktu **±15 menit** kepada mahasiswa semester 1. Produk berupa satu file HTML mandiri berisi 13 slide, catatan pembicara di bawah setiap slide, dan tampilan bertema synthwave/cyberpunk.

Produk dirancang agar mudah dipahami audiens **awam** (belum mengenal kriptografi), sehingga setiap istilah teknis disertai penjelasan dan analogi sederhana.

## 2. Latar Belakang dan Masalah

| Masalah | Dampak |
| --- | --- |
| Materi kriptografi (AES) penuh istilah teknis | Audiens awam bingung dan kehilangan alur |
| Slide konvensional cenderung penuh teks dan monoton | Perhatian audiens cepat turun |
| Waktu presentasi hanya 15 menit | Materi harus ringkas tanpa kehilangan pemahaman |
| Presentasi kelompok perlu pembagian bagian yang jelas | Pembicara bergantian tanpa kehilangan struktur |
| Pembicara butuh naskah | Tanpa catatan, penyampaian tidak runtut |

## 3. Tujuan dan Non-Tujuan

### 3.1 Tujuan
1. Menyampaikan **9 poin materi** secara berurutan dalam ±15 menit.
2. Membuat audiens awam memahami konsep dasar kunci privat, kriptografi simetris, dan alur kerja AES.
3. Menyediakan **catatan pembicara** yang natural dan mudah dibacakan.
4. Menyediakan **pembagian 3 sesi** yang rapi untuk presentasi bergantian.
5. Tampil menarik secara visual (tema neon) tanpa mengorbankan keterbacaan.

### 3.2 Non-Tujuan (di luar cakupan v1.0)
- Bukan alat penulisan slide (tidak ada editor di dalam halaman).
- Tidak ada akun pengguna, penyimpanan data, atau backend.
- Tidak ada simulasi enkripsi AES yang berjalan (hanya penjelasan konseptual).
- Tidak mencakup kriptografi asimetris secara mendalam (hanya disinggung sebagai solusi distribusi kunci).

### 3.3 Indikator Keberhasilan

| Indikator | Target |
| --- | --- |
| Durasi presentasi | 15 hingga 16 menit |
| Poin materi tercakup | 9 dari 9, urutan sesuai |
| Jumlah slide | 11 hingga 13 (aktual: 13) |
| Audiens dapat menjelaskan ulang: apa itu kunci, apa itu enkripsi, dan 4 tahap round AES | Mayoritas audiens (uji lisan di akhir) |
| Pertanyaan klarifikasi dasar saat sesi tanya jawab | Berkurang dibanding versi ringkas awal |
| Halaman tampil benar di laptop dan proyektor | Tanpa error layout |

## 4. Pengguna Sasaran

| Persona | Deskripsi | Kebutuhan utama |
| --- | --- | --- |
| **Presenter** (mahasiswa) | Menyampaikan materi di kelas, bisa berkelompok | Naskah siap baca, struktur sesi jelas, navigasi cepat |
| **Audiens awam** | Mahasiswa semester 1, belum paham kriptografi | Istilah dijelaskan, analogi, visual sederhana |
| **Dosen/penilai** | Menilai kelengkapan dan kebenaran materi | 9 poin berurutan, akurasi teknis, referensi standar (FIPS 197) |

## 5. Ruang Lingkup Konten

Sembilan poin wajib, berurutan:

1. Pengertian kunci privat (Private Key)
2. Fungsi dan peran kunci privat dalam kriptografi
3. Prinsip kerja kriptografi simetris
4. Pengertian dan sejarah algoritma AES
5. Struktur dan cara kerja algoritma AES
6. Tahapan proses enkripsi dan dekripsi AES
7. Jenis ukuran kunci AES (128, 192, 256 bit)
8. Kelebihan dan kekurangan AES
9. Contoh penerapan AES dalam keamanan data dan jaringan komputer

### 5.1 Struktur Slide dan Alokasi Waktu

| No | Slide | Sesi | Poin | Waktu |
| --- | --- | --- | --- | --- |
| 1 | Judul | Pembuka | n/a | 0,5 mnt |
| 2 | Agenda (9 poin, 3 sesi) | Pembuka | n/a | 0,5 mnt |
| 3 | Kamus Mini (istilah dasar) | Sesi 1 | Pengantar | 1 mnt |
| 4 | Pengertian kunci privat | Sesi 1 | 1 | 1 mnt |
| 5 | Fungsi dan peran kunci privat | Sesi 1 | 2 | 1 mnt |
| 6 | Prinsip kerja kriptografi simetris | Sesi 1 | 3 | 1,5 mnt |
| 7 | Pengertian dan sejarah AES | Sesi 2 | 4 | 1,5 mnt |
| 8 | Struktur dan cara kerja AES (matriks state 4x4) | Sesi 2 | 5 | 1,5 mnt |
| 9 | Tahapan enkripsi dan dekripsi (4 operasi round) | Sesi 2 | 6 | 2 mnt |
| 10 | Ukuran kunci AES | Sesi 2 | 7 | 1 mnt |
| 11 | Kelebihan dan kekurangan | Sesi 3 | 8 | 1,5 mnt |
| 12 | Contoh penerapan | Sesi 3 | 9 | 1,5 mnt |
| 13 | Kesimpulan dan tanya jawab | Penutup | n/a | 1 mnt |
| | **Total** | | | **±15,5 mnt** |

**Pembagian sesi untuk presenter bergantian:** Sesi 1 (slide 3 hingga 6), Sesi 2 (slide 7 hingga 10), Sesi 3 (slide 11 dan 12).

### 5.2 Pola Isi Setiap Slide
Setiap slide materi memuat:
- Label sesi dan nomor poin.
- Judul dan **poin-poin singkat** (maksimal 3 hingga 4 baris per poin).
- **Satu elemen visual** (diagram alur, matriks, tabel, atau chip) atau baris saran visual.
- Kotak penjelas **"Bahasa awamnya" / "Contoh kasus"** untuk istilah teknis.
- **Catatan Pembicara** dalam bahasa Indonesia yang natural, termasuk analogi (gembok, papan teka-teki 4x4, mengocok kartu).

## 6. Kebutuhan Fungsional

Prioritas: **P0** wajib, **P1** penting, **P2** opsional.

| ID | Kebutuhan | Prioritas | Status |
| --- | --- | --- | --- |
| FR-01 | Menampilkan satu slide aktif pada satu waktu | P0 | Selesai |
| FR-02 | Navigasi slide dengan tombol Sebelumnya dan Berikutnya | P0 | Selesai |
| FR-03 | Navigasi dengan keyboard: panah kiri/kanan dan spasi (maju) | P0 | Selesai |
| FR-04 | Penghitung posisi slide (contoh "5 / 13") | P0 | Selesai |
| FR-05 | Progress bar yang bertambah sesuai posisi slide | P1 | Selesai |
| FR-06 | Catatan pembicara tampil di bawah setiap slide | P0 | Selesai |
| FR-07 | Tombol dan pintasan **N** untuk menampilkan/menyembunyikan catatan | P0 | Selesai |
| FR-08 | Tombol dan pintasan **F** untuk mode layar penuh | P1 | Selesai |
| FR-09 | Label sesi berwarna pada setiap slide (Sesi 1, 2, 3) | P0 | Selesai |
| FR-10 | Aksen warna otomatis mengikuti sesi (cyan, pink, amber) | P1 | Selesai |
| FR-11 | Animasi transisi saat pindah slide | P2 | Selesai |
| FR-12 | Visual diagram: alur simetris, matriks 4x4, 4 langkah round, tabel kunci, chip penerapan | P0 | Selesai |
| FR-13 | Kotak penjelas istilah awam di slide materi | P0 | Selesai |
| FR-14 | Field identitas presenter (Nama/NIM/Kelompok) dapat diisi di slide judul | P1 | Selesai (isi manual di teks) |
| FR-15 | Dukungan swipe pada layar sentuh | P2 | Belum |
| FR-16 | Timer presentasi 15 menit | P2 | Belum |
| FR-17 | Tampilan cetak/ekspor PDF | P2 | Belum |

## 7. Kebutuhan Non-Fungsional

| Kategori | Kebutuhan |
| --- | --- |
| **Kinerja** | Satu file HTML mandiri, ringan, tanpa framework. Slide berpindah instan |
| **Kompatibilitas** | Browser modern (Chrome, Edge, Firefox, Safari). Layar laptop dan proyektor 16:9. Mobile dapat dibaca |
| **Keterbacaan** | Ukuran teks fluid (`clamp`), kontras tinggi (teks terang di latar gelap) |
| **Aksesibilitas** | Navigasi keyboard penuh. Animasi dimatikan jika perangkat meminta *reduced motion* |
| **Keandalan** | Tahan jika font eksternal gagal dimuat (ada font cadangan) |
| **Portabilitas** | Tidak bergantung penyimpanan browser. Tidak ada permintaan jaringan selain font |
| **Keamanan** | Tidak ada input pengguna, tidak ada data sensitif, tidak ada skrip pihak ketiga |
| **Kemudahan perawatan** | Struktur sederhana: satu `<section class="slide">` per slide, gaya di satu blok CSS |

## 8. Kebutuhan Desain (UI/UX)

### 8.1 Konsep Visual
Tema **synthwave / Vice City (ala GTA 6)**: langit malam ungu menuju oranye-merah muda, matahari bergaris, lantai grid neon, scanline ala CRT, panel kaca gelap dengan sudut terpotong.

### 8.2 Palet Warna

| Peran | Warna |
| --- | --- |
| Latar dasar | `#0b0420` (ungu gelap) |
| Gradien langit | `#07021a` ke `#220a46` ke `#7b1a6e` ke `#ff5e5b` |
| Sesi 1 / aksen utama | Cyan `#19f5e6` |
| Sesi 2 / sorotan | Pink neon `#ff2d95` |
| Sesi 3 / catatan | Amber `#ffb000` |
| Pembuka/penutup | Violet `#8b5cff` |
| Teks | `#f6efff`, teks sekunder `#b9a9ec` |

### 8.3 Tipografi
- **Judul:** Orbitron (huruf kapital, spasi huruf lebar).
- **Isi:** Rajdhani (semi-bold untuk poin).
- **Cadangan:** Segoe UI, Arial, monospace untuk label teknis.
- Efek glitch tipis pada judul utama (hanya jika *reduced motion* tidak aktif).

### 8.4 Komponen UI

| Komponen | Deskripsi |
| --- | --- |
| Kartu slide | Panel gelap transparan, tepi neon, sudut terpotong, animasi masuk |
| Label sesi (tag) | Pil miring berwarna sesuai sesi |
| Kotak diagram (`.bx`) | Kotak bergaris neon untuk alur proses |
| Matriks state | Grid 4x4 sel gradien cyan-pink |
| Kartu istilah (`.term`) | Kartu kecil untuk definisi dan langkah |
| Kotak penjelas (`.expl`) | Kotak garis putus untuk "Bahasa awamnya" dan contoh kasus |
| Catatan pembicara | Panel amber bergaya terminal dengan tanda `//` |
| Tombol navigasi | Tombol miring neon (hover menyala) |

### 8.5 Prinsip Konten
- Poin maksimal 3 hingga 4 baris, kalimat aktif dan singkat.
- Setiap istilah teknis diperkenalkan sebelum dipakai (lihat slide Kamus Mini).
- Satu ide utama per slide.
- Analogi diutamakan dari kehidupan sehari-hari (gembok, PIN ATM, kocok kartu).

## 9. Arsitektur Teknis

| Aspek | Keputusan |
| --- | --- |
| Teknologi | HTML5, CSS3, JavaScript vanilla (tanpa framework/library) |
| Format | Satu file `aes_presentasi.html` mandiri (CSS dan JS inline) |
| Font | Google Fonts: Orbitron dan Rajdhani (dengan font cadangan) |
| Penerbitan | Dipublikasikan sebagai artifact (tautan claude.ai) |
| Tanpa penyimpanan | Tidak memakai localStorage/cookie. Status slide hanya di memori |
| Pewarnaan sesi | Variabel CSS `--a` diatur lewat `.slide:has(.t1/.t2/.t3)` |

### 9.1 Struktur Berkas

```
aes_presentasi.html
 |- <style>  tema, komponen, animasi
 |- <body>
 |   |- .bar        penghitung dan petunjuk pintasan
 |   |- .prog       progress bar
 |   |- section.slide x13  (isi + visual + aside.notes)
 |   |- .nav        tombol navigasi
 |- <script> show(), toggle catatan, layar penuh, keyboard
```

### 9.2 Perilaku JavaScript
- `show(n)`: mengaktifkan slide ke-n (dibatasi 0 hingga jumlah slide), memperbarui penghitung dan progress.
- Pintasan: `←` mundur, `→` atau `Spasi` maju, `N` catatan, `F` layar penuh.
- Mode layar penuh dibungkus penanganan error (tidak semua konteks mengizinkan).

## 10. Kriteria Penerimaan

| ID | Kriteria | Cara uji |
| --- | --- | --- |
| AC-01 | Sembilan poin muncul berurutan di slide 4 hingga 12 | Cek manual urutan slide |
| AC-02 | Jumlah slide 13 dan penghitung menampilkan "x / 13" | Buka halaman, navigasi hingga akhir |
| AC-03 | Setiap slide memiliki catatan pembicara | Cek seluruh slide |
| AC-04 | Tekan N menyembunyikan dan menampilkan semua catatan | Uji keyboard dan tombol |
| AC-05 | Tiga sesi dibedakan warna label dan aksen | Cek visual slide 3 hingga 12 |
| AC-06 | Teks poin tidak melebihi 3 hingga 4 baris pada layar laptop | Cek visual |
| AC-07 | Slide 8 menampilkan matriks 4x4 dan slide 9 menampilkan 4 tahap round | Cek visual |
| AC-08 | Tabel ukuran kunci menampilkan 128/192/256 bit dengan 10/12/14 round | Cek slide 10 |
| AC-09 | Halaman tetap terbaca bila Google Fonts gagal dimuat | Uji tanpa koneksi |
| AC-10 | Animasi glitch dan transisi dimatikan pada mode *reduced motion* | Aktifkan pengaturan OS |
| AC-11 | Durasi latihan penuh 15 hingga 16 menit | Latihan dengan stopwatch |

## 11. Akurasi Konten Teknis (Kunci Rujukan)

| Fakta | Nilai |
| --- | --- |
| Jenis AES | Cipher blok simetris, blok 128 bit |
| Asal algoritma | Rijndael (Joan Daemen dan Vincent Rijmen, Belgia) |
| Standardisasi | Dipilih NIST tahun 2000, dipublikasikan FIPS 197 tahun 2001 |
| Pendahulu | DES (kunci 56 bit) |
| Ukuran kunci dan round | 128 bit = 10 round, 192 bit = 12 round, 256 bit = 14 round |
| State | Matriks 4x4 byte (16 byte) |
| Empat operasi round | SubBytes, ShiftRows, MixColumns, AddRoundKey |
| Round terakhir | Tanpa MixColumns |
| Dekripsi | Operasi kebalikan dengan urutan round mundur |
| Jumlah kunci simetris untuk n pihak | n(n-1)/2 |
| Penerapan | Wi-Fi WPA2/WPA3, HTTPS/TLS, VPN (IPsec), BitLocker, aplikasi pesan |

## 12. Asumsi, Batasan, dan Risiko

| Jenis | Uraian | Mitigasi |
| --- | --- | --- |
| Asumsi | Audiens belum memahami kriptografi | Slide Kamus Mini dan kotak penjelas |
| Asumsi | Presentasi dilakukan dengan laptop dan proyektor | Layout 16:9 fluid |
| Batasan | Waktu 15 menit | Alokasi waktu per slide; bagian "Bahasa awamnya" dapat dilewati bila waktu mepet |
| Batasan | Hanya tema gelap | Disengaja, mengikuti konsep neon |
| Risiko | Efek visual berlebihan mengurangi keterbacaan | Panel gelap semi-opaque, kontras tinggi |
| Risiko | Font eksternal gagal dimuat | Font cadangan sistem |
| Risiko | Mode layar penuh diblokir pada beberapa konteks | Penanganan error; slide tetap bisa dipakai tanpa layar penuh |
| Risiko | Catatan panjang membuat durasi melebihi 15 menit | Latihan awal dan tanda bagian yang boleh dilewati |
| Risiko | Penjelasan sederhana kurang presisi | Ditinjau terhadap standar FIPS 197 |

## 13. Rencana Pengembangan Lanjutan (Roadmap)

| Fase | Fitur | Prioritas |
| --- | --- | --- |
| v1.1 | Swipe layar sentuh, tombol "Kembali ke awal" | P2 |
| v1.2 | Timer presentasi dan penanda sesi (peringatan waktu per sesi) | P2 |
| v1.3 | Gaya cetak/ekspor PDF untuk handout | P2 |
| v1.4 | Mode presenter (catatan terpisah dari layar proyektor) | P1 |
| v2.0 | Demo interaktif: animasi matriks 4x4 melewati 4 langkah round | P1 |
| v2.0 | Slide kuis singkat untuk mengecek pemahaman audiens | P2 |
| v2.1 | Slide bonus: perbandingan simetris vs asimetris, mode operasi (ECB/CBC/GCM) | P2 |

## 14. Riwayat Perubahan

| Versi | Perubahan |
| --- | --- |
| 0.1 | Deck 12 slide dengan tema terang standar, isi ringkas |
| 0.2 | Tema diubah ke synthwave/GTA 6 (latar, grid, scanline, glitch, panel neon) |
| 1.0 | Isi diperdalam untuk audiens awam: slide Kamus Mini (total 13 slide), kotak penjelas, penjelasan 4 operasi round, catatan pembicara diperluas |

## 15. Lampiran: Pintasan Keyboard

| Tombol | Fungsi |
| --- | --- |
| `→` atau `Spasi` | Slide berikutnya |
| `←` | Slide sebelumnya |
| `N` | Tampilkan/sembunyikan catatan pembicara |
| `F` | Mode layar penuh |
