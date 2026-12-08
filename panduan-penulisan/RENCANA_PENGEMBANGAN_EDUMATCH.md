# Dokumen Analisis & Rencana Kerja Pengembangan Aplikasi EduMatch
**Sub-judul:** Integrasi PPDB Mobile dengan SPK SMARTER (SMART-ROC) Berbasis Multi-Profil Kejuruan

---

## 1. Eksekutif Ringkasan & Hasil Analisis Dokumen

### 1.1. Sintesis Blueprint EduMatch
* **Domain:** Aplikasi *Mobile* Penerimaan Peserta Didik Baru (PPDB) SMK.
* **Target Jurusan (4 Alternatif):**
  1. Rekayasa Perangkat Lunak (RPL)
  2. Multimedia / Desain Komunikasi Visual (DKV)
  3. Tata Busana (TB)
  4. Agribisnis Tanaman Perkebunan & Hortikultura (ATPH)
* **Kebutuhan Fungsional Pokok:**
  * Autentikasi pendaftar (Email / No. HP).
  * Dasbor status pendaftaran (*stepper* alur registrasi).
  * Modul Tes Penjurusan interaktif (kognitif & kepribadian 5-skala Likert).
  * Mesin kalkulasi rekomendasi berbasis persentase kecocokan.
  * Katalog informasi jurusan (fasilitas, profil, prospek karir).
  * Manajemen berkas dan formulir identitas siswa (KK, Ijazah, Pasfoto).

### 1.2. Sintesis Dokumen Analisis Metodologis SMARTER
* **Metode:** Kombinasi *Simple Multi-Attribute Rating Technique* (SMART) dan *Rank Order Centroid* (ROC).
* **Temuan Kritis & *Research Gap* yang Harus Diakomodasi:**
  1. **Bobot Non-Homogen:** Bobot kriteria tidak boleh diseragamkan untuk semua jurusan. RPL membutuhkan dominasi logika/matematika, Tata Busana estetika/kreativitas, ATPH sains terapan/daya tahan lapangan.
  2. **Model Penilaian Psikometrik Terstandar:** Kuesioner wajib mengacu pada kerangka valid (misal model RIASEC / Holland Code dan tes kemampuan kognitif diferensial).
  3. **Penanganan Batas Kuota (*Capacity Constraint*):** Sistem pemeringkatan murni rentan *over-capacity* pada jurusan favorit. Diperlukan modul penyeimbang kuota (*constrained allocation*).
  4. **Uji Stabilitas & Sensitivitas:** Formula ROC memiliki kurva bobot yang curam ($w_1 = 45.67\%$ pada 5 kriteria); sistem wajib menguji resistansi terhadap *rank reversal* melalui koefisien Spearman ($r_s$).
  5. **Validasi Prediktif vs Verifikasi Fungsional:** Validasi akurasi sistem wajib diuji menggunakan data riil historis (*ground truth*) dengan metrik *Confusion Matrix* (Akurasi, Presisi, *Recall*, *F1-Score*), bukan sekadar uji kesesuaian rumus Excel (*black-box*).

---

## 2. Matriks Penyelarasan (Blueprint vs Analisis Riset)

| Aspek | Blueprint EduMatch | Masukan Analisis SMARTER | Implementasi Solutif EduMatch |
| :--- | :--- | :--- | :--- |
| **Input Data Siswa** | Kuesioner kognitif & kepribadian (Likert 1-5). | Riwayat akademik rapor + instrumen RIASEC terstandar. | Form nilai rapor (akademik) + 20-30 butir instrumen minat/bakat & gaya belajar. |
| **Struktur Bobot** | Algoritma persentase kecocokan. | Vektor ROC adaptif spesifik jurusan. | Vektor bobot ROC dihitung per jurusan ($W_{\text{RPL}}, W_{\text{MM}}, W_{\text{TB}}, W_{\text{ATPH}}$). |
| **Output Rekomendasi** | Peringkat persentase (misal: RPL 92%, MM 75%). | Skor utilitas teragregasi $U(A_i) \in [0, 1]$. | Normalisasi skor ke skala $0-100\%$, dilengkapi indikator jurusan primer dan alternatif cadangan. |
| **Kapasitas Siswa** | Alur pendaftaran bebas. | Resiko penumpukan pendaftar di satu jurusan. | Sistem peringatan kuota (*Capacity Warning*) saat pagu kelas terpenuhi. |
| **Validasi Sistem** | Belum didefinisikan. | Evaluasi *Confusion Matrix* & *Sensitivity Analysis*. | Modul evaluasi komparasi data riil 100+ siswa angkatan sebelumnya. |

