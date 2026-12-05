(function () {
  var COLS = 10, ROWS = 20, S = 15;
  var cv = document.getElementById('tetris-canvas'), ctx = cv.getContext('2d');
  var shades = ['#0f380f', '#306230', '#0f380f', '#306230', '#0f380f', '#306230', '#0f380f'];
  var SHAPES = [
    [[1,1,1,1]],
    [[1,1],[1,1]],
    [[0,1,0],[1,1,1]],
    [[1,0,0],[1,1,1]],
    [[0,0,1],[1,1,1]],
    [[0,1,1],[1,1,0]],
    [[1,1,0],[0,1,1]]
  ];

  var board, piece, score, lines, level, dropMs, last, acc, running, over, raf;

  function reset() {
    board = [];
    for (var r = 0; r < ROWS; r++) board.push(new Array(COLS).fill(0));
    score = 0; lines = 0; level = 1; dropMs = 800; acc = 0; over = false;
    update();
    spawn();
  }

  function update() {
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
    document.getElementById('lines').textContent = lines;
  }

  function spawn() {
    var t = Math.floor(Math.random() * SHAPES.length);
    piece = { m: SHAPES[t].map(function (r) { return r.slice(); }), x: 3, y: 0, c: t + 1 };
    if (collide(piece.m, piece.x, piece.y)) endGame();
  }

  // ---------- Popup Game Over + pesan gombal ----------
  var goModal = document.getElementById('gameOverModal'),
      loveModal = document.getElementById('loveModal'),
      modalOpen = false;

  function fillLove() {
    var g = (window.GIFT && GIFT.gameOver) || {};
    document.getElementById('loveTitle').textContent = g.title || 'INGET YA!';
    var box = document.getElementById('loveText');
    box.innerHTML = '';
    (g.lines || []).forEach(function (l) {
      var p = document.createElement('div');
      p.textContent = l;
      box.appendChild(p);
    });
    document.getElementById('loveFooter').textContent = g.footer || 'I LOVE YOU <3';
  }

  function endGame() {
    over = true; running = false;
    modalOpen = true;
    goModal.hidden = false;
  }

  document.getElementById('confirmBtn').addEventListener('click', function () {
    goModal.hidden = true;
    fillLove();
    loveModal.hidden = false;
  });

  document.getElementById('okBtn').addEventListener('click', function () {
    loveModal.hidden = true;
    modalOpen = false;
    reset(); running = false; over = false; // kembali ke layar "PRESS START"
  });

  function modalConfirm() {
    if (!goModal.hidden) document.getElementById('confirmBtn').click();
    else if (!loveModal.hidden) document.getElementById('okBtn').click();
  }

  function collide(m, px, py) {
    for (var r = 0; r < m.length; r++) for (var c = 0; c < m[r].length; c++) {
      if (!m[r][c]) continue;
      var x = px + c, y = py + r;
      if (x < 0 || x >= COLS || y >= ROWS) return true;
      if (y >= 0 && board[y][x]) return true;
    }
    return false;
  }

  function merge() {
    piece.m.forEach(function (row, r) { row.forEach(function (v, c) {
      if (v && piece.y + r >= 0) board[piece.y + r][piece.x + c] = piece.c;
    }); });
  }

  function clearLines() {
    var cleared = 0;
    for (var r = ROWS - 1; r >= 0; r--) {
      if (board[r].every(function (v) { return v; })) {
        board.splice(r, 1);
        board.unshift(new Array(COLS).fill(0));
        cleared++; r++;
      }
    }
    if (cleared) {
      score += [0, 100, 300, 500, 800][cleared] * level;
      lines += cleared;
      level = Math.floor(lines / 10) + 1;
      dropMs = Math.max(100, 800 - (level - 1) * 70);
      update();
    }
  }

  function rotate(m) {
    return m[0].map(function (_, c) { return m.map(function (row) { return row[c]; }).reverse(); });
  }

  function move(dx) { if (running && !collide(piece.m, piece.x + dx, piece.y)) piece.x += dx; }

  function rot() {
    if (!running) return;
    var m = rotate(piece.m);
    var kicks = [0, -1, 1, -2, 2];
    for (var i = 0; i < kicks.length; i++) {
      if (!collide(m, piece.x + kicks[i], piece.y)) { piece.m = m; piece.x += kicks[i]; return; }
    }
  }

  function softDrop() {
    if (!running) return;
    if (!collide(piece.m, piece.x, piece.y + 1)) { piece.y++; score += 1; update(); }
    else lock();
  }

  function hardDrop() {
    if (!running) return;
    var d = 0;
    while (!collide(piece.m, piece.x, piece.y + 1)) { piece.y++; d++; }
    score += d * 2; update(); lock();
  }

  function lock() { merge(); clearLines(); spawn(); acc = 0; }

  function block(x, y, c) {
    ctx.fillStyle = shades[c - 1];
    ctx.fillRect(x * S, y * S, S, S);
    ctx.fillStyle = '#8bac0f';
    ctx.fillRect(x * S + 3, y * S + 3, S - 6, S - 6);
    ctx.fillStyle = shades[c - 1];
    ctx.fillRect(x * S + 5, y * S + 5, S - 10, S - 10);
  }

  function draw() {
    ctx.fillStyle = '#8bac0f';
    ctx.fillRect(0, 0, cv.width, cv.height);
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) if (board[r][c]) block(c, r, board[r][c]);
    if (piece && !over) piece.m.forEach(function (row, r) { row.forEach(function (v, c) {
      if (v) block(piece.x + c, piece.y + r, piece.c);
    }); });
    if (!running) {
      ctx.fillStyle = 'rgba(15,56,15,.8)';
      ctx.fillRect(0, 120, cv.width, 60);
      ctx.fillStyle = '#9bbc0f';
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(over ? 'GAME OVER' : (piece && score > 0 ? 'PAUSE' : 'PRESS START'), cv.width / 2, 145);
      ctx.font = '7px "Press Start 2P", monospace';
      ctx.fillText(over ? 'Skor ' + score : 'atau tombol A', cv.width / 2, 163);
    }
  }

  function loop(t) {
    if (!last) last = t;
    var dt = t - last; last = t;
    if (running) {
      acc += dt;
      if (acc >= dropMs) {
        acc = 0;
        if (!collide(piece.m, piece.x, piece.y + 1)) piece.y++; else lock();
      }
    }
    draw();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    reset();
    running = !over;
    last = 0;
  }

  GB.left = function () { if (!modalOpen) move(-1); };
  GB.right = function () { if (!modalOpen) move(1); };
  GB.up = function () { if (!modalOpen) rot(); };
  GB.down = function () { if (!modalOpen) softDrop(); };
  GB.a = function () { if (modalOpen) modalConfirm(); else if (!running) start(); else rot(); };
  GB.b = function () { if (modalOpen) return; if (running) hardDrop(); else location.href = 'index.html'; };
  GB.start = function () { if (modalOpen) modalConfirm(); else if (!running) start(); else { running = false; } };
  GB.select = function () { if (!modalOpen && !over && piece) running = !running; };

  document.getElementById('rotBtn').addEventListener('click', function () { if (!modalOpen) rot(); });
  document.getElementById('startBtn').addEventListener('click', function () { if (!modalOpen) start(); });

  // swipe/tap sederhana di canvas untuk layar sentuh
  var tx, ty;
  cv.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) rot();
    else if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1);
    else if (dy > 0) softDrop();
  }, { passive: true });

  reset(); running = false; over = false;
  raf = requestAnimationFrame(loop);
})();
