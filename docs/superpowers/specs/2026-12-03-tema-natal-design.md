# Tema Natal BookLab — Rancangan

Tanggal: 3 Desember 2026
Status: menunggu persetujuan

## Tujuan

Seluruh situs BookLab tampil bertema Natal selama masa Natal, dengan aksen yang kuat (salju turun, salju menumpuk di tombol dan navbar), tanpa terlihat seperti tempelan generik, dan mudah dikembalikan setelah Natal.

## Batasan

- Hanya UI. Query, aturan booking, validasi form, router server, dan database tidak diubah.
- Kode halaman sebisa mungkin tidak disentuh. Tema bekerja dengan menimpa variabel warna dan memasang dekorasi dari satu tempat.
- Warna status booking (hijau Accepted, kuning Pending, merah Rejected) dan biru Students Lab tidak berubah.
- Tidak memakai library atau tema pihak ketiga. Salju dan hiasan ditulis sendiri dengan CSS dan SVG.
- Tidak ada emoji, glow, gradien pada teks, atau garis aksen di sisi kartu (aturan DESIGN.md tetap berlaku).

## 1. Saklar tema

File: `src/lib/season.ts`

- `isChristmasSeason(date)` bernilai benar dari 1 Desember sampai 6 Januari, dihitung dengan zona waktu Asia/Jakarta. Batas tanggal ditulis sebagai konstanta di file ini.
- Tema bisa dipaksa untuk pengujian lewat alamat: `?theme=christmas` menyalakan, `?theme=default` mematikan. Pilihan ini disimpan di `sessionStorage` supaya bertahan saat pindah halaman, dan hilang saat tab ditutup.
- Saat tema aktif, elemen `<html>` diberi atribut `data-theme="christmas"`.
- Atribut dipasang oleh skrip kecil di `src/pages/_document.tsx` yang berjalan sebelum halaman digambar, supaya tidak ada kedipan dari tema biasa ke tema Natal. Skrip itu memakai aturan tanggal yang sama dengan `season.ts`.
- Komponen React membaca status tema lewat hook `useChristmas()` yang membaca atribut tersebut setelah halaman termuat.

## 2. Warna

File: `src/styles/christmas.css`, di-import dari `globals.css`. Semua aturan berada di bawah `:root[data-theme="christmas"]`.

Tailwind v4 menulis setiap warna sebagai variabel CSS (`--color-orange-600`, `--color-neutral-50`, dan seterusnya). File ini menimpa variabel tersebut, sehingga kelas yang sudah ada di halaman otomatis ikut berubah.

| Peran | Variabel yang ditimpa | Nilai saat Natal |
|---|---|---|
| Latar halaman | `neutral-50` | krem hangat |
| Tombol utama, link aktif | keluarga `orange` (50–700) | merah berry tua beserta turunannya |
| Garis dan teks netral | keluarga `gray` | abu yang sedikit hangat |
| Hiasan | variabel baru `--xmas-gold`, `--xmas-pine` | emas, hijau pinus |

Tidak ditimpa: keluarga `green`, `amber`, `red`, dan `blue`.

Navbar diberi latar hijau pinus dan teks krem lewat aturan di `christmas.css` yang menyasar elemen `<nav>` utama.

Tiga tempat memakai warna yang ditulis langsung dan ditangani tersendiri:

1. Gradien hero landing page (`src/pages/index.tsx`): dipindah ke variabel CSS `--hero-gradient` dengan nilai bawaan sama seperti sekarang, lalu ditimpa menjadi merah berry ke hijau pinus tua.
2. Warna chip Staff Room di booking calendar (`getColorForRoom`): membaca nilai dari variabel CSS saat tema aktif.
3. Ilustrasi Staff Room (`room-category-art.tsx`): sudah memakai kelas `fill-orange-*`, jadi ikut berubah otomatis.

Kontras teks pada warna baru (putih di atas merah berry, krem di atas hijau pinus, abu hangat di atas krem) harus minimal 4,5:1.

## 3. Dekorasi

Folder: `src/components/christmas/`. Dipasang sekali di `src/pages/_app.tsx` dan hanya dirender saat tema aktif.

- `Snowfall`: sekitar 30 butir salju CSS dengan ukuran, posisi, dan kecepatan berbeda. Posisi `fixed`, di belakang konten, `pointer-events: none`, `aria-hidden`. Mati saat `prefers-reduced-motion`.
- Lelehan salju di tombol utama: satu bentuk SVG putih sebagai `::before` di tepi atas elemen berkelas `bg-orange-600`. Dipasang lewat `christmas.css`.
- Tumpukan salju di bawah navbar dan di tepi atas kartu besar (kartu form booking, daftar booking, kalender), dengan bentuk SVG yang sama.
- `SantaHat`: topi kecil di atas logo navbar.
- `LightString`: untaian lampu tipis di bawah navbar, hanya di layar lebar.
- Landing page: ilustrasi Natal di hero dengan gaya flat yang sama seperti ikon `/book-room`, dan ucapan "Selamat Natal dan Tahun Baru".
- Tampilan kosong di dashboard dan daftar ruangan: ilustrasi kecil bertema salju.
- Popup landing page: pengumuman ruangan baru (B344, B356) dihapus permanen dan diganti popup "Merry Christmas" dengan ilustrasi Natal. Popup ini hanya muncul saat tema aktif, memakai animasi masuk/keluar dan pilihan "Jangan tampilkan lagi" yang sudah ada, dengan kunci penyimpanan baru (`christmas-2026`). Di luar masa Natal landing page tidak menampilkan popup apa pun.

Tidak diberi hiasan: kolom isian, baris tabel, popup konfirmasi, dan label status.

## 4. Mengembalikan

- Otomatis: tema mati sendiri pada 7 Januari dan menyala lagi 1 Desember berikutnya.
- Menghapus total: hapus `src/styles/christmas.css`, folder `src/components/christmas/`, `src/lib/season.ts`, dan baris pemasangnya di `_app.tsx`, `_document.tsx`, dan `globals.css`. Variabel `--hero-gradient` boleh dibiarkan karena nilai bawaannya sama dengan tampilan semula.

## 5. Pemeriksaan

- `npx tsc --noEmit`, lint pada file yang diubah, dan pemeriksa desain Impeccable.
- Perhitungan kontras untuk pasangan warna baru.
- Dengan tema mati, tidak boleh ada perbedaan tampilan dari kondisi sekarang.
- Pengecekan visual di browser dilakukan pemilik project, memakai `?theme=christmas`.

## Di luar cakupan

- Pengumuman jadwal libur lab.
- Tombol bagi pengunjung untuk mematikan tema.
- Halaman lama `/lab-search` dan `/admin/manage-admin` yang masih bergaya gradien lama: ikut berubah warnanya lewat variabel, tapi tidak dirapikan.
