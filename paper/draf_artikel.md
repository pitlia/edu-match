# Evaluasi Kesiapan Web Rekomendasi Jurusan Sekolah Kejuruan Lintas Perangkat

## Abstrak
Calon peserta didik Sekolah Menengah Kejuruan (SMK) kerap mengalami salah jurusan karena pemilihan kompetensi keahlian lebih banyak dipengaruhi faktor eksternal dibandingkan pemetaan objektif antara capaian akademik dan minat vokasional. Penelitian terdahulu mengenai sistem pendukung keputusan umumnya hanya memvalidasi rumus pemeringkatan matematis secara terpisah, tanpa menguji arsitektur aplikasi web terintegrasi maupun mengevaluasi kesiapan performa antarmuka lintas perangkat sebelum diterapkan secara langsung di sekolah. Penelitian ini bertujuan merancang dan mengevaluasi kesiapan teknis **EduMatch**, sebuah purwarupa aplikasi web penerimaan peserta didik baru dan rekomendasi penjurusan SMK berbasis metode *Simple Multi-Attribute Rating Technique Exploiting Ranks* (SMARTER) dengan pembobotan *Rank Order Centroid* (ROC) serta instrumen minat *Realistic, Investigative, Artistic, Social, Enterprising, and Conventional* (RIASEC). Purwarupa dibangun menggunakan arsitektur Laravel dan React untuk memetakan profil siswa ke empat program keahlian, yakni Rekayasa Perangkat Lunak (RPL), Desain Komunikasi Visual (DKV), Tata Busana (TB), dan Agribisnis Tanaman Perkebunan dan Hortikultura (ATPH), kemudian diaudit menggunakan Google Lighthouse v13.5.0 pada empat halaman utama dalam mode Desktop dan Mobile (*Slow 4G*). Hasil pengujian mencatat skor sempurna 100 pada aspek *Accessibility* dan *Best Practices*, skor 91 pada *Search Engine Optimization* (SEO), serta nilai *Cumulative Layout Shift* sebesar 0 di seluruh halaman. Skor *Performance* mencapai rata-rata 76,0 pada Desktop (*Largest Contentful Paint* 2,1–2,4 detik; *Total Blocking Time* 10–40 ms) dan 58,75 pada Mobile (*Largest Contentful Paint* 4,3–5,0 detik; *Total Blocking Time* 380–670 ms). Temuan ini membuktikan bahwa purwarupa telah layak untuk validasi metode dan aksesibilitas antarmuka, sekaligus memberikan rekomendasi optimasi bundel JavaScript sisi klien serta adopsi teknologi *Progressive Web App* sebelum implementasi langsung pada sistem penerimaan siswa sekolah.

**Kata kunci:** EduMatch; Google Lighthouse; Penjurusan SMK; RIASEC; SMARTER-ROC

---

## 1. Pendahuluan
Pemilihan program keahlian pada jenjang Sekolah Menengah Kejuruan (SMK) memegang peranan krusial dalam membentuk kesiapan kompetensi teknis dan daya saing kerja lulusan. Namun, pada tahap Penerimaan Peserta Didik Baru (PPDB), calon peserta didik sering kali menentukan jurusan berdasarkan saran orang tua, pengaruh teman sebaya, atau minimnya pemahaman terhadap profil program keahlian tanpa pemetaan objektif atas potensi akademik dan minat vokasionalnya (Utami & Santi, 2026). Ketidaksesuaian penjurusan tersebut berisiko menurunkan motivasi belajar, menghambat penguasaan keterampilan praktik kejuruan, serta berdampak pada rendahnya capaian akademik selama masa studi (Pramitha & Fitriani, 2025).

Penerapan Sistem Pendukung Keputusan (SPK) menawarkan pendekatan kuantitatif yang terukur untuk memetakan kriteria calon siswa ke bidang keahlian yang sesuai (Sembiring, 2021; Utami & Santi, 2026). Metode *Simple Additive Weighting* (SAW) dan *Simple Multi-Attribute Rating Technique* (SMART) banyak diterapkan dalam seleksi akademik karena kesederhanaan komputasinya (Aziz et al., 2023; Sembiring, 2021). Meskipun demikian, pembobotan langsung pada metode SMART konvensional cenderung bersifat subjektif sehingga rentan menimbulkan bias antarpenilai (Edwards & Barron, 1994). Pengembangan metode menjadi *SMART Exploiting Ranks* (SMARTER) dengan formulasi pembobotan *Rank Order Centroid* (ROC) mengatasi keterbatasan tersebut dengan mengonversi urutan prioritas kriteria menjadi bobot matematis yang konsisten dan proporsional (Criska et al., 2025; Muhaimin et al., 2024; Putri et al., 2024; Tanjung et al., 2025). Selain capaian nilai rapor, integrasi model minat karir Holland (RIASEC) memberikan dimensi psikometri yang diperlukan untuk menangkap preferensi kepribadian dan lingkungan kerja calon siswa secara lebih menyeluruh (Pramitha & Fitriani, 2025; Ulandari et al., 2026).

