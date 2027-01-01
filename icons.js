// Custom storybook SVG icons — soft, rounded, joyful & toddler-friendly
(function () {
  const ICONS = {
    home: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M10 30L32 12l22 18v20a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V30z" fill="#FFF7D6" stroke="#8E5B0B" stroke-width="4" stroke-linejoin="round"/>
      <path d="M6 31L32 9l26 22" stroke="#E0705B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M26 56V39a6 6 0 0 1 12 0v17" fill="#5CC3A8" stroke="#2B6B5A" stroke-width="3.5"/>
    </svg>`,

    soundOn: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M12 24h11l14-12v40L23 40H12a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#5CC3A8" stroke="#2A6E63" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M44 23c4 4 4 14 0 18" stroke="#2A6E63" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M51 16c8 9 8 23 0 32" stroke="#64B5F6" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,

    soundOff: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M12 24h11l14-12v40L23 40H12a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#B5C7C4" stroke="#5A767D" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M43 24l13 16M56 24L43 40" stroke="#E0705B" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

    parent: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="24" fill="#EAF4F2" stroke="#5A767D" stroke-width="3.5"/>
      <circle cx="32" cy="24" r="6" fill="#5A767D"/>
      <path d="M18 46c2-9 26-9 28 0" stroke="#5A767D" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

    crescent: `<svg viewBox="0 0 100 100">
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF2A6"/>
          <stop offset="100%" stop-color="#F7B731"/>
        </linearGradient>
      </defs>
      <path d="M58 14a36 36 0 1 0 30 52 27 27 0 1 1-30-52z" fill="url(#cg)" stroke="#CE8B0E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 24l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="#FFFBE0" stroke="#E5A21A" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,

    star: `<svg viewBox="0 0 100 100">
      <defs>
        <linearGradient id="stg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF199"/>
          <stop offset="55%" stop-color="#FFD166"/>
          <stop offset="100%" stop-color="#F59F00"/>
        </linearGradient>
      </defs>
      <path d="M50 8l12.5 25.5 28 4-20.2 19.7 4.8 27.8L50 71.8 24.9 85l4.8-27.8L9.5 37.5l28-4z" fill="url(#stg)" stroke="#D48400" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="40" cy="48" r="3.5" fill="#6E4400"/>
      <circle cx="60" cy="48" r="3.5" fill="#6E4400"/>
      <path d="M44 57q6 6 12 0" fill="none" stroke="#6E4400" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="33" cy="54" r="4" fill="#FF9AA2" opacity="0.65"/>
      <circle cx="67" cy="54" r="4" fill="#FF9AA2" opacity="0.65"/>
    </svg>`,

    starPlain: `<svg viewBox="0 0 100 100">
      <path d="M50 8l12.5 25.5 28 4-20.2 19.7 4.8 27.8L50 71.8 24.9 85l4.8-27.8L9.5 37.5l28-4z" fill="#FFD166" stroke="#D9900B" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="39" cy="36" r="5" fill="#FFFBE0" opacity="0.7"/>
    </svg>`,

    lantern: `<svg viewBox="0 0 100 110">
      <defs>
        <radialGradient id="lg" cx="50%" cy="52%" r="40%">
          <stop offset="0%" stop-color="#FFFDE0"/>
          <stop offset="55%" stop-color="#FFD166"/>
          <stop offset="100%" stop-color="#F7A01E"/>
        </radialGradient>
      </defs>
      <path d="M50 0v14" stroke="#E0B24C" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="14" r="6" fill="none" stroke="#E0B24C" stroke-width="4"/>
      <path d="M36 28c0-10 28-10 28 0z" fill="#5CC3A8" stroke="#2D7563" stroke-width="3.5"/>
      <rect x="26" y="28" width="48" height="8" rx="4" fill="#46A68D" stroke="#2D7563" stroke-width="3"/>
      <path d="M30 36h40l-4 44H34z" fill="url(#lg)" stroke="#D9900B" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M44 36v44M56 36v44" stroke="#E69E24" stroke-width="2.5" opacity="0.7"/>
      <circle cx="50" cy="58" r="10" fill="#FFFCE6" opacity="0.85"/>
      <rect x="28" y="80" width="44" height="8" rx="4" fill="#46A68D" stroke="#2D7563" stroke-width="3"/>
      <path d="M40 88l10 14 10-14z" fill="#FFD166" stroke="#C98608" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,

    mosque: `<svg viewBox="0 0 110 100">
      <rect x="14" y="54" width="82" height="36" rx="8" fill="#FFF9EC" stroke="#3C917D" stroke-width="4"/>
      <path d="M26 54c0-26 58-26 58 0z" fill="#69C4AB" stroke="#2E7866" stroke-width="4"/>
      <path d="M55 12v14" stroke="#D9900B" stroke-width="4" stroke-linecap="round"/>
      <circle cx="55" cy="12" r="5" fill="#FFD166" stroke="#D9900B" stroke-width="2.5"/>
      <rect x="8" y="28" width="14" height="62" rx="6" fill="#FFEFC2" stroke="#3C917D" stroke-width="3.5"/>
      <path d="M8 30l7-14 7 14z" fill="#F7B731" stroke="#C7890F" stroke-width="3" stroke-linejoin="round"/>
      <rect x="88" y="28" width="14" height="62" rx="6" fill="#FFEFC2" stroke="#3C917D" stroke-width="3.5"/>
      <path d="M88 30l7-14 7 14z" fill="#F7B731" stroke="#C7890F" stroke-width="3" stroke-linejoin="round"/>
      <path d="M43 90V69a12 12 0 0 1 24 0v21z" fill="#F7C259" stroke="#B87D0B" stroke-width="3.5"/>
      <circle cx="30" cy="70" r="6" fill="#90D5F5" stroke="#3C917D" stroke-width="2.5"/>
      <circle cx="80" cy="70" r="6" fill="#90D5F5" stroke="#3C917D" stroke-width="2.5"/>
    </svg>`,

    tulip: `<svg viewBox="0 0 80 100">
      <path d="M40 50v42" stroke="#3B9E67" stroke-width="8" stroke-linecap="round"/>
      <path d="M40 84c-18-6-30-22-30-42 18 2 28 16 30 42z" fill="#7FD17A" stroke="#3B9E67" stroke-width="3" stroke-linejoin="round"/>
      <path d="M40 84c18-6 30-22 30-42-18 2-28 16-30 42z" fill="#68BD6E" stroke="#3B9E67" stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 36c-2-18 6-28 14-30 2 9 6 14 8 16 2-2 6-7 8-16 8 2 16 12 14 30-2 16-12 24-22 24s-20-8-22-24z" fill="#FF8DA1" stroke="#DC5A78" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M40 16c6 8 8 20 5 34-2 8-5 10-5 10s-3-2-5-10c-3-14-1-26 5-34z" fill="#FFB8C6"/>
    </svg>`,

    rose: `<svg viewBox="0 0 100 100">
      <path d="M50 56v36" stroke="#3B9E67" stroke-width="7" stroke-linecap="round"/>
      <path d="M50 82c-16-4-26-14-26-26 14 2 24 10 26 26z" fill="#77D184" stroke="#3B9E67" stroke-width="3"/>
      <path d="M50 82c16-4 26-14 26-26-14 2-24 10-26 26z" fill="#64BF73" stroke="#3B9E67" stroke-width="3"/>
      <circle cx="34" cy="38" r="18" fill="#FF7C9C" stroke="#D44F72" stroke-width="3.5"/>
      <circle cx="66" cy="38" r="18" fill="#FF7C9C" stroke="#D44F72" stroke-width="3.5"/>
      <circle cx="50" cy="28" r="18" fill="#FF8FA9" stroke="#D44F72" stroke-width="3.5"/>
      <circle cx="50" cy="48" r="19" fill="#FF9EB5" stroke="#D44F72" stroke-width="3.5"/>
      <path d="M41 40c0-7 16-7 16 1s-12 10-12 0 7-4 6 2" fill="none" stroke="#FFF0F4" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,

    apple: `<svg viewBox="0 0 100 100">
      <path d="M50 26c0-10 6-16 10-18" stroke="#7A4F2B" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M54 20c10-12 24-10 26-4-8 10-20 12-26 4z" fill="#6ECB63" stroke="#398F42" stroke-width="3"/>
      <path d="M50 28c-16-8-34 4-32 28 2 22 18 34 28 32 3-1 5-2 8 0 10 2 26-10 28-32 2-24-16-36-32-28z" fill="#FF6B6B" stroke="#C93F3F" stroke-width="4"/>
      <ellipse cx="34" cy="46" rx="6" ry="11" transform="rotate(-18 34 46)" fill="#FFA8A8" opacity="0.7"/>
      <circle cx="40" cy="58" r="3" fill="#591C1C"/>
      <circle cx="60" cy="58" r="3" fill="#591C1C"/>
      <path d="M45 66q5 5 10 0" stroke="#591C1C" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    strawberry: `<svg viewBox="0 0 100 100">
      <path d="M50 26c-18 0-30 14-26 32 4 18 18 30 26 34 8-4 22-16 26-34 4-18-8-32-26-32z" fill="#FF5D7A" stroke="#C93654" stroke-width="4"/>
      <path d="M28 28c8-10 16-6 22 2 6-8 14-12 22-2-8 6-14 8-22 2-8 6-14 4-22-2z" fill="#6AC96B" stroke="#368740" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 18v10" stroke="#368740" stroke-width="5" stroke-linecap="round"/>
      <circle cx="38" cy="46" r="2.8" fill="#FFE8A3"/>
      <circle cx="52" cy="44" r="2.8" fill="#FFE8A3"/>
      <circle cx="64" cy="48" r="2.8" fill="#FFE8A3"/>
      <circle cx="44" cy="60" r="2.8" fill="#FFE8A3"/>
      <circle cx="58" cy="62" r="2.8" fill="#FFE8A3"/>
      <circle cx="50" cy="74" r="2.8" fill="#FFE8A3"/>
    </svg>`,

    butterfly: `<svg viewBox="0 0 100 100">
      <ellipse cx="32" cy="38" rx="22" ry="18" transform="rotate(-18 32 38)" fill="#FFA8D5" stroke="#D15A99" stroke-width="3.5"/>
      <ellipse cx="68" cy="38" rx="22" ry="18" transform="rotate(18 68 38)" fill="#FFA8D5" stroke="#D15A99" stroke-width="3.5"/>
      <ellipse cx="34" cy="64" rx="16" ry="14" transform="rotate(18 34 64)" fill="#FFD166" stroke="#D69415" stroke-width="3.5"/>
      <ellipse cx="66" cy="64" rx="16" ry="14" transform="rotate(-18 66 64)" fill="#FFD166" stroke="#D69415" stroke-width="3.5"/>
      <circle cx="29" cy="36" r="5" fill="#FFF7FB"/>
      <circle cx="71" cy="36" r="5" fill="#FFF7FB"/>
      <path d="M46 28q-6-12-12-12M54 28q6-12 12-12" stroke="#6B4F4F" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <rect x="44" y="28" width="12" height="46" rx="6" fill="#7D5A5A"/>
    </svg>`,

    cat: `<svg viewBox="0 0 100 100">
      <path d="M24 38L18 14l22 14z" fill="#FFCA86" stroke="#B87635" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M76 38L82 14L60 28z" fill="#FFCA86" stroke="#B87635" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M25 32l-3-11 12 7z" fill="#FFA8B8"/>
      <path d="M75 32l3-11-12 7z" fill="#FFA8B8"/>
      <ellipse cx="50" cy="56" rx="34" ry="29" fill="#FFD9A0" stroke="#B87635" stroke-width="4"/>
      <circle cx="37" cy="52" r="4.5" fill="#4A3219"/>
      <circle cx="63" cy="52" r="4.5" fill="#4A3219"/>
      <circle cx="38.5" cy="50.5" r="1.5" fill="#FFFFFF"/>
      <circle cx="64.5" cy="50.5" r="1.5" fill="#FFFFFF"/>
      <ellipse cx="50" cy="60" rx="5" ry="3.5" fill="#FF8DA1"/>
      <path d="M43 66q7 6 7 0 0 6 7 0" stroke="#6B421E" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M16 58h12M18 65h11M72 58h12M71 65h11" stroke="#B87635" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    bird: `<svg viewBox="0 0 100 100">
      <path d="M16 52L4 42l4 18z" fill="#64B5F6" stroke="#2D78B5" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="50" cy="54" rx="30" ry="25" fill="#82CCFF" stroke="#2D78B5" stroke-width="4"/>
      <path d="M36 56c10-14 26-10 26 2-8 10-20 8-26-2z" fill="#4CA3E6" stroke="#2D78B5" stroke-width="3"/>
      <path d="M78 48l14 6-14 6z" fill="#FFD166" stroke="#C98608" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="64" cy="44" r="4.2" fill="#1F3D57"/>
      <circle cx="65.5" cy="42.5" r="1.4" fill="#FFFFFF"/>
      <path d="M44 79v10M56 79v10" stroke="#D9900B" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    rainbow: `<svg viewBox="0 0 110 90">
      <path d="M14 70a41 41 0 0 1 82 0" fill="none" stroke="#FF7B7B" stroke-width="10" stroke-linecap="round"/>
      <path d="M24 70a31 31 0 0 1 62 0" fill="none" stroke="#FFD166" stroke-width="10" stroke-linecap="round"/>
      <path d="M34 70a21 21 0 0 1 42 0" fill="none" stroke="#76D6A0" stroke-width="10" stroke-linecap="round"/>
      <path d="M44 70a11 11 0 0 1 22 0" fill="none" stroke="#7CC6F5" stroke-width="9" stroke-linecap="round"/>
      <g fill="#FFFFFF" stroke="#B7DBF0" stroke-width="2.5">
        <circle cx="16" cy="72" r="10"/><circle cx="28" cy="68" r="12"/><circle cx="38" cy="74" r="9"/>
        <circle cx="72" cy="74" r="9"/><circle cx="82" cy="68" r="12"/><circle cx="94" cy="72" r="10"/>
      </g>
    </svg>`,

    rain: `<svg viewBox="0 0 100 100">
      <g fill="#E6F5FF" stroke="#64A8D9" stroke-width="3.5" stroke-linejoin="round">
        <path d="M26 56h48a14 14 0 0 0 2-28 20 20 0 0 0-38-6 15 15 0 0 0-12 34z"/>
      </g>
      <path d="M34 66l-4 12M50 68l-4 12M66 66l-4 12" stroke="#53B4F5" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="42" cy="40" r="3" fill="#3B6280"/>
      <circle cx="58" cy="40" r="3" fill="#3B6280"/>
      <path d="M45 48q5 4 10 0" stroke="#3B6280" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    bee: `<svg viewBox="0 0 100 100">
      <ellipse cx="42" cy="30" rx="14" ry="11" transform="rotate(-22 42 30)" fill="#E6F7FF" stroke="#78B4D4" stroke-width="3"/>
      <ellipse cx="60" cy="30" rx="14" ry="11" transform="rotate(22 60 30)" fill="#E6F7FF" stroke="#78B4D4" stroke-width="3"/>
      <ellipse cx="50" cy="56" rx="28" ry="22" fill="#FFD166" stroke="#8C6200" stroke-width="4"/>
      <path d="M38 36v40M52 34v44" stroke="#5C4018" stroke-width="8"/>
      <circle cx="66" cy="51" r="4" fill="#3D2A0F"/>
      <path d="M62 62q6 4 10-1" stroke="#3D2A0F" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    fish: `<svg viewBox="0 0 100 100">
      <path d="M22 50L6 34v32z" fill="#FFB066" stroke="#C96B1C" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="54" cy="50" rx="34" ry="23" fill="#FFC46B" stroke="#C96B1C" stroke-width="4"/>
      <path d="M48 34c-6 10-6 22 0 32" stroke="#FFE8B8" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="70" cy="44" r="4.5" fill="#3D230B"/>
      <circle cx="71.5" cy="42.5" r="1.5" fill="#FFFFFF"/>
      <path d="M76 58q-4 3-9 1" stroke="#8A430D" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    honey: `<svg viewBox="0 0 100 100">
      <rect x="24" y="34" width="52" height="50" rx="18" fill="#FFB703" stroke="#B87600" stroke-width="4"/>
      <path d="M26 42h48c0 10-8 10-10 18s-8 2-10-4-8 8-12 0-10-4-16-14z" fill="#FFE07A"/>
      <rect x="30" y="20" width="40" height="16" rx="7" fill="#FFF3C4" stroke="#B87600" stroke-width="4"/>
      <circle cx="42" cy="64" r="3.5" fill="#6E4400"/>
      <circle cx="58" cy="64" r="3.5" fill="#6E4400"/>
      <path d="M45 72q5 5 10 0" stroke="#6E4400" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    lamb: `<svg viewBox="0 0 100 100">
      <g fill="#FFFFFF" stroke="#B8C4C2" stroke-width="3.5">
        <circle cx="32" cy="48" r="16"/><circle cx="50" cy="36" r="18"/><circle cx="68" cy="48" r="16"/>
        <circle cx="38" cy="66" r="15"/><circle cx="62" cy="66" r="15"/>
      </g>
      <ellipse cx="50" cy="54" rx="18" ry="19" fill="#F2E2CE" stroke="#9C8469" stroke-width="3"/>
      <ellipse cx="29" cy="48" rx="9" ry="5" transform="rotate(-24 29 48)" fill="#E6D2BA" stroke="#9C8469" stroke-width="2.5"/>
      <ellipse cx="71" cy="48" rx="9" ry="5" transform="rotate(24 71 48)" fill="#E6D2BA" stroke="#9C8469" stroke-width="2.5"/>
      <circle cx="44" cy="52" r="3" fill="#4A3A2C"/>
      <circle cx="56" cy="52" r="3" fill="#4A3A2C"/>
      <path d="M46 60q4 4 8 0" stroke="#6B513D" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`,

    meal: `<svg viewBox="0 0 100 100">
      <ellipse cx="50" cy="62" rx="38" ry="20" fill="#FFFFFF" stroke="#5AA994" stroke-width="4"/>
      <ellipse cx="50" cy="60" rx="26" ry="12" fill="#E8F6F2"/>
      <circle cx="42" cy="52" r="12" fill="#FF6B6B" stroke="#C93F3F" stroke-width="3"/>
      <circle cx="60" cy="55" r="10" fill="#FFD166" stroke="#C98608" stroke-width="3"/>
      <path d="M48 40c2-8 8-12 12-10-4 8-8 10-12 10z" fill="#6AC96B"/>
      <path d="M40 24c-3-6 2-10 0-14M52 22c-3-6 2-10 0-14M64 24c-3-6 2-10 0-14" stroke="#FFAE94" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    water: `<svg viewBox="0 0 100 100">
      <path d="M26 24h48l-6 60a8 8 0 0 1-8 7H40a8 8 0 0 1-8-7z" fill="#DDF3FF" stroke="#4D9BD4" stroke-width="4" stroke-linejoin="round"/>
      <path d="M30 42h40l-4 40a5 5 0 0 1-5 5H39a5 5 0 0 1-5-5z" fill="#7CCBF7"/>
      <circle cx="44" cy="58" r="4" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="58" cy="68" r="3" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="54" cy="49" r="2.5" fill="#FFFFFF" opacity="0.8"/>
      <path d="M35 34c8-4 22-4 30 0" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
    </svg>`,

    heart: `<svg viewBox="0 0 100 100">
      <path d="M50 86C18 64 10 42 18 26c6-12 22-14 32-2 10-12 26-10 32 2 8 16 0 38-32 60z" fill="#FF85A1" stroke="#D14D6D" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="32" cy="34" rx="7" ry="11" transform="rotate(-32 32 34)" fill="#FFD1DC" opacity="0.75"/>
    </svg>`,

    door: `<svg viewBox="0 0 100 100">
      <path d="M22 88V36c0-18 56-18 56 0v52z" fill="#A6E0C8" stroke="#368067" stroke-width="4"/>
      <path d="M28 88V38c0-12 44-12 44 0v50z" fill="#FFE8A3" stroke="#C79222" stroke-width="3.5"/>
      <circle cx="60" cy="58" r="5" fill="#C79222"/>
      <path d="M12 88h76" stroke="#368067" stroke-width="6" stroke-linecap="round"/>
      <path d="M50 8v10M30 16l4 6M70 16l-4 6" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    sleep: `<svg viewBox="0 0 100 100">
      <rect x="14" y="48" width="72" height="32" rx="14" fill="#B5A4F5" stroke="#6E59BA" stroke-width="4"/>
      <rect x="18" y="38" width="26" height="18" rx="9" fill="#FFFDF5" stroke="#6E59BA" stroke-width="3.5"/>
      <path d="M40 48h42v26H40z" fill="#8C9EFF" opacity="0.45"/>
      <path d="M68 10a16 16 0 1 0 14 23 12 12 0 1 1-14-23z" fill="#FFD166" stroke="#C98608" stroke-width="2.5"/>
      <text x="50" y="30" font-size="18" font-weight="900" fill="#6E59BA">z</text>
    </svg>`,

    sneeze: `<svg viewBox="0 0 100 100">
      <ellipse cx="50" cy="54" rx="30" ry="26" fill="#FFD9A0" stroke="#B87635" stroke-width="4"/>
      <path d="M26 36L20 14l18 12zM74 36l6-22-18 12z" fill="#FFCA86" stroke="#B87635" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 50q6 4 10 0M58 50q4 4 10 0" stroke="#5A391A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M42 62h16l8 22H34z" fill="#FFFFFF" stroke="#7CC6F5" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M18 68l-8 4M82 68l8 4M50 18v-8" stroke="#7CC6F5" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    tesbih: `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="48" r="28" fill="none" stroke="#866BD4" stroke-width="4" stroke-dasharray="2 6"/>
      <circle cx="50" cy="20" r="9" fill="#FF9AB2" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="70" cy="28" r="9" fill="#FFD166" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="78" cy="48" r="9" fill="#6AD39D" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="70" cy="68" r="9" fill="#7CC6F5" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="30" cy="68" r="9" fill="#7CC6F5" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="22" cy="48" r="9" fill="#6AD39D" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="30" cy="28" r="9" fill="#FFD166" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="50" cy="76" r="10" fill="#B59CF7" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M50 86v10M44 96l6-6 6 6" stroke="#FFD166" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    jar: `<svg viewBox="0 0 90 100">
      <rect x="26" y="8" width="38" height="14" rx="6" fill="#FF9E8A" stroke="#D15D47" stroke-width="4"/>
      <path d="M22 28c0-6 46-6 46 0l8 50c2 10-8 16-31 16s-33-6-31-16z" fill="#E6F7FF" fill-opacity="0.92" stroke="#6DB3CC" stroke-width="4"/>
      <path d="M38 56l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#FFD166" stroke="#C98608" stroke-width="2.2"/>
      <path d="M56 42l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#FFE680" stroke="#C98608" stroke-width="2"/>
      <path d="M28 40c-2 10-2 22 0 32" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    </svg>`,

    rainbowFlower: `<svg viewBox="0 0 120 120">
      <g transform="translate(60 60)">
        <ellipse rx="18" ry="34" transform="rotate(0) translate(0 -22)" fill="#FF9AB2" stroke="#FFFFFF" stroke-width="3"/>
        <ellipse rx="18" ry="34" transform="rotate(60) translate(0 -22)" fill="#FFD166" stroke="#FFFFFF" stroke-width="3"/>
        <ellipse rx="18" ry="34" transform="rotate(120) translate(0 -22)" fill="#7AD8A8" stroke="#FFFFFF" stroke-width="3"/>
        <ellipse rx="18" ry="34" transform="rotate(180) translate(0 -22)" fill="#7CC6F5" stroke="#FFFFFF" stroke-width="3"/>
        <ellipse rx="18" ry="34" transform="rotate(240) translate(0 -22)" fill="#B59CF7" stroke="#FFFFFF" stroke-width="3"/>
        <ellipse rx="18" ry="34" transform="rotate(300) translate(0 -22)" fill="#FFAD8A" stroke="#FFFFFF" stroke-width="3"/>
        <circle r="22" fill="#FFE66D" stroke="#D99400" stroke-width="3.5"/>
        <circle cx="-7" cy="-3" r="3" fill="#6E4400"/>
        <circle cx="7" cy="-3" r="3" fill="#6E4400"/>
        <path d="M-6 6q6 6 12 0" stroke="#6E4400" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
    </svg>`,

    plateClean: `<svg viewBox="0 0 100 100">
      <ellipse cx="50" cy="54" rx="40" ry="26" fill="#FFFFFF" stroke="#5CC3A8" stroke-width="4.5"/>
      <ellipse cx="50" cy="52" rx="26" ry="15" fill="#EAF9F4"/>
      <path d="M24 30l4-8 4 8 8 4-8 4-4 8-4-8-8-4z" fill="#FFD166"/>
      <path d="M74 28l3-6 3 6 6 3-6 3-3 6-3-6-6-3z" fill="#FFD166"/>
      <circle cx="42" cy="50" r="3" fill="#2A6E63"/>
      <circle cx="58" cy="50" r="3" fill="#2A6E63"/>
      <path d="M44 58q6 5 12 0" stroke="#2A6E63" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`,

    dove: `<svg viewBox="0 0 100 100">
      <path d="M18 46c10-20 34-24 44-4-14 4-28 8-44 4z" fill="#F2F9FF" stroke="#7AA5C7" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M36 56c10-22 30-26 38-4 8 2 14 0 18 4-4 8-12 10-20 12-10 12-30 14-48 4-6 0-12-4-14-10 10 2 18 0 26-6z" fill="#FFFFFF" stroke="#7AA5C7" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="70" cy="48" r="3" fill="#3B5B78"/>
      <path d="M68 62c6 6 12 6 18 4" stroke="#6AC96B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="64" r="3.5" fill="#6AC96B"/>
    </svg>`
  };

  window.ICONS = ICONS;
})();