---

## 3. Spesifikasi Arsitektur Sistem & Algoritma

### 3.1. Formulasi Matematis SMARTER Adaptif
1. **Pembobotan Kriteria Per Jurusan (ROC):**
   $$w_{k, j} = \frac{1}{K} \sum_{i=k}^{K} \frac{1}{i}$$
   *(Setiap jurusan $j$ memiliki urutan prioritas $C_1 \succ C_2 \succ \dots \succ C_K$ yang independen).*

2. **Normalisasi Fungsi Utilitas:**
   * Kriteria *Benefit* (Nilai Rapor, Skor Tes Minat/Kognitif):
     $$u_{k}(x) = \frac{x - C_{\min, k}}{C_{\max, k} - C_{\min, k}}$$
   * Kriteria *Cost* (Jarak tempuh rumah ke sekolah, jika dihitung):
     $$u_{k}(x) = \frac{C_{\max, k} - x}{C_{\max, k} - C_{\min, k}}$$

3. **Agregasi Nilai Preferensi per Jurusan:**
   $$V_j(Siswa) = \sum_{k=1}^K w_{k, j} \cdot u_k(x) \times 100\%$$

### 3.2. Arsitektur Komponen
* **Klien (Mobile):** Flutter / React Native (UI Responsif, State Management, Offline Storage untuk kuesioner sementara).
* **Backend API & SPK Engine:** REST API (FastAPI / Laravel) untuk eksekusi komputasi SMARTER, manajemen berkas, dan auth.
* **Database:** PostgreSQL / MySQL (Relasional: Data Siswa, Berkas, Master Jurusan, Bobot ROC, Riwayat Hasil Asesmen).
* **File Storage:** Local secure storage / Object storage untuk ijazah, KK, dan pasfoto.

---

## 4. Rencana Kerja Pengembangan Aplikasi (Work Breakdown Structure)

Rencana kerja dirancang dalam **6 Siklus/Sprint** (Estimasi durasi total: 12-14 Minggu).

```
[Minggu 1-2] Fondasi & Matriks Kriteria
      ↓
[Minggu 3-4] Backend API & Engine SMARTER
      ↓
[Minggu 5-7] Mobile App Development (EduMatch)
      ↓
[Minggu 8-9] Integrasi & Fitur Kuota / Berkas
      ↓
[Minggu 10-11] Validasi Empiris & Pengujian (Ground Truth)
      ↓
[Minggu 12+] Finalisasi, UAT, & Dokumentasi TA
```

### Rincian Rencana Tiap Tahapan:

#### Tahap 1: Analisis Kriteria, Kurasi Instrumen, & Bobot ROC (Minggu 1 - 2)
* Wawancara tim kurikulum/BK SMK untuk menentukan prioritas kriteria 4 jurusan.
* Perumusan instrumen asesmen kognitif & kepribadian (adaptasi model Holland RIASEC).
* Perhitungan matematis vektor bobot ROC per jurusan ($W_{\text{RPL}}, W_{\text{MM}}, W_{\text{TB}}, W_{\text{ATPH}}$).
* Pengumpulan data historis pendaftar/siswa angkatan terdahulu sebagai dataset *ground truth*.

#### Tahap 2: Pengembangan Backend API & Algoritma Engine (Minggu 3 - 4)
* Perancangan skema basis data (*Entity Relationship Diagram*).
* Pembuatan endpoint Autentikasi (JWT) & CRUD Pendaftaran.
* Implementasi Service SPK SMARTER:
  * Modul konversi jawaban kuesioner ke skala numerik.
  * Modul normalisasi nilai utilitas.
  * Modul kalkulasi ROC per jurusan.
  * Modul kalkulasi *Spearman Rank Correlation* untuk analisis stabilitas.