Meskipun berbagai studi telah membahas pemodelan SPK maupun tes minat secara terpisah, masih terdapat kesenjangan penelitian yang jelas dalam literatur terdahulu. Mayoritas penelitian sebelumnya hanya berfokus pada validasi perhitungan matematis rumus SPK di atas kertas atau menguji alur fungsional dasar, tanpa mengkaji arsitektur aplikasi web PPDB yang terintegrasi maupun mengevaluasi kesiapan performa antarmukanya pada perangkat *desktop* dan *mobile* sebelum diterapkan di sekolah (Cahyono et al., 2026; Fadhil et al., 2026). Padahal, calon siswa umumnya mengakses portal pendaftaran melalui ponsel pintar dengan kondisi jaringan yang beragam, di mana arsitektur *Client-Side Rendering* (CSR) yang tidak teroptimasi dapat menurunkan responsivitas antarmuka (Cahyono et al., 2026; Putra et al., 2025).

Tujuan penelitian ini adalah merancang purwarupa aplikasi web terintegrasi bernama **EduMatch** yang memadukan pemeringkatan multikriteria SMARTER-ROC dan instrumen minat RIASEC untuk rekomendasi empat program keahlian SMK, serta mengevaluasi kesiapan teknis antarmukanya menggunakan Google Lighthouse pada lingkungan Desktop dan Mobile. Kontribusi utama penelitian ini meliputi:
1. Perancangan purwarupa aplikasi web PPDB cerdas berbasis Laravel dan React yang mengintegrasikan pendaftaran siswa, asesmen psikometri RIASEC, dan pemeringkatan SMARTER-ROC spesifik per jurusan.
2. Evaluasi empiris lintas perangkat (Desktop vs. Mobile) terhadap metrik *Core Web Vitals*, aksesibilitas, praktik terbaik, dan optimasi mesin pencari pada empat alur halaman utama.
3. Rekomendasi teknis berbasis data diagnostik sebagai acuan optimasi sebelum sistem dikembangkan lebih lanjut menuju implementasi langsung pada infrastruktur PPDB sekolah.

---

## 2. Metode Penelitian

### 2.1 Arsitektur Sistem dan Pemodelan Keputusan
Penelitian ini menggunakan pendekatan rekayasa perangkat lunak berbasis purwarupa (*prototyping*) yang dipadukan dengan pengujian kualitas antarmuka secara kuantitatif. Purwarupa **EduMatch** dikembangkan dengan arsitektur *full-stack* menggunakan kerangka kerja Laravel di sisi peladen (*backend*) dan React di sisi klien (*frontend*) untuk mengelola alur PPDB serta pemetaan rekomendasi ke empat kompetensi keahlian SMK: Rekayasa Perangkat Lunak (RPL), Desain Komunikasi Visual (DKV), Tata Busana (TB), dan Agribisnis Tanaman Perkebunan dan Hortikultura (ATPH).

Mesin rekomendasi menggabungkan nilai akademik rapor pada empat mata pelajaran inti dengan skor 15 butir kuesioner minat vokasional RIASEC (*Realistic, Investigative, Artistic, Social, Enterprising, Conventional*) (Pramitha & Fitriani, 2025; Ulandari et al., 2026). Agar pembobotan mencerminkan karakteristik masing-masing jurusan secara objektif, setiap program keahlian menetapkan urutan prioritas kriteria evaluasi $K$. Bobot kriteria dihitung menggunakan persamaan *Rank Order Centroid* (ROC) pada (1) (Edwards & Barron, 1994; Irwandi et al., 2022; Tanjung et al., 2025):

$$w_k = \frac{1}{K} \sum_{i=k}^{K} \frac{1}{i} \quad (1)$$

