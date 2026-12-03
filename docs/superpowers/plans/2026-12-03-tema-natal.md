# Tema Natal BookLab — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Seluruh situs tampil bertema Natal dari 1 Desember sampai 6 Januari (waktu Jakarta), otomatis, dan mudah dicabut.

**Architecture:** Skrip kecil di `_document.tsx` memasang `data-theme="christmas"` pada `<html>` sebelum halaman digambar. `christmas.css` menimpa variabel warna Tailwind di bawah atribut itu, sehingga kelas yang sudah ada di halaman ikut berubah. Dekorasi (salju, topi, lampu, ilustrasi) ada di `src/components/christmas/` dan hanya dirender saat tema aktif.

**Tech Stack:** Next.js 15 pages router, Tailwind v4 (variabel `--color-*`), CSS dan SVG buatan sendiri. Tanpa dependensi baru.

## Global Constraints

- Hanya UI: query, validasi, router server, dan database tidak diubah.
- Tidak menjalankan database, Prisma, dev server, atau browser. Pemeriksaan: `npx tsc --noEmit`, `npx next lint --file …`, pemeriksa Impeccable.
- Tidak commit kecuali diminta.
- Keluarga warna `green`, `amber`, `red`, `blue` tidak ditimpa.
- Tanpa emoji, glow, gradien teks, atau garis aksen di sisi kartu.
- Rentang tanggal: 1 Desember – 6 Januari, UTC+7. Paksa lewat `?theme=christmas` / `?theme=default` (disimpan di `sessionStorage`, kunci `booklab:theme`).
- Palet: krem `#faf5ea`, merah berry `#a8232a`, hijau pinus `#1f4d3a`, emas `#c9a24a`.

---

### Task 1: Saklar tema

**Files:**
- Create: `src/lib/season.ts`
- Create: `src/pages/_document.tsx`

**Interfaces — Produces:**
- `isChristmasSeason(now?: Date): boolean`
- `THEME_INIT_SCRIPT: string` (skrip inline untuk `<head>`)
- `useChristmas(): boolean` (false saat render pertama, lalu mengikuti `document.documentElement.dataset.theme`)

- [ ] Tulis `season.ts` dengan konstanta rentang tanggal, fungsi, skrip, dan hook.
- [ ] Tulis `_document.tsx` yang memasang skrip di `<Head>`, dengan `suppressHydrationWarning` pada `<Html>`.
- [ ] `npx tsc --noEmit`: tidak ada error baru.

### Task 2: Palet dan salju CSS

**Files:**
- Create: `src/styles/christmas.css`
- Modify: `src/styles/globals.css` (satu baris `@import "./christmas.css";`)
- Modify: `src/components/navbar.tsx` (atribut `data-site-nav`, `data-solid`, `data-hidden`, `data-xmas-reset`; logo putih saat Natal)

- [ ] Timpa `--color-orange-*`, `--color-gray-*`, `--color-neutral-50` di bawah `:root[data-theme="christmas"]`; definisikan `--xmas-pine`, `--xmas-gold`, `--hero-gradient`.
- [ ] Navbar padat menjadi hijau pinus dengan teks krem; panel menu HP dan dropdown admin kembali ke palet dasar lewat `[data-xmas-reset]`.
- [ ] Lelehan salju: `::before` pada `button`/`a` berkelas `bg-orange-600` (kecuali yang `absolute`/`fixed`).
- [ ] Tumpukan salju di tepi bawah navbar (`::after`), tidak tampil saat navbar tersembunyi.
- [ ] `tsc` dan lint `navbar.tsx`.

### Task 3: Dekorasi

**Files:**
- Create: `src/components/christmas/snowfall.tsx` (`Snowfall`)
- Create: `src/components/christmas/art.tsx` (`SantaHat`, `ChristmasHeroArt`, `SnowmanArt`, `LightString`)
- Modify: `src/pages/_app.tsx` (pasang `Snowfall` saat `useChristmas()` benar)
- Modify: `src/components/navbar.tsx` (`SantaHat` di logo, `LightString` di bawah navbar pada layar lebar)

- [ ] Salju turun: 24 butir, deterministik, `pointer-events: none`, `aria-hidden`, mati saat `prefers-reduced-motion`.
- [ ] Ilustrasi flat segaya `room-category-art.tsx`.
- [ ] `tsc` dan lint.

### Task 4: Warna yang ditulis langsung

**Files:**
- Modify: `src/pages/index.tsx` (gradien hero memakai `var(--hero-gradient, …)`)
- Modify: `src/pages/booking-calendar/index.tsx` (`getColorForRoom` menerima status tema)

- [ ] Nilai bawaan gradien sama persis dengan sekarang.
- [ ] Chip Staff Room di kalender menjadi `#a8232a` saat tema aktif.

### Task 5: Landing page

**Files:**
- Modify: `src/pages/index.tsx`

- [ ] Hapus `NEW_ROOMS` dan isi popup ruangan baru; ganti dengan popup "Merry Christmas" (kunci `christmas-2026`), hanya tampil saat tema aktif.
- [ ] Ilustrasi Natal dan ucapan di hero, hanya saat tema aktif.

### Task 6: Tampilan kosong

**Files:**
- Modify: `src/pages/dashboard/index.tsx` (`EmptyState` menampilkan `SnowmanArt` saat tema aktif)

### Task 7: Pemeriksaan akhir

- [ ] `npx tsc --noEmit`
- [ ] `npx next lint` pada semua file yang diubah
- [ ] Pemeriksa Impeccable pada file yang diubah
- [ ] Hitung kontras: putih di `#a8232a`, krem di `#1f4d3a`, `gray-500` baru di krem; semua ≥ 4,5:1