* Pembuatan unit test logika perhitungan SPK.

#### Tahap 3: Pengembangan Frontend Mobile EduMatch (Minggu 5 - 7)
* Implementasi UI/UX sesuai Blueprint & Stitch Google:
  * **Halaman Auth:** Register/Login via No. HP & Email.
  * **Tab 1 - Dashboard:** Status verifikasi, *stepper* alur PPDB, info sekolah.
  * **Tab 2 - Tes Penjurusan:** *Stepper quiz* interaktif 5 skala Likert, timer, progress bar.
  * **Halaman Hasil Tes:** Grafik bar/radar persentase kecocokan 4 jurusan & deskripsi potensi diri.
  * **Tab 3 - Katalog Jurusan:** Detail 4 program keahlian, sarana prasarana, prospek kerja.
  * **Tab 4 - Profil & Unggah Berkas:** Upload KK, Ijazah, foto (kompresi gambar di sisi klien).

#### Tahap 4: Integrasi Sistem & Penanganan Kuota (Minggu 8 - 9)
* Integrasi komunikasi data Mobile Klien dengan Backend REST API.
* Implementasi logika kuota pagu jurusan (*Capacity Constraint Checker*).
* Penanganan kondisi khusus: Jika rekomendasi jurusan 1 penuh, sistem menyarankan jurusan rekomendasi ke-2 secara otomatis.
* Pengujian integrasi (*end-to-end flow* pendaftaran hingga status cetak bukti pendaftaran).

#### Tahap 5: Pengujian Empiris & Validasi Model (Minggu 10 - 11)
* **Validasi Algoritma:**
  * Pengujian akurasi prediksi SMARTER menggunakan dataset *ground truth* (100+ sampel siswa).
  * Pembuatan matriks performa: *Accuracy, Precision, Recall, F1-Score*.
  * Uji sensitivitas variasi bobot ROC untuk mengevaluasi *rank reversal*.
* **Pengujian Fungsional & Kinerja:**
  * *Black-Box Testing* seluruh alur form pendaftaran.
  * Evaluasi kegunaan sistem dengan calon siswa menggunakan *System Usability Scale* (SUS).

#### Tahap 6: Finalisasi, Deployment, & Penyusunan Laporan TA (Minggu 12 - 14)
* *Bug fixing* & optimasi performa *load* aplikasi mobile.
* *Deployment* backend server & pembuatan build APK release.
* Penyusunan laporan Tugas Akhir bab 4 (Implementasi & Pengujian) dan bab 5 (Kesimpulan & Saran).

---

## 5. Metrik Keberhasilan Proyek

1. **Keandalan Algoritma:**
   * Konsistensi perhitungan manual vs engine sistem: $100\%$.
   * Akurasi klasifikasi terhadap data *ground truth*: Target $\ge 80\%$.
   * Koefisien korelasi peringkat Spearman ($r_s$): $\ge 0.85$ (tingkat stabilitas tinggi).
2. **Kualitas Perangkat Lunak:**
   * Kelayakan fungsi pendaftaran & unggah berkas: Bebas eror fatal (*zero blocker defect*).
   * Nilai kepuasan antarmuka (SUS): Target skor $\ge 70$ (Kategori *Good/Acceptable*).

---

## 6. Daftar Deliverables Dokumen & Kode

1. Dokumen Matriks Kriteria & Bobot ROC per Jurusan (`kriteria_roc.xlsx` / `.pdf`).
2. Source Code Backend API & SMARTER Engine (beserta dokumentasi Swagger API).
3. Source Code Aplikasi Mobile EduMatch (Flutter/React Native) + File APK siap uji.
4. Laporan Hasil Validasi Empiris (*Ground Truth Confusion Matrix* & *Sensitivity Report*).
5. Buku Laporan Tugas Akhir / Proyek Pengembangan.