dengan $w_k$ merupakan bobot ternormalisasi kriteria pada peringkat ke-$k$, $K$ adalah jumlah total kriteria evaluasi pada program keahlian terkait, dan $i$ menyatakan indeks penjumlahan dari peringkat $k$ hingga $K$ (Edwards & Barron, 1994). Nilai utilitas ternormalisasi $u_{jk}$ untuk alternatif jurusan $j$ pada kriteria $k$ selanjutnya diagregasikan melalui penjumlahan terbobot pada (2) untuk memperoleh skor akhir kelayakan SMARTER $V_j$ (Putri et al., 2024):

$$V_j = \sum_{k=1}^{K} w_k u_{jk} \quad (2)$$

### 2.2 Protokol Pengujian Lintas Perangkat (Google Lighthouse)
Evaluasi kesiapan teknis dilakukan menggunakan perangkat audit otomatis Google Lighthouse versi 13.5.0 pada peramban Chromium 158 dalam mode *Incognito* untuk menghilangkan gangguan ekstensi peramban maupun penyimpanan singgahan (*cache*) lokal (Zaidan & Suyatno, 2025). Aplikasi dikompilasi ke dalam mode produksi (`APP_ENV=production`) dan dijalankan pada peladen lokal (`http://127.0.0.1:8000`) guna mengisolasi perilaku *rendering* antarmuka dari fluktuasi koneksi internet eksternal.

Pengujian dilakukan pada empat halaman fungsional utama yang mewakili seluruh alur pengguna:
1. **Beranda / Dashboard (`/`)**: Menampilkan ringkasan platform, pemantauan kuota kursi PPDB secara langsung, dan akses navigasi utama.
2. **Katalog Jurusan (`/katalog-jurusan`)**: Menyajikan deskripsi kompetensi, fasilitas laboratorium, sisa kuota, dan prospek karier lulusan untuk RPL, DKV, TB, dan ATPH.
3. **Tes Penjurusan (`/tes-penjurusan`)**: Formulir bertahap untuk pengisian identitas calon siswa, nilai rapor empat mata pelajaran, serta 15 butir kuesioner minat RIASEC yang diproses oleh mesin SMARTER-ROC.
4. **Pendaftaran PPDB (`/pendaftaran`)**: Formulir pendaftaran resmi siswa, pemilihan jurusan utama dan cadangan, serta unggah berkas persyaratan.

Setiap halaman diaudit dalam dua skenario eksekusi, yaitu mode **Desktop** (emulasi layar desktop dengan profil *custom throttling*) dan mode **Mobile** (emulasi perangkat *Moto G Power* dengan pembatasan jaringan *Slow 4G throttling*) (Fadhil et al., 2026). Parameter yang diukur mencakup empat skor kategori utama (*Performance*, *Accessibility*, *Best Practices*, dan *SEO*) serta lima metrik kecepatan muat dan *Core Web Vitals*: *First Contentful Paint* (FCP), *Largest Contentful Paint* (LCP), *Total Blocking Time* (TBT), *Cumulative Layout Shift* (CLS), dan *Speed Index* (Cahyono et al., 2026; Putra et al., 2025).

---

## 3. Hasil dan Pembahasan

### 3.1 Hasil Audit Google Lighthouse pada Lingkungan Desktop dan Mobile
Hasil pengujian otomatis Google Lighthouse pada keempat halaman utama EduMatch untuk mode Desktop dan Mobile disajikan secara rinci pada Tabel 1.

**Tabel 1. Hasil Pengujian Google Lighthouse pada Mode Desktop dan Mobile**

| Halaman Uji | Perangkat | Perf. | Access. | Best Prac. | SEO | FCP (dtk) | LCP (dtk) | TBT (ms) | CLS | Speed Index (dtk) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Beranda (`/`) | Desktop | 77 | 100 | 100 | 91 | 2,1 | 2,1 | 20 | 0 | 2,4 |
| | Mobile | 60 | 100 | 100 | 91 | 4,9 | 5,0 | 380 | 0 | 5,1 |
| Katalog Jurusan (`/katalog-jurusan`) | Desktop | 73 | 100 | 100 | 91 | 2,4 | 2,4 | 20 | 0 | 2,5 |
| | Mobile | 58 | 100 | 100 | 91 | 4,9 | 5,0 | 440 | 0 | 5,2 |
| Tes Penjurusan (`/tes-penjurusan`) | Desktop | 77 | 100 | 100 | 91 | 2,1 | 2,1 | 10 | 0 | 2,2 |
| | Mobile | 58 | 100 | 100 | 91 | 4,8 | 4,9 | 440 | 0 | 5,2 |
| Pendaftaran PPDB (`/pendaftaran`) | Desktop | 77 | 100 | 100 | 91 | 2,1 | 2,1 | 40 | 0 | 2,3 |
| | Mobile | 59 | 100 | 100 | 91 | 4,1 | 4,3 | 670 | 0 | 4,1 |

