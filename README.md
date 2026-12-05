# Retro Birthday Gift (Gameboy style)

Situs statis (HTML/CSS/JS biasa), tanpa build step.

## Cara menjalankan
- Buka `index.html` di browser, atau
- `python3 -m http.server 8000` lalu buka http://localhost:8000
- Deploy: drag-and-drop folder ini ke Vercel / Netlify / GitHub Pages.

> Untuk background music dan video, sebaiknya dijalankan lewat server (localhost / Vercel),
> bukan dibuka langsung dari file, karena browser membatasi autoplay.

## Panduan mengganti file

Semua pengaturan ada di **`js/config.js`**. Kamu cukup: (1) taruh file di folder yang tepat, (2) samakan nama file di `config.js`.

| Yang diganti | Taruh file di | Atur di `js/config.js` |
|---|---|---|
| Foto Gallery | `img/gallery/` (mis. `foto1.jpg`) | bagian `gallery`, item `type: 'image'` |
| Video Gallery | `video/` (mis. `clip1.mp4`) | bagian `gallery`, item `type: 'video'` |
| Sampul video (opsional) | `img/gallery/` | `poster:` pada item video |
| Background music | `music/bgm.mp3` | `bgm:` (kosongkan `''` untuk mematikan) |
| Lagu Music Player | `music/lagu1.mp3` ... `lagu5.mp3` | bagian `playlist` (`file`, `title`, `artist`, `duration`) |
| Sampul lagu | `img/music/cover1.jpg` ... | `cover:` pada tiap lagu |
| Pesan Message | - | `message:` |
| Pesan gombal Game Over | - | `gameOver:` (`title`, `lines`, `footer`) |

### Menambah / mengurangi foto Gallery
Tambah satu baris di `gallery`:
```js
{ type: 'image', src: 'img/gallery/foto5.jpg', caption: '#5', date: '21/11/26' }
```
Video:
```js
{ type: 'video', src: 'video/clip2.mp4', caption: 'Clip Dump', poster: 'img/gallery/sampul.jpg' }
```
`date` boleh dihapus (otomatis memakai tanggal hari ini).

### Tips
- Foto: JPG/PNG/WebP, sebaiknya di bawah 1 MB per file supaya cepat dimuat.
- Video: MP4 (H.264) paling aman di semua browser. Vercel membatasi ukuran file statis, jadi kompres video bila besar.
- Lagu & BGM: MP3.
- Kalau file belum ada, halaman tetap jalan dan menampilkan placeholder / catatan nama file yang harus ditaruh.

## Halaman
- `index.html`   : layar judul + menu
- `message.html` : pesan dengan efek mengetik
- `gallery.html` : galeri foto & video (kartu polaroid, klik untuk memperbesar / memutar video)
- `music.html`   : pemutar musik + playlist + sampul
- `tetris.html`  : game Tetris. Saat kalah muncul GAME OVER, klik CONFIRM, lalu pesan gombal

## Kontrol
Panah = D-pad, X / A = tombol A, Z / B = tombol B, Enter = START.
Tetris: kiri/kanan geser, atas = putar, bawah = turun, B = hard drop.
Gallery: A = cetak ulang, atas/bawah = scroll.
