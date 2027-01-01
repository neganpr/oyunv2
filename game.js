// Nur Bahçesi — 3 yaş için sade, neşeli ve eğitici İslami mini oyunlar
(function () {
  const S = window.SoundEngine;
  const I = window.ICONS;

  // ==================== DATA ====================
  const BLESSINGS = [
    { icon: 'apple', label: 'Elma!', phrase: 'Elma! Elhamdülillah!' },
    { icon: 'strawberry', label: 'Çilek!', phrase: 'Çilek! Elhamdülillah!' },
    { icon: 'butterfly', label: 'Kelebek!', phrase: 'Kelebek! Sübhanallah!' },
    { icon: 'cat', label: 'Kedicik!', phrase: 'Minik kedi! Maşallah!' },
    { icon: 'bird', label: 'Kuş!', phrase: 'Cik cik kuş! Sübhanallah!' },
    { icon: 'rainbow', label: 'Gökkuşağı!', phrase: 'Gökkuşağı! Sübhanallah!' },
    { icon: 'rain', label: 'Yağmur!', phrase: 'Bereket yağmuru! Elhamdülillah!' },
    { icon: 'bee', label: 'Arı!', phrase: 'Bal arısı! Sübhanallah!' },
    { icon: 'fish', label: 'Balık!', phrase: 'Minik balık! Maşallah!' },
    { icon: 'honey', label: 'Tatlı Bal!', phrase: 'Bal! Elhamdülillah!' },
    { icon: 'lamb', label: 'Kuzucuk!', phrase: 'Pufidik kuzu! Maşallah!' },
    { icon: 'rose', label: 'Gül!', phrase: 'Güzel gül! Maşallah!' },
    { icon: 'crescent', label: 'Hilal!', phrase: 'Parlak hilal! Sübhanallah!' },
    { icon: 'tulip', label: 'Lale!', phrase: 'Güzel lale! Maşallah!' },
    { icon: 'dove', label: 'Güvercin!', phrase: 'Minik kuş! Maşallah!' }
  ];

  const GOOD_PHRASES = [
    {
      title: 'Yemeğe başlarken...',
      icon: 'meal',
      doneIcon: 'meal',
      phrase: 'Bismillah!',
      speakPrompt: 'Yemek yiyoruz! Dokun ve söyleyelim.',
      speakDone: 'Bismillah! Afiyet olsun!'
    },
    {
      title: 'Yemek bitince...',
      icon: 'plateClean',
      doneIcon: 'heart',
      phrase: 'Elhamdülillah!',
      speakPrompt: 'Tabak tertemiz! Dokun bakalım.',
      speakDone: 'Elhamdülillah! Çok teşekkür ederiz!'
    },
    {
      title: 'Su içerken...',
      icon: 'water',
      doneIcon: 'water',
      phrase: 'Bismillah! Elhamdülillah!',
      speakPrompt: 'Buz gibi su! Dokun ve içelim.',
      speakDone: 'Bismillah! Elhamdülillah!'
    },
    {
      title: 'Eve girerken...',
      icon: 'door',
      doneIcon: 'lantern',
      phrase: 'Selamün Aleyküm!',
      speakPrompt: 'Eve geldik! Kapıya dokunalım.',
      speakDone: 'Selamün Aleyküm!'
    },
    {
      title: 'Güzel bir şey görünce...',
      icon: 'rainbow',
      doneIcon: 'rose',
      phrase: 'Maşallah!',
      speakPrompt: 'Ne kadar güzel! Dokun bakalım.',
      speakDone: 'Maşallah! Ne kadar güzel!'
    },
    {
      title: 'Hapşırınca...',
      icon: 'sneeze',
      doneIcon: 'cat',
      phrase: 'Elhamdülillah!',
      speakPrompt: 'Hapşu! Kediciğe dokunalım.',
      speakDone: 'Elhamdülillah! Çok yaşa!'
    },
    {
      title: 'Uyku zamanı...',
      icon: 'sleep',
      doneIcon: 'crescent',
      phrase: 'İyi geceler, Bismillah!',
      speakPrompt: 'Uyku vakti geldi! Ay dedeye dokun.',
      speakDone: 'Bismillah! Tatlı rüyalar!'
    }
  ];

  const MATCH_THEMES = [
    {
      name: 'Gökyüzü',
      items: [
        { icon: 'crescent', name: 'Hilal' },
        { icon: 'starPlain', name: 'Yıldız' },
        { icon: 'lantern', name: 'Kandil' }
      ]
    },
    {
      name: 'Cami ve Gül',
      items: [
        { icon: 'mosque', name: 'Cami' },
        { icon: 'rose', name: 'Gül' },
        { icon: 'tesbih', name: 'Tesbih' }
      ]
    },
    {
      name: 'Doğa',
      items: [
        { icon: 'butterfly', name: 'Kelebek' },
        { icon: 'apple', name: 'Elma' },
        { icon: 'bird', name: 'Kuş' }
      ]
    },
    {
      name: 'Bahçe',
      items: [
        { icon: 'tulip', name: 'Lale' },
        { icon: 'rainbow', name: 'Gökkuşağı' },
        { icon: 'lamb', name: 'Kuzu' }
      ]
    }
  ];

  const DHIKR_MODES = {
    subhanallah: { label: 'Sübhanallah', theme: 'blue', glow: 'rgba(100, 181, 246, 0.45)' },
    elhamdulillah: { label: 'Elhamdülillah', theme: 'green', glow: 'rgba(106, 211, 157, 0.45)' },
    allahuekber: { label: 'Allahu Ekber', theme: 'gold', glow: 'rgba(255, 209, 102, 0.52)' }
  };

  const CELEBRATE_WORDS = [
    { title: 'Aferin!', sub: 'Maşallah sana!' },
    { title: 'Harika!', sub: 'Elhamdülillah!' },
    { title: 'Yaşasın!', sub: 'Çok güzel oynadın!' },
    { title: 'Süpersin!', sub: 'Bir altın yıldız daha!' }
  ];

  // ==================== STATE ====================
  let currentGame = 'home';
  let roundToken = 0;
  let stars = parseInt(localStorage.getItem('nur-stars') || '0', 10) || 0;
  let matchThemeIdx = 0;

  const state = {
    nimet: { count: 0, target: 5, occupiedSlots: new Set(), busy: false, deck: [], cursor: 0 },
    sozler: { deck: [], index: 0, answered: false },
    match: { items: [], matched: 0, selectedEl: null, dragEl: null, dragOffsetX: 0, dragOffsetY: 0, originRect: null, moved: false },
    tesbih: { mode: 'subhanallah', count: 0, target: 5, busy: false }
  };

  // ==================== DOM HELPERS ====================
  const $ = (id) => document.getElementById(id);

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function popBubbleText(elId, textId, message) {
    const bubble = $(elId);
    const txt = $(textId);
    if (!txt) return;
    txt.textContent = message;
    if (bubble) {
      bubble.classList.remove('pop');
      void bubble.offsetWidth;
      bubble.classList.add('pop');
    }
  }

  function renderProgressDots(containerId, filled, total) {
    const wrap = $(containerId);
    if (!wrap) return;
    wrap.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.className = 'p-dot' + (i < filled ? ' filled' : '');
      wrap.appendChild(dot);
    }
  }

  // ==================== PARTICLE FX CANVAS ====================
  const canvas = $('fx-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const FX_COLORS = ['#FFD166', '#FF8FA9', '#6AD39D', '#7CC6F5', '#B59CF7', '#FFAD60', '#FFF199'];

  function spawnBurst(x, y, count = 18, mode = 'sparkle') {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 2.6 + Math.random() * 5.6;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (mode === 'confetti' ? 3.5 : 1.5),
        size: 7 + Math.random() * 8,
        color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
        life: 1,
        decay: 0.018 + Math.random() * 0.016,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        shape: Math.random() < 0.55 ? 'star' : (Math.random() < 0.5 ? 'circle' : 'heart')
      });
    }
    if (!rafId) loopParticles();
  }

  function spawnScreenCelebration() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.42;
    spawnBurst(cx, cy, 34, 'confetti');
    setTimeout(() => spawnBurst(cx * 0.5, cy * 0.85, 20, 'confetti'), 220);
    setTimeout(() => spawnBurst(cx * 1.5, cy * 0.85, 20, 'confetti'), 380);
  }

  function drawStar(x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const b = a + Math.PI / 5;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(b) * r * 0.45, Math.sin(b) * r * 0.45);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, r * 0.35);
    ctx.bezierCurveTo(-r, -r * 0.4, -r * 0.5, -r * 1.0, 0, -r * 0.25);
    ctx.bezierCurveTo(r * 0.5, -r * 1.0, r, -r * 0.4, 0, r * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function loopParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.life -= p.decay;

      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      if (p.shape === 'star') drawStar(p.x, p.y, p.size, p.rot);
      else if (p.shape === 'heart') drawHeart(p.x, p.y, p.size * 0.85);
      else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (particles.length > 0) {
      rafId = requestAnimationFrame(loopParticles);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // ==================== REWARDS & CELEBRATION ====================
  function updateStarUI() {
    $('star-count').textContent = String(stars);
  }

  function addStar() {
    stars += 1;
    localStorage.setItem('nur-stars', String(stars));
    updateStarUI();
  }

  function showCelebration(customSub) {
    addStar();
    const myToken = roundToken;
    const pick = CELEBRATE_WORDS[Math.floor(Math.random() * CELEBRATE_WORDS.length)];
    $('celebration-title').textContent = pick.title;
    $('celebration-sub').textContent = customSub || pick.sub;
    $('celebration-star').innerHTML = I.star;
    $('celebration-overlay').classList.remove('hidden');
    S.playCelebrate();
    spawnScreenCelebration();
    setTimeout(() => {
      if (myToken !== roundToken) return;
      S.speak(`${pick.title} ${customSub || pick.sub}`);
    }, 260);
  }

  function hideCelebration() {
    $('celebration-overlay').classList.add('hidden');
  }

  // ==================== NAVIGATION ====================
  const HEADER_INFO = {
    home: { text: 'Nur Bahçesi', icon: 'crescent' },
    giydirme: { text: 'Giydirme', icon: 'tulip' },
    nimetler: { text: 'Nimetler', icon: 'apple' },
    sozler: { text: 'Güzel Sözler', icon: 'heart' },
    eslestirme: { text: 'Eşleştirme', icon: 'starPlain' },
    tesbih: { text: 'Işıklı Tesbih', icon: 'tesbih' }
  };

  function showScreen(name) {
    S.unlock();
    hideCelebration();
    roundToken++;
    currentGame = name;

    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    const target = $(`screen-${name}`);
    if (target) target.classList.add('active');

    const info = HEADER_INFO[name] || HEADER_INFO.home;
    $('header-text').textContent = info.text;
    $('header-badge').innerHTML = I[info.icon] || I.crescent;

    if (name === 'home') {
      $('btn-home').classList.add('hidden');
      updateStarUI();
      if (window.DressupGame && $('card-art-giydirme')) {
        $('card-art-giydirme').innerHTML = window.DressupGame.getPreviewSVG();
      }
    } else {
      $('btn-home').classList.remove('hidden');
    }

    if (name === 'giydirme' && window.DressupGame) window.DressupGame.start();
    if (name === 'nimetler') startNimetler();
    if (name === 'sozler') startSozler();
    if (name === 'eslestirme') startEslestirme();
    if (name === 'tesbih') startTesbih();
  }

  // ==================== GAME 1: NİMETLER ====================
  // Fixed friendly positions so bubbles never overlap off-screen
  const BUBBLE_SLOTS = [
    { left: '8%', top: '8%' },
    { left: '54%', top: '6%' },
    { left: '31%', top: '36%' },
    { left: '10%', top: '52%' },
    { left: '56%', top: '50%' }
  ];

  function startNimetler() {
    state.nimet = { count: 0, target: 5, occupiedSlots: new Set(), busy: false, deck: shuffle(BLESSINGS), cursor: 0 };
    renderProgressDots('nimet-dots', 0, state.nimet.target);
    popBubbleText('nimet-bubble', 'nimet-bubble-text', 'Parlayan nimetlere dokun!');
    $('nimet-bloom').classList.remove('show');
    $('nimet-bloom').innerHTML = I.rainbowFlower;

    const field = $('nimet-field');
    field.innerHTML = '';

    // Spawn 3 big inviting floating bubbles
    [0, 1, 2].forEach((slotIdx) => spawnBlessingBubble(slotIdx));
    S.speak('Hadi parlayan nimetlere dokunalım!');
  }

  function pickFreeSlot(excludeIdx) {
    const free = [];
    for (let i = 0; i < BUBBLE_SLOTS.length; i++) {
      if (!state.nimet.occupiedSlots.has(i) && i !== excludeIdx) free.push(i);
    }
    if (!free.length) return excludeIdx;
    return free[Math.floor(Math.random() * free.length)];
  }

  function spawnBlessingBubble(slotIdx) {
    if (state.nimet.count >= state.nimet.target) return;
    if (state.nimet.occupiedSlots.has(slotIdx)) return;
    state.nimet.occupiedSlots.add(slotIdx);

    const myToken = roundToken;
    const item = state.nimet.deck[state.nimet.cursor % state.nimet.deck.length];
    state.nimet.cursor++;

    const field = $('nimet-field');
    const slot = BUBBLE_SLOTS[slotIdx];
    const btn = document.createElement('button');
    btn.className = 'blessing-bubble';
    btn.style.left = slot.left;
    btn.style.top = slot.top;
    btn.style.animationDelay = `${Math.random() * 1.6}s`;
    btn.innerHTML = I[item.icon] || I.apple;
    btn.setAttribute('aria-label', item.label);

    btn.addEventListener('click', () => {
      if (state.nimet.busy || btn.classList.contains('popping')) return;
      S.playPop();
      const rect = btn.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);

      btn.classList.add('popping');
      state.nimet.count++;
      renderProgressDots('nimet-dots', state.nimet.count, state.nimet.target);
      popBubbleText('nimet-bubble', 'nimet-bubble-text', item.phrase);
      S.speak(item.phrase);

      setTimeout(() => {
        if (myToken !== roundToken) return;
        btn.remove();
        state.nimet.occupiedSlots.delete(slotIdx);
        if (state.nimet.count >= state.nimet.target) {
          state.nimet.busy = true;
          $('nimet-field').innerHTML = '';
          $('nimet-bloom').classList.add('show');
          const br = $('nimet-stage').getBoundingClientRect();
          spawnBurst(br.left + br.width / 2, br.top + br.height / 2, 28, 'confetti');
          setTimeout(() => {
            if (myToken !== roundToken) return;
            showCelebration('Elhamdülillah!');
          }, 950);
        } else if (state.nimet.occupiedSlots.size < 3 && state.nimet.count + state.nimet.occupiedSlots.size < state.nimet.target) {
          spawnBlessingBubble(pickFreeSlot(slotIdx));
        }
      }, 390);
    });

    field.appendChild(btn);
  }

  // ==================== GAME 2: GÜZEL SÖZLER ====================
  function startSozler() {
    state.sozler.deck = shuffle(GOOD_PHRASES).slice(0, 4);
    state.sozler.index = 0;
    loadSozCard();
  }

  function loadSozCard() {
    const idx = state.sozler.index;
    const item = state.sozler.deck[idx];
    state.sozler.answered = false;

    renderProgressDots('sozler-dots', idx, state.sozler.deck.length);
    popBubbleText('sozler-bubble', 'sozler-bubble-text', 'Parlayan daireye dokun!');
    $('soz-scene-title').textContent = item.title;
    $('soz-art').innerHTML = I[item.icon] || I.heart;
    $('soz-target').classList.remove('done');
    $('soz-phrase').textContent = '• • •';
    $('soz-phrase').classList.remove('revealed');
    $('soz-next-btn').classList.add('hidden');

    S.speak(item.speakPrompt);
  }

  function onSozTargetTap() {
    const item = state.sozler.deck[state.sozler.index];
    if (!item) return;

    const btn = $('soz-target');
    const rect = btn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
    S.playMatch();

    if (!state.sozler.answered) {
      state.sozler.answered = true;
      btn.classList.add('done');
      $('soz-art').innerHTML = I[item.doneIcon] || I[item.icon];
      $('soz-phrase').textContent = item.phrase;
      $('soz-phrase').classList.add('revealed');
      popBubbleText('sozler-bubble', 'sozler-bubble-text', item.phrase);
      renderProgressDots('sozler-dots', state.sozler.index + 1, state.sozler.deck.length);
      $('soz-next-btn').classList.remove('hidden');
    }
    S.speak(item.speakDone);
  }

  function onSozNext() {
    S.playTap();
    state.sozler.index++;
    if (state.sozler.index >= state.sozler.deck.length) {
      showCelebration('Maşallah, çok naziksin!');
    } else {
      loadSozCard();
    }
  }

  // ==================== GAME 3: EŞLEŞTİRME ====================
  function startEslestirme() {
    const theme = MATCH_THEMES[matchThemeIdx % MATCH_THEMES.length];
    matchThemeIdx++;
    state.match.items = theme.items;
    state.match.matched = 0;
    state.match.selectedEl = null;

    renderProgressDots('match-dots', 0, theme.items.length);
    popBubbleText('match-bubble', 'match-bubble-text', `${theme.name}: Aynı yere koyalım!`);
    S.speak('Hadi aynı şekli bulup yerine koyalım!');

    const slotsEl = $('match-slots');
    const trayEl = $('match-tray');
    slotsEl.innerHTML = '';
    trayEl.innerHTML = '';

    // Slots in order
    theme.items.forEach((item) => {
      const slot = document.createElement('div');
      slot.className = 'match-slot';
      slot.dataset.icon = item.icon;
      slot.dataset.name = item.name;
      slot.innerHTML = I[item.icon] || I.starPlain;
      slot.addEventListener('click', () => handleSlotTap(slot));
      slotsEl.appendChild(slot);
    });

    // Tray pieces shuffled
    shuffle(theme.items).forEach((item) => {
      const piece = document.createElement('div');
      piece.className = 'match-piece';
      piece.dataset.icon = item.icon;
      piece.dataset.name = item.name;
      piece.innerHTML = I[item.icon] || I.starPlain;
      attachPieceInteractions(piece);
      trayEl.appendChild(piece);
    });
  }

  function completeMatch(piece, slot) {
    if (slot.classList.contains('matched')) return;
    slot.classList.add('matched');
    slot.classList.remove('highlight');
    piece.classList.remove('selected', 'dragging');
    piece.style.left = '';
    piece.style.top = '';
    piece.style.width = '';
    piece.style.height = '';
    piece.classList.add('placed');
    state.match.selectedEl = null;

    state.match.matched++;
    renderProgressDots('match-dots', state.match.matched, state.match.items.length);

    const sr = slot.getBoundingClientRect();
    spawnBurst(sr.left + sr.width / 2, sr.top + sr.height / 2, 22);
    S.playMatch();
    const label = slot.dataset.name;
    popBubbleText('match-bubble', 'match-bubble-text', `${label}! Maşallah!`);
    S.speak(`${label}! Maşallah!`);

    if (state.match.matched >= state.match.items.length) {
      const myToken = roundToken;
      setTimeout(() => {
        if (myToken !== roundToken) return;
        showCelebration('Hepsini eşleştirdin!');
      }, 720);
    }
  }

  function nudgeSlot(slot) {
    S.playGentleNudge();
    slot.classList.remove('wiggle');
    void slot.offsetWidth;
    slot.classList.add('wiggle');
    popBubbleText('match-bubble', 'match-bubble-text', 'Başka yere bakalım!');
  }

  function handleSlotTap(slot) {
    if (slot.classList.contains('matched')) return;
    const selected = state.match.selectedEl;
    if (!selected) {
      S.playTap();
      slot.classList.remove('wiggle');
      void slot.offsetWidth;
      slot.classList.add('wiggle');
      return;
    }
    if (selected.dataset.icon === slot.dataset.icon) {
      completeMatch(selected, slot);
    } else {
      nudgeSlot(slot);
    }
  }

  function attachPieceInteractions(piece) {
    let startX = 0;
    let startY = 0;
    let activePointerId = null;

    piece.addEventListener('pointerdown', (e) => {
      if (piece.classList.contains('placed')) return;
      e.preventDefault();
      S.unlock();
      activePointerId = e.pointerId;
      piece.setPointerCapture(e.pointerId);

      startX = e.clientX;
      startY = e.clientY;
      state.match.moved = false;
      state.match.originRect = piece.getBoundingClientRect();
      state.match.dragOffsetX = e.clientX - state.match.originRect.left;
      state.match.dragOffsetY = e.clientY - state.match.originRect.top;
      state.match.dragEl = piece;
    });

    piece.addEventListener('pointermove', (e) => {
      if (activePointerId !== e.pointerId || state.match.dragEl !== piece) return;
      const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (dist > 8) {
        if (!state.match.moved) {
          state.match.moved = true;
          const r = state.match.originRect;
          piece.style.width = `${r.width}px`;
          piece.style.height = `${r.height}px`;
          piece.classList.add('dragging');
        }
        piece.style.left = `${e.clientX - state.match.dragOffsetX}px`;
        piece.style.top = `${e.clientY - state.match.dragOffsetY}px`;

        // Soft highlight hovered slot
        document.querySelectorAll('.match-slot:not(.matched)').forEach((slot) => {
          const sr = slot.getBoundingClientRect();
          const hit = Math.hypot(e.clientX - (sr.left + sr.width / 2), e.clientY - (sr.top + sr.height / 2)) < 68;
          slot.classList.toggle('highlight', hit);
        });
      }
    });

    const endDrag = (e) => {
      if (activePointerId !== e.pointerId) return;
      activePointerId = null;
      document.querySelectorAll('.match-slot').forEach((s) => s.classList.remove('highlight'));

      if (state.match.moved) {
        // Forgiving magnetic drop check
        let hitSlot = null;
        let bestDist = 82;
        document.querySelectorAll('.match-slot:not(.matched)').forEach((slot) => {
          const sr = slot.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (sr.left + sr.width / 2), e.clientY - (sr.top + sr.height / 2));
          if (d < bestDist) {
            bestDist = d;
            hitSlot = slot;
          }
        });

        piece.classList.remove('dragging');
        piece.style.left = '';
        piece.style.top = '';
        piece.style.width = '';
        piece.style.height = '';

        if (hitSlot && hitSlot.dataset.icon === piece.dataset.icon) {
          completeMatch(piece, hitSlot);
        } else if (hitSlot) {
          nudgeSlot(hitSlot);
        }
      } else {
        // Simple tap-to-select (also effortless for 3-year-olds!)
        S.playTap();
        const prev = state.match.selectedEl;
        if (prev === piece) {
          piece.classList.remove('selected');
          state.match.selectedEl = null;
        } else {
          if (prev) prev.classList.remove('selected');
          piece.classList.add('selected');
          state.match.selectedEl = piece;
          S.speak(piece.dataset.name);
        }
      }
      state.match.dragEl = null;
    };

    piece.addEventListener('pointerup', endDrag);
    piece.addEventListener('pointercancel', endDrag);
  }

  // ==================== GAME 4: IŞIKLI TESBİH ====================
  function startTesbih() {
    state.tesbih.count = 0;
    state.tesbih.busy = false;
    $('tesbih-lantern').innerHTML = I.lantern;
    $('tesbih-sky-glow').style.transform = 'translateX(-50%) scale(1)';
    renderTesbihBeads();
    applyDhikrTheme();
  }

  function applyDhikrTheme() {
    const mode = DHIKR_MODES[state.tesbih.mode] || DHIKR_MODES.subhanallah;
    $('tesbih-phrase').textContent = mode.label;
    $('tesbih-counter').textContent = `${state.tesbih.count} / ${state.tesbih.target}`;
    $('tesbih-sky-glow').style.background = `radial-gradient(circle, ${mode.glow} 0%, rgba(255,224,130,0) 70%)`;

    document.querySelectorAll('.mode-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.dhikr === state.tesbih.mode);
    });

    document.querySelectorAll('.bead').forEach((bead, i) => {
      bead.classList.remove('lit', 'theme-blue', 'theme-green', 'theme-gold');
      if (i < state.tesbih.count) {
        bead.classList.add('lit', `theme-${mode.theme}`);
      }
    });
  }

  function renderTesbihBeads() {
    const arc = $('bead-arc');
    arc.innerHTML = '';
    for (let i = 0; i < state.tesbih.target; i++) {
      const bead = document.createElement('div');
      bead.className = 'bead';
      arc.appendChild(bead);
    }
  }

  function onDhikrTap() {
    if (state.tesbih.busy) return;
    const mode = DHIKR_MODES[state.tesbih.mode];
    const btn = $('tap-dhikr-btn');
    const r = btn.getBoundingClientRect();

    S.playBead(state.tesbih.count);
    spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 14);

    state.tesbih.count++;
    applyDhikrTheme();

    // Grow lantern sky glow gently & bounce lantern
    const glowScale = 1 + state.tesbih.count * 0.14;
    $('tesbih-sky-glow').style.transform = `translateX(-50%) scale(${glowScale})`;
    const lantern = $('tesbih-lantern');
    lantern.classList.remove('lantern-pop');
    void lantern.offsetWidth;
    lantern.classList.add('lantern-pop');

    S.speak(`${mode.label}!`);

    if (state.tesbih.count >= state.tesbih.target) {
      state.tesbih.busy = true;
      const myToken = roundToken;
      setTimeout(() => {
        if (myToken !== roundToken) return;
        showCelebration(`${mode.label}! Aferin!`);
        state.tesbih.busy = false;
      }, 650);
    }
  }

  // ==================== INIT & EVENT BINDING ====================
  function hydrateIcons() {
    $('home-icon').innerHTML = I.home;
    $('parent-icon').innerHTML = I.parent;
    $('home-crescent').innerHTML = I.crescent;
    $('header-badge').innerHTML = I.crescent;

    $('card-art-nimetler').innerHTML = I.rainbow;
    $('card-art-sozler').innerHTML = I.heart;
    $('card-art-eslestirme').innerHTML = I.mosque;
    $('card-art-tesbih').innerHTML = I.tesbih;
    if (window.DressupGame && $('card-art-giydirme')) {
      $('card-art-giydirme').innerHTML = window.DressupGame.getPreviewSVG();
    }
    $('jar-art').innerHTML = I.jar;

    $('tulip-1').innerHTML = I.tulip;
    $('tulip-2').innerHTML = I.tulip;
    $('tulip-3').innerHTML = I.tulip;

    updateSoundIcon();
    updateStarUI();
  }

  function updateSoundIcon() {
    const btn = $('btn-sound');
    $('sound-icon').innerHTML = S.muted ? I.soundOff : I.soundOn;
    btn.classList.toggle('muted', S.muted);
  }

  function bindEvents() {
    // Unlock audio on very first user gesture anywhere
    const unlockOnce = () => {
      S.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });

    // Home navigation
    $('btn-home').addEventListener('click', () => {
      S.playTap();
      showScreen('home');
    });

    // Sound toggle
    $('btn-sound').addEventListener('click', () => {
      S.toggleMute();
      updateSoundIcon();
      if (!S.muted) {
        S.playMatch();
        S.speak('Ses açıldı!');
      }
    });

    // Game launcher cards
    document.querySelectorAll('.game-card').forEach((card) => {
      card.addEventListener('click', () => {
        S.playTap();
        const game = card.dataset.game;
        showScreen(game);
      });
    });

    // Star jar tap delight
    $('star-jar-btn').addEventListener('click', () => {
      const jar = $('star-jar-btn');
      jar.classList.remove('shake');
      void jar.offsetWidth;
      jar.classList.add('shake');
      const r = jar.getBoundingClientRect();
      spawnBurst(r.left + r.width * 0.25, r.top + r.height / 2, 16);
      S.playJarClink();
      if (stars === 0) {
        S.speak('Hadi oyun oynayıp yıldız toplayalım!');
      } else {
        S.speak(`Maşallah! ${stars} tane altın yıldızın var!`);
      }
    });

    // Game 2 controls
    $('soz-target').addEventListener('click', onSozTargetTap);
    $('soz-next-btn').addEventListener('click', onSozNext);

    // Game 4 controls
    $('tap-dhikr-btn').addEventListener('click', onDhikrTap);
    document.querySelectorAll('.mode-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        S.playTap();
        state.tesbih.mode = chip.dataset.dhikr;
        state.tesbih.count = 0;
        state.tesbih.busy = false;
        $('tesbih-sky-glow').style.transform = 'translateX(-50%) scale(1)';
        applyDhikrTheme();
        S.speak(DHIKR_MODES[state.tesbih.mode].label);
      });
    });

    // Celebration buttons
    $('btn-celeb-again').addEventListener('click', () => {
      S.playTap();
      hideCelebration();
      showScreen(currentGame);
    });
    $('btn-celeb-home').addEventListener('click', () => {
      S.playTap();
      hideCelebration();
      showScreen('home');
    });

    // Parent info modal
    $('btn-parent').addEventListener('click', () => {
      S.playTap();
      $('parent-modal').classList.remove('hidden');
    });
    $('parent-close').addEventListener('click', () => {
      S.playTap();
      $('parent-modal').classList.add('hidden');
    });
    $('parent-modal').addEventListener('click', (e) => {
      if (e.target === $('parent-modal')) {
        $('parent-modal').classList.add('hidden');
      }
    });
    $('btn-reset-stars').addEventListener('click', () => {
      stars = 0;
      localStorage.setItem('nur-stars', '0');
      updateStarUI();
      S.playGentleNudge();
    });
    $('btn-replay-sound').addEventListener('click', () => {
      if (S.muted) {
        S.toggleMute();
        updateSoundIcon();
      }
      S.playCelebrate();
      S.speak('Selamün Aleyküm! Nur Bahçesine hoş geldin!');
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // Share sparkle & celebration helpers with DressupGame
  window.nurSpawnBurst = spawnBurst;
  window.nurCelebrate = showCelebration;

  // Boot
  hydrateIcons();
  bindEvents();
  registerSW();
})();
