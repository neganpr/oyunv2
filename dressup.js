// Tesettürlü Kız Giydirme Oyunu — El ve ayak bileklerine kadar tamamen kapalı, 3 yaş için sade ve neşeli
(function () {
  const HIJABS = [
    { id: 'pembe', name: 'Pembe Başörtüsü', main: '#FF9AB2', shade: '#E5718E', light: '#FFC9D6', bone: '#FFF3F6', trim: '#FFD166', brooch: 'pearl' },
    { id: 'nane', name: 'Nane Yeşili Başörtüsü', main: '#7AD8B8', shade: '#4DA98B', light: '#B8F0DC', bone: '#F2FCF8', trim: '#FFFFFF', brooch: 'flower' },
    { id: 'mavi', name: 'Mavi Başörtüsü', main: '#82C8F5', shade: '#529CD0', light: '#C4E6FC', bone: '#F3FAFF', trim: '#FFE88A', brooch: 'star' },
    { id: 'lavanta', name: 'Mor Başörtüsü', main: '#C4AEFA', shade: '#9278D9', light: '#E2D8FD', bone: '#F9F6FF', trim: '#FFD166', brooch: 'flower' },
    { id: 'krem', name: 'Altın Krem Başörtüsü', main: '#FFE5B4', shade: '#DFB672', light: '#FFF4DC', bone: '#FFFDF7', trim: '#F6B93B', brooch: 'bow' },
    { id: 'seftali', name: 'Şeftali Başörtüsü', main: '#FFB59E', shade: '#E08469', light: '#FFDBD0', bone: '#FFF7F4', trim: '#FFF8D6', brooch: 'pearl' }
  ];

  const DRESSES = [
    { id: 'gul', name: 'Gül Bahçesi Elbisesi', main: '#FF8DA8', shade: '#E06080', light: '#FFC2D1', cuff: '#FFF3F6', trim: '#FFD166', belt: '#FFD166', pattern: 'tulip' },
    { id: 'zumrut', name: 'Zümrüt Ferace', main: '#64C7A8', shade: '#3D987D', light: '#A8E6D2', cuff: '#F4FCF9', trim: '#FFE88A', belt: '#FFE88A', pattern: 'scallop' },
    { id: 'gece', name: 'Yıldızlı Elbise', main: '#6279B8', shade: '#43578E', light: '#99ACE0', cuff: '#FFF6DC', trim: '#FFD166', belt: '#FFD166', pattern: 'stars' },
    { id: 'lavanta', name: 'Lavanta Elbisesi', main: '#B69CF7', shade: '#886BD1', light: '#DBD0FC', cuff: '#FFFFFF', trim: '#FFE8A3', belt: '#FF9AB2', pattern: 'dots' },
    { id: 'krem', name: 'Krem Elbise', main: '#FFE4A8', shade: '#DCB05A', light: '#FFF5DA', cuff: '#FFFFFF', trim: '#FF9E8A', belt: '#FF9E8A', pattern: 'tulip' },
    { id: 'mercan', name: 'Şeftali Elbisesi', main: '#FF9E85', shade: '#DF6F54', light: '#FFD0C2', cuff: '#FFF8F4', trim: '#FFF1A6', belt: '#7AD8B8', pattern: 'scallop' }
  ];

  const SHOES = [
    { id: 'krem', name: 'İnci Babet', main: '#FFF5E0', shade: '#D6B982', strap: '#F6B93B' },
    { id: 'pembe', name: 'Pembe Babet', main: '#FF8FA9', shade: '#CC5B78', strap: '#FFD166' },
    { id: 'mavi', name: 'Mavi Babet', main: '#72BFF2', shade: '#3F8EC4', strap: '#FFFFFF' },
    { id: 'yesil', name: 'Yeşil Babet', main: '#69C9A3', shade: '#3B9673', strap: '#FFE88A' },
    { id: 'mor', name: 'Mor Babet', main: '#B296F5', shade: '#7E61C7', strap: '#FFD166' }
  ];

  const EXTRAS = [
    { id: 'none', name: 'Sade', emoji: '✨' },
    { id: 'bouquet', name: 'Gül Buketi', emoji: '🌷' },
    { id: 'bag', name: 'Minik Çanta', emoji: '👜' },
    { id: 'lantern', name: 'Altın Kandil', emoji: '🏮' },
    { id: 'brooch', name: 'Kelebek Broş', emoji: '🦋' }
  ];

  const BACKDROPS = [
    { id: 'bahce', name: 'Gül Bahçesi', swatch: 'linear-gradient(180deg,#C8EEFF 0%,#EAF9F0 65%,#9AD99F 100%)' },
    { id: 'cami', name: 'Cami Avlusu', swatch: 'linear-gradient(180deg,#FFF3D6 0%,#FFE6B8 60%,#72C2A8 100%)' },
    { id: 'gece', name: 'Yıldızlı Gece', swatch: 'linear-gradient(180deg,#253663 0%,#465B8F 65%,#6D5E94 100%)' }
  ];

  const TABS = [
    { id: 'hijab', label: 'Başörtüsü' },
    { id: 'dress', label: 'Elbise' },
    { id: 'shoes', label: 'Ayakkabı' },
    { id: 'extra', label: 'Süs' },
    { id: 'bg', label: 'Sahne' }
  ];

  // Saved outfit in localStorage so her favorite look stays when reopening the app
  let outfit = {
    hijab: 'pembe',
    dress: 'zumrut',
    shoes: 'krem',
    extra: 'bouquet',
    bg: 'bahce'
  };
  let activeTab = 'hijab';

  try {
    const saved = JSON.parse(localStorage.getItem('nur-outfit') || 'null');
    if (saved && typeof saved === 'object') {
      outfit = Object.assign(outfit, saved);
    }
  } catch (e) {}

  function saveOutfit() {
    try {
      localStorage.setItem('nur-outfit', JSON.stringify(outfit));
    } catch (e) {}
  }

  function findById(list, id) {
    return list.find((x) => x.id === id) || list[0];
  }

  // ==================== SVG RENDERING ====================
  function renderBackdropSVG(bgId) {
    if (bgId === 'cami') {
      return `
        <rect width="280" height="390" fill="url(#du-bg-cami)"/>
        <circle cx="222" cy="56" r="30" fill="#FFF3B8" opacity="0.85"/>
        <!-- Soft mosque courtyard arches in background -->
        <path d="M0 290V172c0-32 48-32 48 0v118zM56 290V146c0-44 82-44 82 0v144zM146 290V146c0-44 82-44 82 0v144zM236 290V172c0-32 48-32 48 0v118z" fill="#FFF9EC" opacity="0.58"/>
        <path d="M88 112c0-26 104-26 104 0z" fill="#77C9AF" opacity="0.5"/>
        <rect x="0" y="302" width="280" height="88" fill="#BCE8D3"/>
        <path d="M0 328h280M0 356h280" stroke="#9AD4BA" stroke-width="2" opacity="0.55"/>
      `;
    }
    if (bgId === 'gece') {
      return `
        <rect width="280" height="390" fill="url(#du-bg-gece)"/>
        <circle cx="52" cy="48" r="3" fill="#FFF6C4" opacity="0.9"/>
        <circle cx="96" cy="34" r="2.2" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="176" cy="42" r="2.8" fill="#FFF6C4" opacity="0.9"/>
        <circle cx="238" cy="86" r="2.5" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="34" cy="112" r="2.2" fill="#FFF6C4" opacity="0.75"/>
        <circle cx="246" cy="148" r="2.2" fill="#FFF6C4" opacity="0.7"/>
        <!-- Crescent -->
        <path d="M226 30a24 24 0 1 0 19 34 18 18 0 1 1-19-34z" fill="#FFE88A"/>
        <!-- Soft hanging lanterns -->
        <g opacity="0.88">
          <path d="M44 0v48" stroke="#FFE48A" stroke-width="2"/>
          <rect x="34" y="48" width="20" height="24" rx="8" fill="#FFD166"/>
          <circle cx="44" cy="60" r="6" fill="#FFFCE0"/>
        </g>
        <path d="M0 318Q140 296 280 318v72H0z" fill="#3B4978"/>
      `;
    }
    // Default: bahce (sunny tulip meadow)
    return `
      <rect width="280" height="390" fill="url(#du-bg-bahce)"/>
      <circle cx="228" cy="52" r="28" fill="#FFE88A" opacity="0.9"/>
      <g fill="#FFFFFF" opacity="0.86">
        <ellipse cx="56" cy="56" rx="28" ry="12"/><circle cx="46" cy="46" r="14"/><circle cx="68" cy="48" r="11"/>
        <ellipse cx="196" cy="106" rx="22" ry="10"/><circle cx="188" cy="98" r="10"/><circle cx="204" cy="100" r="8"/>
      </g>
      <path d="M-10 316Q70 282 150 312T290 302v92H-10z" fill="#A6E0A8"/>
      <path d="M-10 338Q120 310 290 334v60H-10z" fill="#82D18F"/>
      <!-- Little meadow tulips -->
      <g transform="translate(36 318)">
        <path d="M0 0v22" stroke="#3D9C5D" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M-8-2c-1-7 4-11 6-11 1 4 2 5 2 5s1-1 2-5c2 0 7 4 6 11-1 6-5 8-8 8s-7-2-8-8z" fill="#FF8FA9"/>
      </g>
      <g transform="translate(242 320)">
        <path d="M0 0v22" stroke="#3D9C5D" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M-8-2c-1-7 4-11 6-11 1 4 2 5 2 5s1-1 2-5c2 0 7 4 6 11-1 6-5 8-8 8s-7-2-8-8z" fill="#FFD166"/>
      </g>
    `;
  }

  function renderDressPattern(dress) {
    if (dress.pattern === 'stars') {
      return `
        <g fill="#FFE88A" opacity="0.88">
          <path d="M108 262l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z"/>
          <path d="M168 278l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z"/>
          <path d="M138 308l2.5 5 5 0.8-3.6 3.5 0.8 5-4.7-2.6-4.7 2.6 0.8-5-3.6-3.5 5-0.8z"/>
          <path d="M98 318l2 4 4.5 0.7-3.2 3 0.7 4.5-4-2.2-4 2.2 0.7-4.5-3.2-3 4.5-0.7z"/>
          <path d="M180 318l2 4 4.5 0.7-3.2 3 0.7 4.5-4-2.2-4 2.2 0.7-4.5-3.2-3 4.5-0.7z"/>
        </g>
      `;
    }
    if (dress.pattern === 'tulip') {
      return `
        <g fill="${dress.trim}" opacity="0.9">
          <path d="M98 326c-4-7 0-12 2-12 1 3 2 4 2 4s1-1 2-4c2 0 6 5 2 12-2 4-6 4-8 0z"/>
          <path d="M138 328c-4-7 0-12 2-12 1 3 2 4 2 4s1-1 2-4c2 0 6 5 2 12-2 4-6 4-8 0z"/>
          <path d="M178 326c-4-7 0-12 2-12 1 3 2 4 2 4s1-1 2-4c2 0 6 5 2 12-2 4-6 4-8 0z"/>
        </g>
      `;
    }
    if (dress.pattern === 'dots') {
      return `
        <g fill="#FFFFFF" opacity="0.65">
          <circle cx="110" cy="264" r="4.2"/>
          <circle cx="168" cy="268" r="4.2"/>
          <circle cx="140" cy="288" r="4.5"/>
          <circle cx="102" cy="306" r="4.2"/>
          <circle cx="176" cy="306" r="4.2"/>
          <circle cx="128" cy="322" r="4"/>
          <circle cx="154" cy="322" r="4"/>
        </g>
      `;
    }
    // Scallop gentle lace trim
    return `
      <path d="M74 334q11 8 22 0t22 0 22 0 22 0 22 0 22 0" fill="none" stroke="${dress.trim}" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  function renderBrooch(hijab, hasButterflyExtra) {
    if (hasButterflyExtra) {
      return `
        <g transform="translate(174 128) rotate(12)">
          <ellipse cx="-6" cy="-3" rx="6.5" ry="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5"/>
          <ellipse cx="6" cy="-3" rx="6.5" ry="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5"/>
          <ellipse cx="-5" cy="4" rx="4.5" ry="4" fill="#FF9AB2" stroke="#FFFFFF" stroke-width="1.5"/>
          <ellipse cx="5" cy="4" rx="4.5" ry="4" fill="#FF9AB2" stroke="#FFFFFF" stroke-width="1.5"/>
          <rect x="-1.8" y="-6" width="3.6" height="12" rx="1.8" fill="#6E4400"/>
        </g>
      `;
    }
    if (hijab.brooch === 'star') {
      return `<path d="M174 120l3 6 6.5 1-4.7 4.5 1.1 6.5-5.9-3.2-5.9 3.2 1.1-6.5-4.7-4.5 6.5-1z" fill="#FFE88A" stroke="#D9900B" stroke-width="1.6"/>`;
    }
    if (hijab.brooch === 'flower') {
      return `
        <g transform="translate(173 128)">
          <circle cx="0" cy="-6" r="5" fill="#FFFFFF"/>
          <circle cx="6" cy="-1" r="5" fill="#FFFFFF"/>
          <circle cx="3.5" cy="5.5" r="5" fill="#FFFFFF"/>
          <circle cx="-3.5" cy="5.5" r="5" fill="#FFFFFF"/>
          <circle cx="-6" cy="-1" r="5" fill="#FFFFFF"/>
          <circle cx="0" cy="0" r="4" fill="#FFD166"/>
        </g>
      `;
    }
    if (hijab.brooch === 'bow') {
      return `
        <g transform="translate(172 130) rotate(10)">
          <path d="M0 0c-9-7-14 0-12 5 2 4 8 2 12-5z" fill="#F6B93B"/>
          <path d="M0 0c9-7 14 0 12 5-2 4-8 2-12-5z" fill="#F6B93B"/>
          <circle cx="0" cy="1" r="3.2" fill="#FFF3C4"/>
        </g>
      `;
    }
    // pearl
    return `<circle cx="140" cy="150" r="4.5" fill="#FFFFFF" stroke="#E0C38A" stroke-width="1.8"/>`;
  }

  function renderExtraItem(extraId) {
    if (extraId === 'bouquet') {
      // Sweet tulip bouquet held neatly by her right hand
      return `
        <g transform="translate(222 254) rotate(8)">
          <path d="M0 10L-8-14M0 10L0-18M0 10L9-12" stroke="#3D9C5D" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-12-14c-1-6 4-9 6-9 1 3 1 4 1 4s1-1 2-4c2 0 5 3 4 9-1 5-4 7-6.5 7s-5.5-2-6.5-7z" fill="#FF85A1"/>
          <path d="M-5-18c-1-6 4-9 6-9 1 3 1 4 1 4s1-1 2-4c2 0 5 3 4 9-1 5-4 7-6.5 7s-5.5-2-6.5-7z" fill="#FFD166"/>
          <path d="M4-14c-1-6 4-9 6-9 1 3 1 4 1 4s1-1 2-4c2 0 5 3 4 9-1 5-4 7-6.5 7s-5.5-2-6.5-7z" fill="#B59CF7"/>
          <path d="M-9 2l9 18 9-18z" fill="#FFF5DE" stroke="#DFB672" stroke-width="2" stroke-linejoin="round"/>
        </g>
      `;
    }
    if (extraId === 'bag') {
      // Cute crossbody bag resting on the dress
      return `
        <g>
          <path d="M168 178Q126 226 98 258" fill="none" stroke="#DFB672" stroke-width="4" stroke-linecap="round"/>
          <rect x="82" y="252" width="38" height="30" rx="10" fill="#FFE8A3" stroke="#C98D1E" stroke-width="3"/>
          <path d="M84 258c0 12 34 12 34 0" fill="#FFD166" stroke="#C98D1E" stroke-width="2.5"/>
          <circle cx="101" cy="268" r="3.5" fill="#FF85A1"/>
        </g>
      `;
    }
    if (extraId === 'lantern') {
      // Glowing little golden lantern held safely by her left hand
      return `
        <g transform="translate(56 266)">
          <path d="M0 0v14" stroke="#E0A52B" stroke-width="3" stroke-linecap="round"/>
          <circle cx="0" cy="30" r="22" fill="#FFE88A" opacity="0.28"/>
          <path d="M-10 18c0-6 20-6 20 0z" fill="#5CC3A8" stroke="#2D7563" stroke-width="2"/>
          <rect x="-12" y="18" width="24" height="24" rx="5" fill="#FFD166" stroke="#C98608" stroke-width="2.4"/>
          <circle cx="0" cy="30" r="6" fill="#FFFCE6"/>
          <rect x="-11" y="42" width="22" height="5" rx="2.5" fill="#5CC3A8" stroke="#2D7563" stroke-width="1.8"/>
        </g>
      `;
    }
    return '';
  }

  function renderGirlSVG() {
    const hijab = findById(HIJABS, outfit.hijab);
    const dress = findById(DRESSES, outfit.dress);
    const shoes = findById(SHOES, outfit.shoes);
    const hasButterfly = outfit.extra === 'brooch';

    return `<svg viewBox="0 0 280 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tesettürlü sevimli kız">
      <defs>
        <linearGradient id="du-bg-bahce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CBEFFF"/>
          <stop offset="68%" stop-color="#EDFBF3"/>
          <stop offset="100%" stop-color="#BCECC4"/>
        </linearGradient>
        <linearGradient id="du-bg-cami" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5DC"/>
          <stop offset="66%" stop-color="#FFE6BF"/>
          <stop offset="100%" stop-color="#C8ECDC"/>
        </linearGradient>
        <linearGradient id="du-bg-gece" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22325C"/>
          <stop offset="65%" stop-color="#41568B"/>
          <stop offset="100%" stop-color="#6B5C92"/>
        </linearGradient>
      </defs>

      ${renderBackdropSVG(outfit.bg)}

      <!-- Grounded soft shadow -->
      <ellipse cx="140" cy="364" rx="58" ry="11" fill="#2A4B42" opacity="0.16"/>

      <!-- CUTE CLOSED SHOES (Babet) peeking beneath ankle-length hem -->
      <g class="du-shoes">
        <!-- Left shoe -->
        <ellipse cx="114" cy="353" rx="20" ry="10.5" fill="${shoes.main}" stroke="${shoes.shade}" stroke-width="3"/>
        <path d="M100 347q14-5 28 0" fill="none" stroke="${shoes.strap}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="114" cy="346" r="3" fill="${shoes.strap}"/>
        <!-- Right shoe -->
        <ellipse cx="166" cy="353" rx="20" ry="10.5" fill="${shoes.main}" stroke="${shoes.shade}" stroke-width="3"/>
        <path d="M152 347q14-5 28 0" fill="none" stroke="${shoes.strap}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="166" cy="346" r="3" fill="${shoes.strap}"/>
      </g>

      <!-- HANDS peeking neatly at wrist cuffs (completely covered arms!) -->
      <circle cx="56" cy="260" r="10.5" fill="#FDE0C8" stroke="#D9A882" stroke-width="2.5"/>
      <circle cx="224" cy="260" r="10.5" fill="#FDE0C8" stroke="#D9A882" stroke-width="2.5"/>

      <!-- LONG FULL SLEEVES (Down to wrists / el bilekleri) -->
      <g class="du-sleeves">
        <!-- Left sleeve -->
        <path d="M100 160 C 78 176, 58 214, 48 244 L 74 252 C 84 226, 96 202, 108 188 Z" fill="${dress.main}" stroke="${dress.shade}" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Left wrist cuff -->
        <rect x="44" y="241" width="32" height="12" rx="6" transform="rotate(16 60 247)" fill="${dress.cuff}" stroke="${dress.trim}" stroke-width="2.6"/>

        <!-- Right sleeve -->
        <path d="M180 160 C 202 176, 222 214, 232 244 L 206 252 C 196 226, 184 202, 172 188 Z" fill="${dress.main}" stroke="${dress.shade}" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Right wrist cuff -->
        <rect x="204" y="241" width="32" height="12" rx="6" transform="rotate(-16 220 247)" fill="${dress.cuff}" stroke="${dress.trim}" stroke-width="2.6"/>
      </g>

      <!-- ANKLE-LENGTH MODEST DRESS / FERACE (Down to ankles / ayak bilekleri) -->
      <g class="du-dress">
        <path d="M98 160 C 98 152, 182 152, 182 160 L 182 212 C 196 254, 208 302, 212 342 C 188 350, 92 350, 68 342 C 72 302, 84 254, 98 212 Z" fill="${dress.main}" stroke="${dress.shade}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Soft fabric folds for storybook depth -->
        <path d="M114 222Q102 284 94 342M140 222v124M166 222Q178 284 186 342" fill="none" stroke="${dress.shade}" stroke-width="2.4" opacity="0.24" stroke-linecap="round"/>
        <path d="M126 228Q120 278 116 320" fill="none" stroke="${dress.light}" stroke-width="5" opacity="0.45" stroke-linecap="round"/>
        <!-- Modest ankle hem band -->
        <path d="M70 338C96 347 184 347 210 338" fill="none" stroke="${dress.trim}" stroke-width="6" stroke-linecap="round"/>
        ${renderDressPattern(dress)}
        <!-- Soft waist ribbon / belt -->
        <path d="M96 212Q140 223 184 212L182 222Q140 232 98 222Z" fill="${dress.belt}" stroke="${dress.shade}" stroke-width="2" opacity="0.95"/>
        <circle cx="140" cy="222" r="6" fill="#FFFFFF" opacity="0.92"/>
      </g>

      <!-- HIJAB / BAŞÖRTÜSÜ (Covers hair, ears, neck, shoulders & chest completely) -->
      <g class="du-hijab">
        <!-- Back drape behind shoulders -->
        <path d="M84 114 C 82 48, 198 48, 196 114 C 198 158, 206 178, 194 190 C 174 206, 106 206, 86 190 C 74 178, 82 158, 84 114 Z" fill="${hijab.main}" stroke="${hijab.shade}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Soft top highlight fold -->
        <path d="M104 72C122 57 158 57 176 72" fill="none" stroke="${hijab.light}" stroke-width="6" stroke-linecap="round" opacity="0.72"/>

        <!-- Inner bonnet (bone) completely covering hair edge -->
        <ellipse cx="140" cy="106" rx="40" ry="42" fill="${hijab.bone}" stroke="${hijab.shade}" stroke-width="2.5"/>

        <!-- Sweet rounded face (no bare neck, ears, or hair) -->
        <ellipse cx="140" cy="110" rx="34" ry="34" fill="#FDE0C8" stroke="#E0B18A" stroke-width="2"/>

        <!-- Gentle smiling eyes & lashes -->
        <ellipse cx="127" cy="109" rx="4.2" ry="5" fill="#3B2922"/>
        <ellipse cx="153" cy="109" rx="4.2" ry="5" fill="#3B2922"/>
        <circle cx="128.6" cy="107" r="1.6" fill="#FFFFFF"/>
        <circle cx="154.6" cy="107" r="1.6" fill="#FFFFFF"/>
        <!-- Tiny cute lashes -->
        <path d="M122 106l-2.5-2M158 106l2.5-2" stroke="#3B2922" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Soft eyebrows -->
        <path d="M120 99q7-4 13-1M147 98q6-3 13 1" fill="none" stroke="#8C624A" stroke-width="2" stroke-linecap="round"/>
        <!-- Rosy cheeks -->
        <ellipse cx="117" cy="119" rx="6.5" ry="4" fill="#FF9AA2" opacity="0.52"/>
        <ellipse cx="163" cy="119" rx="6.5" ry="4" fill="#FF9AA2" opacity="0.52"/>
        <!-- Sweet little smile -->
        <path d="M132 124q8 8 16 0" fill="none" stroke="#A65A4F" stroke-width="2.8" stroke-linecap="round"/>

        <!-- Chin/Neck modest wrap fold (hides neck completely) -->
        <path d="M98 128 C 110 144, 170 144, 182 128 C 194 146, 198 168, 188 182 C 166 198, 114 198, 92 182 C 82 168, 86 146, 98 128 Z" fill="${hijab.main}" stroke="${hijab.shade}" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- Delicate hijab drape lines -->
        <path d="M104 152Q140 168 176 152" fill="none" stroke="${hijab.light}" stroke-width="3.5" opacity="0.65" stroke-linecap="round"/>
        <path d="M94 176Q140 198 186 176" fill="none" stroke="${hijab.trim}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 6"/>

        <!-- Decorative pin / flower / star brooch -->
        ${renderBrooch(hijab, hasButterfly)}
      </g>

      <!-- Cute extra accessories -->
      ${renderExtraItem(outfit.extra)}
    </svg>`;
  }

  // ==================== UI BINDING ====================
  function renderPreview(bounce = false) {
    const stage = document.getElementById('dressup-avatar');
    if (!stage) return;
    stage.innerHTML = renderGirlSVG();
    if (bounce) {
      stage.classList.remove('pop-change');
      void stage.offsetWidth;
      stage.classList.add('pop-change');
    }
  }

  function renderTabs() {
    const bar = document.getElementById('dressup-tabs');
    if (!bar) return;
    bar.innerHTML = '';
    TABS.forEach((t) => {
      const btn = document.createElement('button');
      btn.className = 'du-tab' + (activeTab === t.id ? ' active' : '');
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        activeTab = t.id;
        if (window.SoundEngine) window.SoundEngine.playTap();
        renderTabs();
        renderOptions();
      });
      bar.appendChild(btn);
    });
  }

  function renderOptions() {
    const tray = document.getElementById('dressup-options');
    if (!tray) return;
    tray.innerHTML = '';

    let list = [];
    let currentKey = activeTab;
    if (activeTab === 'hijab') list = HIJABS;
    else if (activeTab === 'dress') list = DRESSES;
    else if (activeTab === 'shoes') list = SHOES;
    else if (activeTab === 'extra') list = EXTRAS;
    else if (activeTab === 'bg') list = BACKDROPS;

    list.forEach((item) => {
      const btn = document.createElement('button');
      btn.className = 'du-opt' + (outfit[currentKey] === item.id ? ' selected' : '');
      btn.setAttribute('aria-label', item.name);

      if (activeTab === 'extra') {
        btn.innerHTML = `<span class="du-swatch du-swatch-emoji">${item.emoji}</span>`;
      } else if (activeTab === 'bg') {
        btn.innerHTML = `<span class="du-swatch" style="background:${item.swatch}"></span>`;
      } else {
        btn.innerHTML = `<span class="du-swatch" style="background:linear-gradient(145deg,${item.light || item.main} 0%,${item.main} 60%,${item.shade || item.main} 100%); border-color:${item.trim || item.strap || '#FFFFFF'}"></span>`;
      }

      btn.addEventListener('click', () => {
        outfit[currentKey] = item.id;
        saveOutfit();
        renderPreview(true);
        renderOptions();

        if (window.SoundEngine) {
          window.SoundEngine.playPop();
          window.SoundEngine.speak(item.name);
        }
        if (typeof window.nurSpawnBurst === 'function') {
          const r = document.getElementById('dressup-avatar').getBoundingClientRect();
          window.nurSpawnBurst(r.left + r.width / 2, r.top + r.height * 0.48, 16);
        }
      });

      tray.appendChild(btn);
    });
  }

  function randomizeOutfit() {
    outfit.hijab = HIJABS[Math.floor(Math.random() * HIJABS.length)].id;
    outfit.dress = DRESSES[Math.floor(Math.random() * DRESSES.length)].id;
    outfit.shoes = SHOES[Math.floor(Math.random() * SHOES.length)].id;
    outfit.extra = EXTRAS[Math.floor(Math.random() * EXTRAS.length)].id;
    saveOutfit();
    renderPreview(true);
    renderOptions();
    if (window.SoundEngine) {
      window.SoundEngine.playMatch();
      window.SoundEngine.speak('Sürpriz! Maşallah çok güzel oldu!');
    }
    if (typeof window.nurSpawnBurst === 'function') {
      const r = document.getElementById('dressup-avatar').getBoundingClientRect();
      window.nurSpawnBurst(r.left + r.width / 2, r.top + r.height * 0.45, 22, 'confetti');
    }
  }

  function startDressup() {
    renderPreview(false);
    renderTabs();
    renderOptions();
    if (window.SoundEngine) {
      window.SoundEngine.speak('Hadi güzel elbiseler giydirelim!');
    }
  }

  // Wire buttons once DOM is ready
  function initControls() {
    const randBtn = document.getElementById('du-random-btn');
    const doneBtn = document.getElementById('du-done-btn');
    if (randBtn) randBtn.addEventListener('click', randomizeOutfit);
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        if (typeof window.nurCelebrate === 'function') {
          window.nurCelebrate('Maşallah, çok güzel giyindin!');
        }
      });
    }
  }

  initControls();

  window.DressupGame = {
    start: startDressup,
    getPreviewSVG: () => renderGirlSVG()
  };
})();
