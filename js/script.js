(() => {
  const MAX_INFLATE = 6;
  let inflateCount = 0;
  const discovered = new Set();

  const MAIN_TRACK = {
    title: 'Reina Pepiada',
    src: 'assets/music/reina-pepiada.mp3',
    message: 'Aquí te dejo unas pequeñas canciones que elegí porque, de alguna manera, me recuerdan a ti. Espero que te gusten y que disfrutes escuchándolas tanto como yo disfruté eligiéndolas para ti.'
  };

  const BALL_TRACKS = [
    {
      title: 'Destino o casualidad — Melendi',
      src: 'assets/music/destino-o-casualidad.mp3',
      message: 'Quién diría que gracias a una fiesta nuestros caminos terminarían cruzándose. De tantas personas y tantos lugares, justo coincidimos nosotros. Ahora queda la duda: ¿fue cosa del destino o simplemente una bonita casualidad?'
    },
    {
      title: 'La Promesa — Melendi',
      src: 'assets/music/la-promesa.mp3',
      message: 'A veces las palabras se quedan cortas, por eso prefiero que sean mis acciones las que hablen. No prometo ser perfecto, pero sí hacer las cosas con sinceridad y cariño.'
    },
    {
      title: 'And I Love Her — The Beatles',
      src: 'assets/music/and-i-love-her.mp3',
      message: 'Hay canciones que transmiten sentimientos que a veces no sabemos explicar. Esta es una de ellas, y quería compartirla contigo porque me recuerda a ese cariño que nace de manera tan bonita.'
    },
    {
      title: 'Caraluna',
      src: 'assets/music/caraluna.mp3',
      message: 'No sé por qué, pero cada vez que miro la luna me acuerdo de esa sonrisa tuya. Y como dice esta canción, mientras siga viendo tu cara en la cara de la luna, siempre habrá algo que me recuerde a ti y solamente a ti.'
    },
    {
      title: 'Dámelo',
      src: 'assets/music/damelo.mp3',
      message: 'Sé que esta canción habla de algo bastante diferente, pero no pude evitar relacionarla contigo. Eres como esa droga que, aunque uno intente sacar de su vida, no resulta tan fácil de olvidar.'
    }
  ];

  let musicEnabled = true;
  const mainAudio = new Audio(MAIN_TRACK.src);
  mainAudio.loop = true;

  const ballAudio = new Audio();
  ballAudio.loop = false;
  let activeBallTrack = null;

  ballAudio.addEventListener('ended', () => {
    activeBallTrack = null;
    if (musicEnabled) mainAudio.play().catch(() => {});
    if (!modal.classList.contains('hidden') && currentBall?.isMusic) {
      renderMusicBox();
    }
  });

  const catalogoStickers = [
    { id: 'ardilla', src: 'assets/stickers/ardilla.png', alt: 'Ardilla', fallback: '🐿️' },
    { id: 'gatito',  src: 'assets/stickers/gatito.png',  alt: 'Gatito',  fallback: '🐱' },
    { id: 'hamster', src: 'assets/stickers/hamster.png', alt: 'Hamster', fallback: '🐹' },
    { id: 'perrito', src: 'assets/stickers/perrito.png', alt: 'Perrito', fallback: '🐶' },
    { id: 'reno',    src: null, alt: 'Reno',   fallback: '🦌' },
    { id: 'regalo',  src: null, alt: 'Regalo', fallback: '🎁' }
  ];

  const ballsData = [
    {
      id: 1,
      x: 68,
      y: 28,
      title: 'La melodía',
      text: 'Aquí te dejo unas pequeñas canciones que elegí porque, de alguna manera, me recuerdan a ti. Espero que te gusten y que disfrutes escuchándolas tanto como yo disfruté eligiéndolas para ti.',
      isMusic: true
    },
    {
      id: 2,
      x: 28,
      y: 38,
      title: 'Un pequeño deseo de Navidad',
      text: 'Dicen que en Navidad todos tenemos algún deseo. Yo no voy a pedir grandes cosas, simplemente espero que nunca te falten motivos para sonreír, personas que te quieran bonito y momentos que te hagan feliz.',
      isWish: true
    },
    {
      id: 3,
      x: 48,
      y: 56,
      title: 'Una sonrisa entre copos de nieve',
      text: 'Entre tantas luces, regalos y canciones navideñas, quería dejarte algo diferente: un pequeño recordatorio de que siempre hay razones para sonreír, incluso en los días más normales.'
    },
    {
      id: 4,
      x: 74,
      y: 68,
      title: 'Aventuras por descubrir',
      text: 'Todavía quedan canciones por escuchar, lugares por conocer y muchas historias que contar. Quién sabe cuántas bonitas experiencias nos esperan. Por ahora, disfrutemos de cada pequeño momento.'
    },
    {
      id: 5,
      x: 32,
      y: 74,
      title: 'Un regalo hecho con cariño',
      text: 'Jhoselyn, espero que te haya gustado este pequeño detalle. Sé que no es la gran cosa, pero cada parte está hecha con mucho cariño. Quería regalarte algo diferente, algo que pudieras guardar y recordar con una sonrisa. ¡Feliz Navidad!'
    }
  ];

  const SECRET_DOLLS = {
    reindeer: {
      title: '🦌 Reno',
      text: 'Confieso que este programador pasó más tiempo pensando en cómo sorprenderte que escribiendo el código. JAJAJA. Espero que al menos haya valido la pena tanta programación.'
    },
    santa: {
      title: '🎅 Santa Claus',
      text: 'Quizás no te lo diga todos los días, pero me alegra haberte conocido. Entre tantas personas, aquella fiesta terminó regalándome la oportunidad de conocer a alguien tan interesante como tú.'
    },
    donkey: {
      title: '🫏 Burrito',
      text: 'No sé qué sorpresas tenga preparada la vida, pero deseo que esta Navidad te regale muchísimas razones para sonreír, sueños por cumplir y personas que hagan tus días más bonitos.'
    }
  };

  const EXTRA_SURPRISE = {
    title: '🎁 Otra sorpresa más',
    text: 'Si llegaste hasta aquí es porque sí revisaste cada rincón. Gracias por curiosear todo este detallito, Jhoselyn — ¡que el próximo año venga cargado de risas!'
  };

  const $ = (id) => document.getElementById(id);
  const snowman = $('snowman'), inflateCountEl = $('inflate-count'), burstEl = $('xmas-burst');
  const btnEnterGlobe = $('btn-enter-globe'), btnMusic = $('btn-music'), btnSecret = $('btn-secret');
  const inflateScreen = $('inflate-screen'), globeScreen = $('globe-screen'), secretScreen = $('secret-screen'), farewellScreen = $('farewell-screen');
  const snowGlobe = $('snow-globe'), ballsLayer = $('balls-layer'), stickerTray = $('sticker-tray'), stickerLayer = $('sticker-layer');
  const btnClearStickers = $('btn-clear-stickers'), statusEl = $('constellation-status');
  const modal = $('modal'), modalTitle = $('modal-title'), modalBody = $('modal-body'), modalClose = $('modal-close');
  const musicBox = $('music-box'), wishBox = $('wish-box'), wishInput = $('wish-input'), wishSave = $('wish-save'), wishSaved = $('wish-saved');
  const btnSecretReturn = $('btn-secret-return'), btnExtraSurprise = $('btn-extra-surprise'), btnBackGlobe = $('btn-back-globe'), btnFarewellGlobe = $('btn-farewell-globe');

  let topZ = 50;
  let activeDragEl = null;
  let currentBall = null;

  function showScreen(target) {
    [inflateScreen, globeScreen, secretScreen, farewellScreen].forEach((sec) => {
      sec.classList.toggle('hidden', sec !== target);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateStatus() {
    statusEl.innerHTML = `<strong>Un detalle navideño · ${discovered.size} de 5 descubiertos</strong> 🎄`;
  }

  function stopBallMusicAndRestoreMain() {
    ballAudio.pause();
    ballAudio.currentTime = 0;
    activeBallTrack = null;
    if (musicEnabled) mainAudio.play().catch(() => {});
  }

  function openMessageModal(title, text) {
    currentBall = null;
    modalTitle.textContent = title;
    modalBody.textContent = text;
    wishBox.classList.add('hidden');
    musicBox.classList.add('hidden');
    modal.classList.remove('hidden');
  }

  btnMusic.addEventListener('click', () => {
    musicEnabled = !musicEnabled;
    btnMusic.textContent = musicEnabled ? 'Música: ON' : 'Música: OFF';
    if (musicEnabled) {
      if (!activeBallTrack) mainAudio.play().catch(() => {});
      else ballAudio.play().catch(() => {});
    } else {
      mainAudio.pause();
      ballAudio.pause();
    }
  });

  btnSecret.addEventListener('click', () => {
    modal.classList.add('hidden');
    showScreen(secretScreen);
  });

  btnSecretReturn.addEventListener('click', () => {
    modal.classList.add('hidden');
    showScreen(farewellScreen);
  });

  btnExtraSurprise.addEventListener('click', () => {
    openMessageModal(EXTRA_SURPRISE.title, EXTRA_SURPRISE.text);
  });

  btnBackGlobe.addEventListener('click', () => {
    renderBalls();
    renderTray();
    showScreen(globeScreen);
  });

  btnFarewellGlobe.addEventListener('click', () => {
    renderBalls();
    renderTray();
    showScreen(globeScreen);
  });

  $('secret-reindeer').addEventListener('click', () => openMessageModal(SECRET_DOLLS.reindeer.title, SECRET_DOLLS.reindeer.text));
  $('secret-santa').addEventListener('click', () => openMessageModal(SECRET_DOLLS.santa.title, SECRET_DOLLS.santa.text));
  $('secret-donkey').addEventListener('click', () => openMessageModal(SECRET_DOLLS.donkey.title, SECRET_DOLLS.donkey.text));

  snowman.addEventListener('click', () => {
    if (musicEnabled && mainAudio.paused && ballAudio.paused) mainAudio.play().catch(() => {});
    inflateCount += 1;
    inflateCountEl.textContent = inflateCount;
    snowman.style.transform = `scale(${1 + inflateCount * 0.12})`;
    if (inflateCount >= MAX_INFLATE) burstEl.classList.remove('hidden');
  });

  btnEnterGlobe.addEventListener('click', () => {
    burstEl.classList.add('hidden');
    showScreen(globeScreen);
    if (musicEnabled && !activeBallTrack) mainAudio.play().catch(() => {});
    updateStatus();
    renderBalls();
    renderTray();
  });

  function renderBalls() {
    ballsLayer.innerHTML = '';
    ballsData.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'snow-ball';
      btn.style.left = `${b.x}%`;
      btn.style.top = `${b.y}%`;
      btn.title = b.title;
      btn.addEventListener('click', () => openBall(b));
      ballsLayer.appendChild(btn);
    });
  }

  function renderMusicBox() {
    musicBox.innerHTML = '';

    const note = document.createElement('p');
    note.className = 'track-quote';
    note.textContent = activeBallTrack
      ? `♪ ${activeBallTrack.title}: “${activeBallTrack.message}”`
      : `♪ ${MAIN_TRACK.message}`;
    musicBox.appendChild(note);

    BALL_TRACKS.forEach((track) => {
      const row = document.createElement('div');
      row.className = 'music-row';

      const info = document.createElement('div');
      info.className = 'music-meta';

      const label = document.createElement('strong');
      label.textContent = track.title;

      const caption = document.createElement('small');
      caption.textContent = track.message;

      info.append(label, caption);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-festive';
      const isPlaying = !ballAudio.paused && activeBallTrack?.src === track.src;
      btn.textContent = isPlaying ? 'Pausar' : 'Escuchar';

      btn.addEventListener('click', () => {
        if (isPlaying) {
          stopBallMusicAndRestoreMain();
        } else {
          mainAudio.pause();
          activeBallTrack = track;
          ballAudio.src = track.src;
          ballAudio.currentTime = 0;
          ballAudio.play().catch(() => {});
        }
        renderMusicBox();
      });

      row.append(info, btn);
      musicBox.appendChild(row);
    });
  }

  function openBall(ball) {
    currentBall = ball;
    discovered.add(ball.id);
    updateStatus();
    modalTitle.textContent = ball.title;
    modalBody.textContent = ball.text;
    wishBox.classList.toggle('hidden', !ball.isWish);
    musicBox.classList.toggle('hidden', !ball.isMusic);

    if (ball.isWish) {
      const saved = localStorage.getItem('esfera_jhos_wish') || '';
      wishInput.value = saved;
      wishSaved.textContent = saved ? `Guardado: "${saved}"` : '';
    } else if (ball.isMusic) {
      renderMusicBox();
    }
    modal.classList.remove('hidden');
  }

  wishSave.addEventListener('click', () => {
    const val = wishInput.value.trim();
    localStorage.setItem('esfera_jhos_wish', val);
    wishSaved.textContent = val ? `Guardado: "${val}"` : 'Deseo borrado.';
  });

  modalClose.addEventListener('click', () => {
    modal.classList.add('hidden');
    currentBall = null;
    if (activeBallTrack) stopBallMusicAndRestoreMain();
  });

  function attachDrag(el) {
    el.draggable = false;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      activeDragEl = el;
      topZ += 1;
      el.style.zIndex = String(topZ);
    });
  }

  window.addEventListener('pointermove', (e) => {
    if (!activeDragEl) return;
    const rect = snowGlobe.getBoundingClientRect();
    const xPct = Math.max(14, Math.min(86, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(14, Math.min(86, ((e.clientY - rect.top) / rect.height) * 100));
    activeDragEl.style.left = `${xPct}%`;
    activeDragEl.style.top = `${yPct}%`;
  });

  const endDrag = () => { activeDragEl = null; };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  function placeSticker(st, xPct = null, yPct = null) {
    const rx = xPct ?? (24 + Math.random() * 52);
    const ry = yPct ?? (26 + Math.random() * 44);
    const el = st.src ? document.createElement('img') : document.createElement('span');
    el.className = 'placed-sticker';
    if (st.src) {
      el.src = st.src;
      el.alt = st.alt;
      el.addEventListener('error', () => {
        const span = document.createElement('span');
        span.className = 'placed-sticker';
        span.style.cssText = `left:${el.style.left};top:${el.style.top};z-index:${el.style.zIndex};display:grid;place-items:center;font-size:2rem;`;
        span.textContent = st.fallback;
        attachDrag(span);
        el.replaceWith(span);
      });
    } else {
      el.style.cssText = 'display:grid;place-items:center;font-size:2rem;';
      el.textContent = st.fallback;
    }
    topZ += 1;
    el.style.zIndex = String(topZ);
    el.style.left = `${rx}%`;
    el.style.top = `${ry}%`;
    attachDrag(el);
    stickerLayer.appendChild(el);
  }

  function renderTray() {
    stickerTray.innerHTML = '';
    catalogoStickers.forEach((st) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'tray-item';
      item.title = st.alt;
      if (st.src) {
        const img = document.createElement('img');
        img.src = st.src;
        img.alt = st.alt;
        img.addEventListener('error', () => img.replaceWith(document.createTextNode(st.fallback)));
        item.appendChild(img);
      } else {
        item.textContent = st.fallback;
      }
      item.addEventListener('click', () => placeSticker(st));
      stickerTray.appendChild(item);
    });
  }

  btnClearStickers.addEventListener('click', () => {
    stickerLayer.innerHTML = '';
    topZ = 50;
  });

  const canvas = $('snow-canvas'), ctx = canvas.getContext('2d');
  let flakes = [];
  const resizeSnow = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    flakes = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.5,
      s: 0.6 + Math.random() * 1.4
    }));
  };
  resizeSnow();
  window.addEventListener('resize', resizeSnow);
  const tickSnow = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    flakes.forEach((f) => {
      f.y += f.s;
      if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(tickSnow);
  };
  tickSnow();
})();
