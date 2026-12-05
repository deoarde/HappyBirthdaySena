// ====== EDIT FILE INI UNTUK MENGUBAH ISI HADIAH ======
// Semua teks, daftar foto/video, daftar lagu, dan pesan Game Over diatur di sini.
window.GIFT = {
  title: 'Happy Birthday!',

  // Pesan di halaman Message (efek mengetik)
  message:
`Hai Sen, 

Happy Birthday!

Hari ini aku pengen kamu ngerasain semua hal positif dan keajaiban yang cuma bisa didapetin kalo kamu ada di dunia ini. Semoga segala keinginanmu tercapai, apalagi yang kocak-kocak dan gak biasa, karena kamu tuh unik banget! Aku selalu bersyukur bisa ngeliat kamu jadi versi terbaik dari dirimu, yang kadang-kadang lucu banget pas lagi baper, tapi juga selalu bikin aku tersenyum tanpa henti.

Makasih udah jadi temen curhat, partner in crime, dan sumber inspirasi sehari-hari. Semoga tahun ini kamu makin kece, makin banyak momen bahagia, dan makin dicintai, karena kamu emang pantas dapetin semua itu. Makasih untuk semua kenangan dan tawa yang pernah kita lewatin bareng. Aku doain kamu terus bersinar dan bahagia di mana pun kamu berada.

I love you <3`,

  // Background music (diputar berulang di semua halaman kecuali halaman Music).
  // Kosongkan ('') kalau tidak mau ada background music.
  bgm: 'music/bgm.mp3',

  // Halaman Gallery: daftar foto & video.
  // type   : 'image' atau 'video'
  // src    : lokasi file (foto di img/gallery/, video di video/)
  // caption: tulisan di bawah foto (opsional)
  // date   : tanggal di label kuning (opsional, kosong = tanggal hari ini)
  // poster : (khusus video) gambar sampul video (opsional)
  gallery: [
    { type: 'image', src: 'img/gallery/foto1.jpeg', caption: '#1' },
    { type: 'image', src: 'img/gallery/foto2.jpeg', caption: '#2' },
    { type: 'image', src: 'img/gallery/foto3.jpeg', caption: '#3' },
    { type: 'image', src: 'img/gallery/foto4.jpeg', caption: '#4' },
    { type: 'video', src: 'video/clip1.mp4', caption: 'Clip Dump', poster: '' }
  ],

  // Halaman Music: playlist.
  // file : lokasi mp3 (taruh di folder music/)
  // cover: gambar sampul lagu (taruh di img/music/), kalau tidak ada akan tampil pola pixel
  playlist: [
    { title: 'Jefferson', artist: 'Fstvlst', duration: '4:37', file: 'music/lagu1.mp3', cover: 'img/music/cover1.jpg' },
    { title: 'Matimuda', artist: 'Jenny', duration: '5:02', file: 'music/lagu2.mp3', cover: 'img/music/cover2.jpg' },
    { title: 'Hujan di Mimpi', artist: 'Banda Neira', duration: '4:55', file: 'music/lagu3.mp3', cover: 'img/music/cover3.jpg' },
    { title: 'Mimpilah Seliar-liarnya', artist: 'Banda Neira', duration: '3:29', file: 'music/lagu4.mp3', cover: 'img/music/cover4.jpg' },
    { title: 'Sekian, Terima Kasih', artist: 'Lealona, The Jeblogs', duration: '4:57', file: 'music/lagu5.mp3', cover: 'img/music/cover5.jpg' }
  ],

  // Pesan saat Tetris kalah (Game Over)
  gameOver: {
    title: 'YAHHH KALAH :(',
    lines: [
      'gapapa, blok-nya aja yang nakal,',
      'kamu mah tetep keren kok!',
      'aku bangga sama kamu, HEHE ^_^'
    ],
    footer: 'TETAP SEMANGAT YAHHH!'
  }
};
