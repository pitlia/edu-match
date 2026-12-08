# LAPORAN ANALISIS SISTEM DAN RENCANA PENGEMBANGAN APLIKASI
## EduMatch: Smart School Enrollment & Major Finder dengan Metode SMARTER Adaptif

---

| Parameter | Keterangan |
| :--- | :--- |
| **Topik** | Sistem Pendukung Keputusan (SPK) Penjurusan PPDB SMK Mobile |
| **Aplikasi** | EduMatch (*Smart School Enrollment & Major Finder*) |
| **Metode SPK** | SMARTER (*Simple Multi-Attribute Rating Technique Exploiting Ranks*) + ROC |
| **Target Jurusan** | RPL, Multimedia/DKV, Tata Busana, ATPH |
| **Status Dokumen** | Laporan Analisis Kebutuhan & Dokumen Rencana Kerja (Roadmap) |

---

## DAFTAR ISI
1. [BAB I: PENDAHULUAN](#bab-i-pendahuluan)
   - 1.1 Latar Belakang Masalah
   - 1.2 Rumusan Masalah
   - 1.3 Tujuan Pengembangan
   - 1.4 Batasan Sistem
2. [BAB II: LANDASAN TEORETIS & FORMULASI MATEMATIS SMARTER](#bab-ii-landasan-teoretis--formulasi-matematis-smarter)
   - 2.1 Konsep Multi-Criteria Decision Making (MCDM)
   - 2.2 Metode SMARTER & Pembobotan Rank Order Centroid (ROC)
   - 2.3 Pemetaan Fungsi Utilitas
   - 2.4 Agregasi Preferensi Linier
3. [BAB III: ANALISIS KOMPARATIF STUDI TERDAHULU & RESEARCH GAP](#bab-iii-analisis-komparatif-studi-terdahulu--research-gap)
   - 3.1 Evaluasi Literatur Penjurusan SMK
   - 3.2 Pemetaan 5 Research Gap Fundamental
   - 3.3 Pendekatan Solutif EduMatch
4. [BAB IV: PERANCANGAN ARSITEKTUR & ALGORITMA EDUMATCH](#bab-iv-perancangan-arsitektur--algoritma-edumatch)
   - 4.1 Desain Arsitektur Sistem Terdistribusi
   - 4.2 Alur Pengguna (User Flow)
   - 4.3 Struktur Navigasi Aplikasi Mobile
   - 4.4 Formulasi Vektor Bobot ROC Adaptif per Jurusan
   - 4.5 Mekanisme Penanganan Kuota Institusional
5. [BAB V: RENCANA KERJA PENGEMBANGAN (WORK BREAKDOWN STRUCTURE)](#bab-v-rencana-kerja-pengembangan-work-breakdown-structure)
   - 5.1 Pembagian Sprint (Roadmap 12 Minggu)
   - 5.2 Rincian Tugas Tiap Sprint
   - 5.3 Manajemen Risiko & Mitigasi
6. [BAB VI: PROTOKOL VALIDASI & PENGUJIAN SISTEM](#bab-vi-protokol-validasi--pengujian-sistem)
   - 6.1 Validasi Prediktif dengan Ground Truth (Confusion Matrix)
   - 6.2 Uji Sensitivitas Stabilitas Bobot (Spearman Rank Correlation)
   - 6.3 Pengujian Fungsional & Kelaikan Pengguna (SUS)
7. [BAB VII: KESIMPULAN & LANGKAH TINDAK LANJUT](#bab-vii-kesimpulan--langkah-tindak-lanjut)

---

## BAB I: PENDAHULUAN

### 1.1 Latar Belakang Masalah
Pendidikan Sekolah Menengah Kejuruan (SMK) berorientasi membekali lulusannya dengan keterampilan vokasional langsung pakai. Namun, fenomena *vocational mismatch* (salah jurusan) masih tinggi di kalangan siswa. Faktor pemicunya meliputi:
1. Pemilihan jurusan saat Penerimaan Peserta Didik Baru (PPDB) bersifat impulsif, sekadar mengikuti teman sebaya (*peer pressure*), atau paksaan orang tua.
2. Calon peserta didik minim pemahaman terhadap potensi kognitif, minat, dan bakat pribadinya.
3. Ketiadaan instrumen *screening* atau asesmen mandiri berbasis komputasi cerdas yang terintegrasi langsung pada proses pendaftaran online.

Aplikasi **EduMatch** dirancang untuk menutup celah tersebut dengan mengintegrasikan pendaftaran mobile digital dan Sistem Pendukung Keputusan (SPK) penjurusan berbasis metode **SMARTER** (*Simple Multi-Attribute Rating Technique Exploiting Ranks*).

### 1.2 Rumusan Masalah
1. Bagaimana merancang aplikasi PPDB mobile yang memadukan pendaftaran administrasi dengan asesmen bakat/kognitif terpadu?
2. Bagaimana memformulasikan metode SMARTER dengan pembobotan *Rank Order Centroid* (ROC) yang adaptif terhadap karakteristik unik tiap program keahlian SMK?
3. Bagaimana memitigasi kelemahan riset terdahulu terkait ketiadaan kontrol kuota kelas dan validasi prediktif riil (*ground truth*)?

### 1.3 Tujuan Pengembangan
* Menyediakan media pendaftaran PPDB berbasis mobile smartphone bagi calon siswa SMK.
* Mengembangkan algoritma penentu jurusan yang menghasilkan persentase kecocokan transparan ke dalam 4 jurusan:
  * **RPL** (Rekayasa Perangkat Lunak)
  * **Multimedia / DKV**
  * **Tata Busana (TB)**
  * **ATPH** (Agribisnis Tanaman Perkebunan & Hortikultura)
* Mengimplementasikan protokol pengujian empiris ganda: pengujian *Confusion Matrix* data riil dan *Sensitivity Analysis*.

### 1.4 Batasan Sistem
* Platform klien: Aplikasi Mobile Android.
* Platform peladen: RESTful API (backend terpisah).
* Alternatif keputusan: Terbatas pada 4 program keahlian SMK target.
* Data masukan: Nilai rapor SMP, kuesioner minat terstandar (RIASEC), dan tes penalaran kognitif.

---

## BAB II: LANDASAN TEORETIS & FORMULASI MATEMATIS SMARTER

### 2.1 Konsep Multi-Criteria Decision Making (MCDM)
MCDM adalah cabang riset operasi yang mengevaluasi sekumpulan alternatif keputusan berdasarkan sejumlah kriteria evaluasi yang kerap saling bertolak belakang (*conflicting criteria*).

### 2.2 Metode SMARTER & Pembobotan Rank Order Centroid (ROC)
Metode SMARTER menyempurnakan kelemahan SMART klasik (yang menggunakan *direct rating* subjektif) dengan menggantinya menjadi pemeringkatan ordinal prioritas kriteria:
$$C_1 \succ C_2 \succ C_3 \succ \dots \succ C_K$$

Nilai bobot kuantitatif eksak dihitung melalui titik pusat massa (*centroid*) dari ruang simplex bobot menggunakan rumus **Rank Order Centroid (ROC)**:

$$w_k = \frac{1}{K} \sum_{i=k}^{K} \frac{1}{i}$$

*Keterangan:*
* $K$ = Jumlah total kriteria penilaian.
* $k$ = Urutan peringkat prioritas kriteria tertentu ($k = 1, 2, \dots, K$).
* $\sum_{k=1}^K w_k = 1$ secara otomatis tanpa perlu tahapan normalisasi sekunder.

Tabel distribusi bobot ROC untuk $K=5$:
| Peringkat ($k$) | Formula Perhitungan | Bobot ($w_k$) | Persentase |
| :---: | :--- | :---: | :---: |
| $C_1$ | $\frac{1}{5} (1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5})$ | $0.4567$ | $45.67\%$ |
| $C_2$ | $\frac{1}{5} (\frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5})$ | $0.2567$ | $25.67\%$ |
| $C_3$ | $\frac{1}{5} (\frac{1}{3} + \frac{1}{4} + \frac{1}{5})$ | $0.1567$ | $15.67\%$ |
| $C_4$ | $\frac{1}{5} (\frac{1}{4} + \frac{1}{5})$ | $0.0900$ | $9.00\%$ |
| $C_5$ | $\frac{1}{5} (\frac{1}{5})$ | $0.0400$ | $4.00\%$ |

### 2.3 Pemetaan Fungsi Utilitas
Nilai mentah calon siswa pada tiap atribut dinormalisasi ke interval $[0, 1]$:
* **Kriteria Benefit (Keuntungan):**
  $$u_j(a_i) = \frac{C_{\text{out}, ij} - C_{\min, j}}{C_{\max, j} - C_{\min, j}}$$
* **Kriteria Cost (Biaya):**
  $$u_j(a_i) = \frac{C_{\max, j} - C_{\text{out}, ij}}{C_{\max, j} - C_{\min, j}}$$

### 2.4 Agregasi Preferensi Linier
Skor utilitas total siswa untuk jurusan $A_j$:
$$U(A_j) = \sum_{k=1}^K w_k \cdot u_k(a_i)$$
Skor dikonversi menjadi persentase kesesuaian:
$$\text{Kesesuaian}(\%) = U(A_j) \times 100\%$$

---

## BAB III: ANALISIS KOMPARATIF STUDI TERDAHULU & RESEARCH GAP

### 3.1 Evaluasi Literatur Penjurusan SMK
Berdasarkan tinjauan karya ilmiah:
1. **Utami & Santi (2026):** Memakai SMART konvensional bobot langsung (30%, 25%, 25%, 20%). Rentan bias subjektif pakar, validasi sebatas *black-box*.
2. **Kati & Desyani (2025):** Menggunakan SMART pada form web Laravel. Bobot bersifat statis global dan evaluasi terbatas pada sampel tunggal.
3. **Criska, Arifianto, & Zakiyyah (2025):** Mengombinasikan ROC-SAW. Membuktikan stabilitas ROC memitigasi inkonsistensi bobot, namun di luar domain penjurusan vokasi.
4. **Elizabeth & Tinaliah (2022):** SMARTER murni dengan ROC. Memvalidasi objektivitas bobot, namun mengabaikan faktor kuota kelas.
5. **Aina, Sriani, & Siahaan (2026):** Fuzzy Tahani. Melakukan uji empiris dengan *Confusion Matrix* pada 188 siswa riil dan SUS, menunjukkan pentingnya tolok ukur *ground truth*.

### 3.2 Pemetaan 5 Research Gap Fundamental
1. **Falasi Verifikasi vs Validasi:** Riset SMART sebelumnya hanya membuktikan rumus kode sesuai rumus manual di Excel (verifikasi fungsional), bukan membuktikan kecocokan prediksi di masa depan (validasi empiris).
2. **Homogenitas Bobot Kriteria:** Satu set bobot dipakai seragam untuk semua jurusan. Ini cacat logika vokasi; kriteria penentu programmer (RPL) berbeda total dengan penentu perancang busana (Tata Busana).
3. **Ketiadaan Pembatas Kuota (*Capacity Constraints*):** Sistem sebelumnya hanya melakukan *individual ranking*. Jika 80% pendaftar lolos ke jurusan terfavorit, sistem tidak memiliki mekanisme penyeimbang kuota.
4. **Sensitivitas Kurva ROC yang Curam:** Kriteria peringkat pertama menyerap $\sim 45.7\%$ bobot total, berpotensi memicu *rank reversal*. Perlu adanya uji sensitivitas korelasi peringkat Spearman.
5. **Kuesioner Naif/Non-Standar:** Kuesioner minat bakat tidak mengacu pada kerangka psikometri baku seperti RIASEC (Holland Code).

### 3.3 Pendekatan Solutif EduMatch
EduMatch menyelesaikan 5 celah di atas dengan:
* Membangun **Vektor Bobot ROC Adaptif** per program studi kejuruan.
* Mengadopsi instrumen kuesioner berbasis **RIASEC**.
* Menyediakan fitur peringatan kuota (*Capacity-Constrained Reallocation*).
* Menyertakan modul pengujian *Ground Truth* (Confusion Matrix) dan *Sensitivity Analysis* pada luaran riset.

---

## BAB IV: PERANCANGAN ARSITEKTUR & ALGORITMA EDUMATCH

### 4.1 Desain Arsitektur Sistem Terdistribusi
Sistem dibangun dengan arsitektur terpisah (*decoupled architecture*):
* **Mobile Client (EduMatch App):** Frontend mobile berbasis Flutter / React Native untuk calon siswa.
* **Backend API Gateway:** RESTful API (Laravel / FastAPI) menangani otentikasi JWT, validasi dokumen, dan penyimpanan data.
* **SPK Computational Engine:** Modul internal backend yang mengeksekusi normalisasi fungsi utilitas, kalkulasi ROC multi-vektor, dan kalkulasi persentase kecocokan.
* **Relational Database:** PostgreSQL / MySQL untuk persistensi akun pendaftar, nilai akademik, jawaban tes, status kuota, dan dokumen berkas.

### 4.2 Alur Pengguna (User Flow)
```
[Calon Siswa] 
     │
     ├─► 1. Registrasi & Login (Email / No. HP)
     │
     ├─► 2. Dashboard Pendaftaran (Lihat Alur & Status)
     │
     ├─► 3. Asesmen Penjurusan (Kognitif & Kepribadian Likert 1-5)
     │         │
     │         ▼
     │    [SPK SMARTER Engine] ──► Hitung Vektor ROC Tiap Jurusan
     │         │
     ├─► 4. Layar Hasil Rekomendasi (Contoh: RPL 92%, MM 75%, TB 40%, ATPH 30%)
     │
     ├─► 5. Konfirmasi Pemilihan Jurusan & Cek Ketersediaan Kuota
     │
     ├─► 6. Pengisian Formulir Biodata & Unggah Berkas (KK, Ijazah, Foto)
     │
     └─► 7. Cetak Bukti Pendaftaran Digital (PDF / QR Code)
```

### 4.3 Struktur Navigasi Aplikasi Mobile
Aplikasi mengadopsi navigasi bawah (*Bottom Navigation Bar*) 4 menu:
1. **Home (Dashboard):**
   * Sambutan pendaftar & nomor pendaftaran.
   * *Stepper component* status alur PPDB (Tahap 1: Tes -> Tahap 2: Jurusan -> Tahap 3: Berkas -> Tahap 4: Verifikasi).
   * Kartu pengumuman jadwal penting sekolah.
2. **Tes Penjurusan:**
   * Halaman instruksi asesmen.
   * Form tes dinamis dengan pilihan skala Likert (Sangat Tidak Setuju s.d. Sangat Setuju).
   * *Progress bar* pengerjaan soal & tombol navigasi soal.
3. **Katalog Jurusan:**
   * Kartu jurusan (RPL, MM, TB, ATPH).
   * Halaman detail: deskripsi kompetensi, foto laboratorium/bengkel, peluang karir, dan kuota tersisa.
4. **Profil & Berkas:**
   * Informasi akun dan edit biodata diri.
   * Antarmuka unggah berkas (kartu keluarga, ijazah SMP/SKL, pasfoto resmi) dengan pratinjau dokumen.

### 4.4 Formulasi Vektor Bobot ROC Adaptif per Jurusan
Setiap jurusan memiliki urutan kriteria yang berbeda disesuaikan dengan kebutuhan kompetensi:

| Kriteria | RPL | Multimedia (DKV) | Tata Busana | ATPH |
| :--- | :---: | :---: | :---: | :---: |
| **$C_1$: Logika & Matematika** | Peringkat 1 ($w=0.457$) | Peringkat 3 ($w=0.157$) | Peringkat 5 ($w=0.040$) | Peringkat 4 ($w=0.090$) |
| **$C_2$: Kreativitas & Estetika (Artistic)** | Peringkat 4 ($w=0.090$) | Peringkat 1 ($w=0.457$) | Peringkat 1 ($w=0.457$) | Peringkat 5 ($w=0.040$) |
| **$C_3$: Ketelitian & Keterampilan Tangan**| Peringkat 3 ($w=0.157$) | Peringkat 4 ($w=0.090$) | Peringkat 2 ($w=0.257$) | Peringkat 2 ($w=0.257$) |
| **$C_4$: Biologi & Sains Alam (Realistic)** | Peringkat 5 ($w=0.040$) | Peringkat 5 ($w=0.040$) | Peringkat 4 ($w=0.090$) | Peringkat 1 ($w=0.457$) |
| **$C_5$: Nilai Rapor SMP (Akademik Umum)** | Peringkat 2 ($w=0.257$) | Peringkat 2 ($w=0.257$) | Peringkat 3 ($w=0.157$) | Peringkat 3 ($w=0.157$) |

Dengan pendekatan ini, skor preferensi masing-masing jurusan merefleksikan kecocokan kompetensi siswa secara adil dan terarah.

### 4.5 Mekanisme Penanganan Kuota Institusional
1. Setiap jurusan memiliki kapasitas maksimum ($Quota_{\max, j}$).
2. Jika rekomendasi peringkat 1 siswa sudah mencapai kapasitas penuh:
   * Sistem memunculkan status: *"Kuota Kelas Pilihan Utama Telah Terpenuhi"*.
   * Sistem secara otomatis mengaktifkan opsi rekomendasi peringkat 2 tertinggi sebagai alternatif prioritas dengan konfirmasi calon siswa.

---

## BAB V: RENCANA KERJA PENGEMBANGAN (WORK BREAKDOWN STRUCTURE)

### 5.1 Pembagian Sprint (Roadmap 12 Minggu)
Pengembangan dibagi menjadi 6 Sprint berdurasi masing-masing 2 minggu.

```
M-01  M-02  M-03  M-04  M-05  M-06  M-07  M-08  M-09  M-10  M-11  M-12
[ Sprint 1 ]
            [ Sprint 2 ]
                        [ Sprint 3 ]
                                    [ Sprint 4 ]
                                                [ Sprint 5 ]
                                                            [ Sprint 6 ]
```

### 5.2 Rincian Tugas Tiap Sprint

#### Sprint 1 (Minggu 1 - 2): Riset Kriteria, Kurasi Instrumen & Setup Basis Data
* **Aktivitas:**
  * Konsolidasi dengan guru BK dan ketua program keahlian SMK untuk finalisasi bobot ROC per jurusan.
  * Penyusunan bank soal tes minat/bakat (adopsi model RIASEC) dan kognitif (25-30 butir pertanyaan).
  * Pengumpulan data historis siswa terdahulu (100+ sampel) sebagai bahan pengujian *ground truth*.
  * Perancangan skema relasional basis data (PostgreSQL/MySQL).
* **Deliverable:** Dokumen spesifikasi kriteria & bobot ROC (`kriteria_roc.xlsx`), skema ERD basis data.

#### Sprint 2 (Minggu 3 - 4): Backend REST API & Engine Perhitungan SMARTER
* **Aktivitas:**
  * Setup kerangka kerja backend (FastAPI / Laravel).
  * Pembuatan modul Autentikasi (JWT) dan manajemen peran (*User, Verifikator, Admin*).
  * Pembuatan service komputasi SMARTER (fungsi utilitas benefit/cost, perhitungan ROC adaptif 4 jurusan).
  * Pembuatan unit test logika perhitungan SPK untuk memastikan presisi komputasi $100\%$.
* **Deliverable:** REST API terdeploy di server pengujian lokal, dokumentasi Swagger API.

#### Sprint 3 (Minggu 5 - 7): Pengembangan Antarmuka Klien Mobile (EduMatch App)
* **Aktivitas:**
  * Inisialisasi proyek mobile (Flutter / React Native).
  * Pembuatan komponen tema desain modern (*design tokens, typography, custom buttons*).
  * Implementasi Layar Auth (Register, Login, Lupa Password).
  * Implementasi Tab 1: Dashboard Home (*stepper progress* status pendaftaran).
  * Implementasi Tab 2: Modul Tes Penjurusan (kuis dinamis, pilihan jawaban radio Likert, indikator progres).
  * Implementasi Layar Hasil Rekomendasi (grafik persentase kecocokan 4 jurusan & rincian profil potensi).
  * Implementasi Tab 3: Katalog Jurusan (daftar profil, fasilitas, prospek karir).
  * Implementasi Tab 4: Profil Akun & Unggah Dokumen (KK, Ijazah, Foto) dengan *image picker & compressor*.
* **Deliverable:** Kode sumber mobile app dan demonstrasi fungsional antarmuka.

#### Sprint 4 (Minggu 8 - 9): Integrasi End-to-End & Kontrol Kuota
* **Aktivitas:**
  * Integrasi *state management* mobile dengan endpoint REST API backend.
  * Implementasi mekanisme *capacity-constrained warning* saat kuota jurusan telah habis.
  * Implementasi fitur ekspor/cetak bukti pendaftaran digital.
  * Pengujian alur registrasi dari pendaftaran akun hingga unggah berkas lengkap.
* **Deliverable:** Aplikasi mobile terintegrasi penuh (*End-to-End Functional App*).

#### Sprint 5 (Minggu 10 - 11): Validasi Empiris, Analisis Sensitivitas & Uji Pengguna
* **Aktivitas:**
  * Validasi komputasi rekomendasi menggunakan dataset *ground truth* (100+ data siswa).
  * Perhitungan metrik evaluasi: *Accuracy, Precision, Recall,* dan *F1-Score*.
  * Pelaksanaan *Sensitivity Analysis* (simulasi perubahan ranking bobot terhadap stabilitas peringkat).
  * Pengujian kegunaan antarmuka menggunakan kuesioner *System Usability Scale* (SUS) kepada responden calon siswa.
* **Deliverable:** Laporan pengujian empiris algoritma dan hasil skor SUS.

#### Sprint 6 (Minggu 12): Deployment, Build Rilis & Finalisasi Laporan
* **Aktivitas:**
  * Perbaikan *bug* sisa hasil pengujian (*polishing & optimization*).
  * *Build* aplikasi mobile ke dalam berkas APK rilis siap instal.
  * *Deployment* server backend ke hosting / VPS publik.
  * Finalisasi draf laporan Tugas Akhir bab 4, 5, dan lampiran pengujian.
* **Deliverable:** Berkas APK EduMatch rilis, server aktif, naskah laporan final.

### 5.3 Manajemen Risiko & Mitigasi
| Risiko Potensial | Dampak | Strategi Mitigasi |
| :--- | :---: | :--- |
| **Keterbatasan Data Ground Truth Historis** | Tinggi | Bekerja sama awal dengan pihak kurikulum sekolah untuk mengambil arsip rapor dan peminatan siswa kelas X-XI tahun ajaran sebelumnya. |
| **Ukuran Upload Berkas Membebani Server** | Sedang | Terapkan kompresi gambar otomatis di sisi klien mobile sebelum berkas diunggah. |
| **Bias Kuesioner Minat Siswa** | Sedang | Buat redaksi pertanyaan yang konkret dan mudah dipahami anak usia SMP/MTs, hindari istilah teknis yang ambigu. |
| **Rank Reversal Akibat Bobot ROC Curam** | Rendah | Tetapkan ambang batas deviasi minimal antar-peringkat dan lakukan uji sensitivitas korelasi Spearman. |

---

## BAB VI: PROTOKOL VALIDASI & PENGUJIAN SISTEM

### 6.1 Validasi Prediktif dengan Ground Truth (Confusion Matrix)
Mengukur ketepatan rekomendasi algoritma SMARTER terhadap jurusan faktual yang diambil oleh siswa berprestasi pada data historis:

$$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}$$
$$\text{Precision} = \frac{TP}{TP + FP}, \quad \text{Recall} = \frac{TP}{TP + FN}$$
$$\text{F1-Score} = 2 \times \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}$$

*Target Kinerja:* Akurasi klasifikasi sistem $\ge 80\%$.

### 6.2 Uji Sensitivitas Stabilitas Bobot (Spearman Rank Correlation)
Menguji stabilitas urutan rekomendasi saat bobot kriteria diubah secara acak sebesar $\pm 5\%$ hingga $\pm 15\%$:

$$r_s = 1 - \frac{6 \sum d_i^2}{n(n^2 - 1)}$$

*Target Kinerja:* Nilai $r_s \ge 0.85$, membuktikan pemeringkatan stabil terhadap fluktuasi minor pada bobot input.

### 6.3 Pengujian Fungsional & Kelaikan Pengguna (SUS)
* **Black-Box Testing:** Menguji seluruh skenario fungsional tombol, alur pendaftaran, upload berkas, dan validasi form pendaftaran (Target: $100\%$ skenario lolos).
* **System Usability Scale (SUS):** Evaluasi 10 pernyataan standar kepada 20-30 calon pengguna (Target skor rata-rata $\ge 70$, kategori *Good / Acceptable*).

---

## BAB VII: KESIMPULAN & LANGKAH TINDAK LANJUT

### 7.1 Kesimpulan
Pengembangan aplikasi **EduMatch** menyatukan aspek praktis kemudahan pendaftaran PPDB mobile dan aspek ilmiah penyelesaian *vocational mismatch*. Dengan mengatasi 5 celah mendasar dari riset SMARTER sebelumnya—terutama penerapan bobot ROC adaptif per jurusan dan validasi *ground truth*—EduMatch siap menjadi solusi terdepan yang teruji secara komputasional dan aplikatif di institusi pendidikan vokasi.

### 7.2 Langkah Tindak Lanjut
1. Pemilihan tech-stack resmi untuk klien mobile: **Flutter** (disarankan untuk performa kompilasi native) atau **React Native**.
2. Pengambilan data arsip PPDB dan wawancara kriteria dengan pihak sekolah mitra.
3. Pembuatan purwarupa UI/UX interaktif di Figma sebelum masuk ke *Sprint 3*.