*Sumber: Pengukuran mandiri peneliti menggunakan Google Lighthouse v13.5.0.*

### 3.2 Interpretasi Temuan dan Perbandingan dengan Penelitian Terdahulu
Berdasarkan data pada Tabel 1, seluruh halaman uji memperoleh skor maksimal **100** pada kategori *Accessibility* dan *Best Practices*, serta nilai **CLS sebesar 0** baik pada lingkungan Desktop maupun Mobile. Capaian ini menunjukkan bahwa struktur label elemen formulir pada halaman tes penjurusan dan pendaftaran PPDB telah memenuhi standar keterbacaan aksesibilitas, keamanan dasar peramban, serta stabilitas tata letak visual tanpa pergeseran komponen saat halaman dimuat (Mahendra & Asmarajaya, 2022; Syahrohim & Parhusip, 2026). Pada kategori *SEO*, seluruh halaman mencatat skor konsisten sebesar **91**, dengan satu catatan diagnostik minor berupa ketiadaan elemen `<meta name="description">` pada struktur dokumen HTML.

Pada aspek *Performance*, terdapat selisih capaian yang jelas antara mode Desktop (rata-rata skor **76,0**; LCP 2,1–2,4 detik; TBT 10–40 ms) dan mode Mobile (rata-rata skor **58,75**; LCP 4,3–5,0 detik; TBT 380–670 ms). Dalam konteks purwarupa validasi metode, selisih performa tersebut merupakan konsekuensi arsitektural yang wajar dan bukan kegagalan fungsional sistem. Karena EduMatch dikembangkan menggunakan arsitektur *Client-Side Rendering* (CSR) berbasis React, peramban klien harus mengunduh, mengurai, dan mengeksekusi bundel JavaScript secara menyeluruh sebelum komponen antarmuka tampil interaktif (Cahyono et al., 2026; Putra et al., 2025). Ketika Google Lighthouse menerapkan simulasi prosesor perangkat *Moto G Power* dengan pembatasan jaringan *Slow 4G*, eksekusi skrip sisi klien memicu 5 hingga 8 *long main-thread tasks* pada mode Mobile dibandingkan hanya 1 hingga 2 *long tasks* pada mode Desktop. Laporan diagnostik Lighthouse juga mengidentifikasi peluang penghematan ukuran berkas *unused JavaScript* sebesar 249–260 KiB serta efisiensi *HTTP cache lifetimes* sebesar 443 KiB (Zaidan & Suyatno, 2025).

Perbandingan posisi dan kontribusi penelitian ini terhadap studi-studi terdahulu yang relevan dirangkum pada Tabel 2.

**Tabel 2. Perbandingan Penelitian Ini dengan Penelitian Terdahulu**

| Studi | Metode / Pendekatan | Konteks / Data | Metrik Utama | Hasil Utama |
| :--- | :--- | :--- | :--- | :--- |
| Sembiring (2021) | Metode SMART | Penentuan jurusan SMK (SMKN 2 Binjai) | Pemeringkatan utilitas | Memvalidasi perhitungan SMART tanpa pengujian performa web |
| Aziz et al. (2023) | SAW dengan pembobotan ROC | Seleksi siswa berprestasi SMK | Konsistensi bobot kriteria | Membuktikan objektivitas bobot ROC tanpa integrasi portal PPDB |
| Tanjung et al. (2025) | SMARTER dengan pembobotan ROC | Pemilihan guru terbaik tingkat sekolah | Analisis sensitivitas | Mengonfirmasi stabilitas peringkat SMARTER-ROC tanpa audit antarmuka |
| Utami & Santi (2026) | SMART berbasis web | Peminatan jurusan siswa SMK | Kesesuaian fungsional | Mengimplementasikan logika SPK web tanpa evaluasi Lighthouse |
| Fadhil et al. (2026) | *Benchmarking* React.js vs. MPA | Portal web akademik | Skor performa Lighthouse | Menunjukkan dampak ukuran bundel CSR terhadap metrik *mobile* |
| Penelitian ini | Web terintegrasi SMARTER-ROC & RIASEC (Laravel-React) | Purwarupa PPDB SMK (4 jurusan, 4 halaman utama) | Google Lighthouse (Desktop & Mobile) | *Accessibility* 100, *Best Practices* 100, *SEO* 91; *Performance* 76,0 (Desktop) / 58,75 (Mobile) |

