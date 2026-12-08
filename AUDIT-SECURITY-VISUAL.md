# Laporan Audit Security dan Tampilan

**Tanggal:** 7 Desember 2026  
**Cakupan:** source `src/`, `index.html`, `public/`, manifest dan konfigurasi Vite/TypeScript. Audit awal read-only; status implementasi setelah audit ada di bawah.

## Ringkasan

- **Security:** 1 temuan medium pada audit awal; remediasi tautan sudah diterapkan. Tidak ada temuan lain yang dinilai exploitable dalam source/config yang ditinjau.
- **Tampilan:** **14/20 — Good** adalah skor baseline sebelum perbaikan, berdasarkan source. Skor pascaperbaikan belum ditetapkan karena render langsung tidak dapat diperiksa.
- **Build pascaperbaikan:** `npm run build` berhasil. Detector Impeccable tidak melaporkan temuan (`[]`).
- Tidak ditemukan konfigurasi hosting/deployment di repo, sehingga security headers produksi dan konfigurasi server tidak dapat diverifikasi.

## Tindak Lanjut Implementasi

- **Diperbaiki:** tautan Telegram menggunakan HTTPS di komponen About, Contact, dan JSON-LD.
- **Diperbaiki:** token foreground aksen terpisah untuk teks normal dan teks pada permukaan tombol; rasio terhitung kini minimal **4.67:1** untuk teks CTA light, **5.18:1** saat hover light, dan **6.64:1** pada mode dark.
- **Diperbaiki:** node diagram memiliki role/nama/state tombol, dapat difokuskan dan diaktifkan dengan Enter/Space; detail node diumumkan melalui live region.
- **Diperbaiki:** ticker, animasi skematik, pulse CSS, dan smooth scrolling menghormati preferensi reduced-motion.
- **Diperbaiki:** klaim metrik “60% faster” dihapus karena tidak didukung sumber di repo.
- **Diperbaiki:** `theme-color` untuk light/dark disamakan dengan canvas halaman.
- **Belum diubah:** skema proyek masih memakai pola tiga-node yang seragam. Detail arsitektur proyek yang cukup untuk membedakan topologi tidak tersedia; mengubah relasi node tanpa bukti berisiko menambahkan klaim teknis yang tidak terverifikasi.

## Temuan Security

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟡 MEDIUM | `src/components/contact/index.tsx`, `src/components/about/index.tsx`, `index.html` | 29; 437; 100 | **Resolved:** tautan Telegram sebelumnya menggunakan `http://t.me/andikadayu`; sebelum redirect HTTPS, penyerang on-path dapat mengubah tujuan tautan menjadi halaman phishing. | 8/10 |

**Remediasi:** `https://t.me/andikadayu` kini digunakan di kedua tautan dan entri JSON-LD `sameAs`.

## Skor Audit Tampilan

| # | Dimensi | Skor | Catatan |
|---|---------|------|---------|
| 1 | Accessibility | 2/4 | Kontras aksen tidak memenuhi WCAG AA untuk teks normal; diagram SVG interaktif tidak dapat dioperasikan dengan keyboard. |
| 2 | Performance | 3/4 | Bundle JS sekitar 370 kB (116 kB gzip); tidak ada masalah performa statis yang jelas, tetapi belum ada pengukuran runtime. |
| 3 | Theming | 3/4 | Token light/dark digunakan konsisten; warna `theme-color` browser tidak sesuai dengan canvas aktual. |
| 4 | Responsive Design | 3/4 | Breakpoint dan layout responsif tersedia; belum diverifikasi pada viewport hasil render. |
| 5 | Implementation Integrity | 3/4 | Arah spec-sheet cocok dengan portofolio engineering, tetapi diagram proyek berulang dan metrik performa tidak memiliki sumber di repo. |
| **Total** | | **14/20 — Good** | Perbaiki dimensi accessibility dan validasi hasil render sebelum menyimpulkan kualitas visual. |

### Temuan detail

#### [P1] Kontras aksen gagal WCAG AA

- **Status:** diperbaiki dengan token foreground terpisah untuk teks aksen dan permukaan aksen.
- **Lokasi awal:** `src/index.css:41,59`; pemakaian di `src/components/about/index.tsx:66,317`, `src/components/experience/index.tsx:96`, `src/components/projects/index.tsx:157`.
- **Kategori:** Accessibility / Theming.
- **Dampak:** label kecil berwarna aksen dan teks putih pada tombol/badge sulit dibaca oleh sebagian pengunjung.
- **Bukti awal:** aksen light `#e04f26` pada canvas `#f4f3ef` = **3.56:1**; teks putih pada aksen light = **3.95:1**, dan pada aksen dark `#ff6b3d` = **2.83:1**. Pasangan teks setelah perbaikan melewati 4.5:1.
- **Standar:** WCAG 2.2, 1.4.3 Contrast (Minimum), Level AA.
- **Remediasi:** teks kecil memakai `--accent-text`; teks pada tombol dan status memakai `--text-on-accent` beserta token hover.
- **Perintah yang disarankan:** `$impeccable audit`, lalu `$impeccable colorize`.