*Sumber: Sintesis literatur terdahulu dan hasil pengujian empiris peneliti.*

Sebagaimana terlihat pada Tabel 2, penelitian SPK penjurusan terdahulu umumnya berhenti pada validasi rumus matematis atau fungsionalitas dasar tanpa mengukur kesiapan antarmuka lintas perangkat, sedangkan riset *benchmarking* performa web belum mengkaji sistem rekomendasi multikriteria dan psikometri terintegrasi (Fadhil et al., 2026; Utami & Santi, 2026). Dengan memadukan keduanya, hasil evaluasi ini membuktikan bahwa EduMatch telah siap secara fungsional dan ergonomis sebagai purwarupa pengujian metode, sekaligus menyediakan indikator kuantitatif bagi tahap optimasi sebelum implementasi langsung di sekolah.

---

## 4. Kesimpulan
Penelitian ini telah berhasil merancang dan mengevaluasi kesiapan teknis **EduMatch**, sebuah purwarupa aplikasi web yang mengintegrasikan metode pemeringkatan SMARTER-ROC dan instrumen minat RIASEC ke dalam alur pendaftaran PPDB SMK. Hasil audit otomatis menggunakan Google Lighthouse pada empat halaman utama menunjukkan capaian sempurna sebesar 100 pada aspek *Accessibility* dan *Best Practices*, skor 91 pada *SEO*, serta nilai *Cumulative Layout Shift* sebesar 0 di seluruh perangkat uji. Sementara itu, metrik *Performance* mencatat rata-rata skor 76,0 pada mode Desktop (LCP 2,1–2,4 detik; TBT 10–40 ms) dan 58,75 pada mode Mobile dengan simulasi jaringan *Slow 4G* (LCP 4,3–5,0 detik; TBT 380–670 ms), yang mengonfirmasi kelayakan sistem pada tahap purwarupa validasi metode sekaligus memetakan beban eksekusi skrip sisi klien pada perangkat bergerak.

Secara teoretis, studi ini memperluas kajian sistem pendukung keputusan penjurusan kejuruan dari sekadar pembuktian matematis menuju evaluasi kualitas rekayasa perangkat lunak web lintas perangkat. Secara praktis, hasil diagnostik Lighthouse memberikan acuan terukur bagi pengembang sistem informasi sekolah mengenai pengaruh arsitektur *Client-Side Rendering* terhadap responsivitas portal pendaftaran pada ponsel pintar. Keterbatasan penelitian ini terletak pada pengujian yang masih dilakukan di lingkungan peladen lokal untuk tahap purwarupa tanpa melibatkan data historis kelulusan siswa secara longitudinal. Oleh karena itu, penelitian selanjutnya yang diarahkan pada implementasi langsung di operasional PPDB sekolah disarankan menerapkan pemecahan kode JavaScript per rute (*code-splitting*), konfigurasi *HTTP caching* pada peladen, penambahan tag deskripsi meta SEO, serta adopsi arsitektur *Progressive Web App* (PWA) guna meningkatkan performa pada perangkat *mobile* agar setara dengan lingkungan *desktop*.

---

## Daftar Pustaka
* Aziz, H. A., Novaldi, A. D. S., & Budihartanti, C. (2023). Application of the Simple Additive Weighting (SAW) & Rank Order Centroid (ROC) methods in the selection of outstanding students at SMK Al-Huda Sadananya. *JISICOM (Journal of Information System, Informatics and Computing)*, 7(1), 1–14. https://doi.org/10.52362/jisicom.v7i1.1073
* Cahyono, N. P. P., Hoiriyah, Darmawan, A. K., & Rofiuddin. (2026). Analisis kinerja client-side rendering pada hybrid LMS menggunakan metrik Core Web Vitals di berbagai kondisi jaringan. *Sistemasi: Jurnal Sistem Informasi*, 15(7), 2602–2617.
* Criska, S. B., Arifianto, D., & Zakiyyah, A. M. (2025). Optimasi Simple Additive Weighting menggunakan Rank Order Centroid dalam pemilihan supplier marketplace. *JUSTINDO (Jurnal Sistem dan Teknologi Informasi Indonesia)*, 10(1), 9–19. https://doi.org/10.32528/justindo.v10i1.2059
* Edwards, W., & Barron, F. H. (1994). SMARTS and SMARTER: Improved simple methods for multiattribute utility measurement. *Organizational Behavior and Human Decision Processes*, 60(3), 306–325.
* Fadhil, M. A., Dhenabayu, R., Hadi, H. K., & Aung, T. H. (2026). Laboratory web performance benchmarking of React.js, SvelteKit, and Nuxt.js SPA/MPA implementations on an academic conference website. *Journal of Information Systems and Informatics*, 8(5), 5541–5574. https://doi.org/10.63158/journalisi.v8i5.1757
* Irwandi, H., Sitompul, O. S., & Sutarman. (2022). K-Means performance optimization using Rank Order Centroid (ROC) and Braycurtis distance. *Sinkron: Jurnal dan Penelitian Teknik Informatika*, 6(2), 472–478. https://doi.org/10.33395/sinkron.v7i2.11371
* Mahendra, G. S., & Asmarajaya, I. K. A. (2022). Evaluation using Black Box Testing and System Usability Scale in the Kidung Sekar Madya application. *Sinkron: Jurnal dan Penelitian Teknik Informatika*, 6(4), 2292–2302. https://doi.org/10.33395/sinkron.v7i4.11755
* Muhaimin, M. A., Niswatin, R. K., Wulanningrum, R., & Muttaqien, H. (2024). Penerapan metode Rank Order Centroid (ROC) dan Simple Additive Weighting (SAW) dalam sebuah sistem pendukung keputusan pemilihan cafe terbaik. *Prosiding SEMNAS INOTEK (Seminar Nasional Inovasi Teknologi)*, 8, 739–748.
* Pramitha, D., & Fitriani, W. (2025). Kefektifan metode RIASEC dalam membantu siswa SMA memantapkan pilihan karir lanjutan. *JUANG: Jurnal Wahana Konseling*, 8(1), 1–14.
* Putra, F. P. E., Hasbullah, Muslim, F., & Paradina, R. (2025). Technical performance comparison of modern frontend frameworks study on Svelte, React, and Vue. *Brilliance: Research of Artificial Intelligence*, 5(1), 355–364. https://doi.org/10.47709/brilliance.v5i1.6133
* Putri, N. P. M. E., Sudipa, I. G. I., Wiguna, I. K. A. G., Sarasvananda, I. B. G., & Sunarya, I. W. (2024). Decision making model for temple revitalization in Bali using Fuzzy-SMARTER combination method. *Sinkron: Jurnal dan Penelitian Teknik Informatika*, 8(1), 61–74. https://doi.org/10.33395/sinkron.v9i1.13177
* Sembiring, E. P. B. (2021). Sistem pendukung keputusan penentuan jurusan pada tingkat SMK menggunakan metode SMART (Studi kasus: SMK Negeri 2 Binjai). *Journal of Information and Technology UNIMOR (JITU)*, 64–69.
* Syahrohim, I., & Parhusip, J. (2026). Pengukuran usability aplikasi web menggunakan SUS (System Usability Scale) dan pengujian Black Box pada website IconPlus-Warehouse. *JITET (Jurnal Informatika dan Teknik Elektro Terapan)*, 14(1), 25–30. https://doi.org/10.23960/jitet.v14i1.8193
* Tanjung, R. H., Anjani, N. E., Aini, S., & Putri, K. A. (2025). Sistem pendukung keputusan menggunakan metode SMARTER pada pemilihan guru terbaik di SMP Swasta Darularafah Raya. *Konstanta: Jurnal Matematika dan Ilmu Pengetahuan Alam*, 3(3), 125–139. https://doi.org/10.59581/konstanta.v3i3.5625
* Ulandari, N. W. A., Astiti, N. M., Hermawan, N. L., Putra, I. P. W., & Putra, P. G. G. (2026). Implementasi Holland RIASEC model untuk rekomendasi program studi calon mahasiswa baru ITB STIKOM Bali. *Jurnal Pendidikan Teknologi dan Kejuruan*, 23(1), 93–104.
* Utami, D. S., & Santi, R. C. N. (2026). Model sistem pendukung keputusan pemilihan peminatan jurusan siswa SMK menggunakan metode SMART. *JATI (Jurnal Mahasiswa Teknik Informatika)*, 10(3), 3896–3903.
* Zaidan, A. J., & Suyatno, D. F. (2025). Rendering performance analysis of Astro JS, Next JS, Nuxt JS, and SvelteKit frameworks using Google Lighthouse, PageSpeed Insight, and JMeter. *Journal of Emerging Information System and Business Intelligence (JEISBI)*, 6(1), 1–13.