#### [P1] Node diagram interaktif tidak dapat diakses melalui keyboard

- **Status:** diperbaiki. **Lokasi:** `src/components/about/index.tsx` (node diagram).
- **Kategori:** Accessibility.
- **Dampak awal:** node hanya menangani `onMouseEnter` dan `onClick`; pengguna keyboard tidak dapat memilih node atau membaca perubahan detailnya.
- **Standar:** WCAG 2.2, 2.1.1 Keyboard dan 4.1.2 Name, Role, Value, Level A.
- **Remediasi:** node kini dapat difokuskan, bernama, memiliki state `aria-pressed`, mendukung Enter/Space, dan mengontrol live region detail. Kontainer SVG memakai role group.
- **Perintah yang disarankan:** `$impeccable audit`.

#### [P2] Pulse animasi tidak menghormati reduced-motion

- **Status:** diperbaiki. **Lokasi:** `src/index.css` dan `src/components/about/index.tsx`.
- **Kategori:** Accessibility.
- **Dampak awal:** indikator status terus berdenyut, termasuk bagi pengunjung yang meminta pengurangan animasi. `MotionConfig reducedMotion="user"` tidak menonaktifkan keyframe CSS ini.
- **Remediasi:** pulse dan smooth scrolling CSS dihentikan untuk reduced-motion; ticker dan animasi skematik tidak bergerak.
- **Perintah yang disarankan:** `$impeccable animate`.

#### [P2] Klaim “60% faster” tidak didukung sumber di repo

- **Status:** diperbaiki. **Lokasi awal:** `src/components/projects/index.tsx:39-40`; prinsip konten di `PRODUCT.md:41`.
- **Kategori:** Implementation Integrity / kredibilitas konten.
- **Dampak:** klaim kuantitatif tanpa sumber berisiko mengurangi kepercayaan perekrut. Dokumen produk secara eksplisit meminta agar metrik tidak difabrikasi.
- **Remediasi:** angka dihapus; copy kini menyebut stack dan messaging tanpa mengklaim hasil kuantitatif.
- **Perintah yang disarankan:** `$impeccable clarify`.

#### [P2] Diagram proyek memakai pola visual yang sama

- **Status:** belum diubah; rincian topologi belum cukup terverifikasi untuk mendesain relasi yang berbeda dengan aman.
- **Lokasi:** `src/components/projects/index.tsx:77-111,166`.
- **Kategori:** Implementation Integrity / tampilan.
- **Dampak:** keenam proyek tampil dengan skema tiga node linear yang identik; detail backend yang berbeda tidak tercermin dalam visual, sehingga diagram terasa ilustratif dan mudah dipertukarkan.
- **Rekomendasi:** gunakan hubungan/topologi berbeda hanya bila sesuai fakta tiap proyek; bila tidak, jelaskan bahwa diagram adalah skema ilustratif.
- **Perintah yang disarankan:** `$impeccable critique`.

#### [P3] Warna browser chrome tidak cocok dengan tema halaman

- **Status:** diperbaiki dengan menyamakan `theme-color` ke canvas light/dark.
- **Lokasi:** `index.html:8-16` dibandingkan dengan `src/index.css:29,49`.
- **Kategori:** Theming.
- **Dampak:** warna toolbar browser pada mode gelap (`#211a13`) berbeda dari canvas halaman (`#111210`); mode terang juga memakai nilai yang tidak persis sama.
- **Rekomendasi:** samakan nilai `theme-color` dengan token `--bg-base` untuk masing-masing tema.
- **Perintah yang disarankan:** `$impeccable polish`.

## Hal yang sudah baik

- Identitas Precision Instrument Spec Sheet terasa spesifik untuk portofolio backend: palet matte, grid hairline, tipografi monospace, dan diagram arsitektur mendukung isi produk.
- Token desain dipakai luas, kedua tema tersedia, dan ada `:focus-visible` global.
- Tautan eksternal yang membuka tab baru memakai `rel="noopener noreferrer"`.
- Aplikasi berupa SPA statis tanpa API, autentikasi, atau input pengguna, sehingga attack surface aplikasi relatif kecil.

## Batasan dan langkah berikutnya

Penilaian tampilan hanya berdasarkan source dan token; tidak ada screenshot atau pemeriksaan viewport desktop/mobile karena BrowserOS tidak tersedia. Build dan detector bukan pengganti pengujian aksesibilitas/visual di browser. Konfigurasi hosting tidak ada di repo, maka header keamanan produksi—termasuk CSP, `X-Frame-Options`, dan `Referrer-Policy`—perlu diverifikasi pada platform deployment.

Urutan tindak lanjut: perbaiki kontras dan akses keyboard pada diagram, ganti tautan Telegram ke HTTPS, validasi klaim 60%, lalu periksa hasil render pada desktop dan mobile dalam kedua tema.
