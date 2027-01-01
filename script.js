/* ===== THE VANTAGE — Main JavaScript ===== */

let allMalls = [];
let activeFilter = 'all';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function fmt(n) { return Number(n).toLocaleString(); }

/* ── Loading screen ──────────────────────────── */
function hideLoader() {
  const el = $('#loading-overlay');
  if (el) {
    setTimeout(() => { el.classList.add('hidden'); setTimeout(() => el.remove(), 500); }, 1400);
  }
}

/* ── Fetch data ──────────────────────────────── */
/* Relative path so it works on GitHub Pages project sites (/TheVantage/)
   and with the optional server.py, which also serves data.json. */
async function fetchData() {
  const res = await fetch('data.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`data.json returned ${res.status}`);
  return res.json();
}

/* ── Status helpers ──────────────────────────── */
function statusClass(s) {
  if (s === 'Planned')           return 'status-planned';
  if (s === 'Feasibility Study') return 'status-feasibility';
  return 'status-concept';
}
function phasePercent(p) {
  if (p === 'Phase 1') return 75;
  if (p === 'Phase 2') return 55;
  if (p === 'Phase 3') return 35;
  return 20;
}

/* ═══════════════════════════════════════════════
   MALL ARCHITECTURAL SVG ILLUSTRATIONS
   Inspired by: Fourways Mall, Centurion Mall,
   Menlyn Mall, Mall of Africa
   ═══════════════════════════════════════════════ */
function getMallImage(mall) {
  const id = mall.id;
  const EM   = '#c9a84c';
  const EMD  = '#b8923e';
  const EMDK = '#9a7830';
  const EMDP = '#5a4820';
  const G    = 'rgba(201,168,76,0.22)';
  const GD   = 'rgba(201,168,76,0.38)';
  const W    = '#232b38';
  const W2   = '#1e2530';
  const S    = '#3a4455';
  const TREE = '#1a3d1a';
  const TRNK = '#2a1a08';
  const CAR  = '#1e2530';

  /* helpers */
  const gp = (x,y,w,h,fill=G) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${EM}" stroke-width="0.5" rx="1.5"/>`;

  const grid = (cols, rows, sx, sy, cw, ch, gapx=3, gapy=4) =>
    Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>
      gp(sx+c*(cw+gapx), sy+r*(ch+gapy), cw, ch)
    ).join('')).join('');

  const tree = (cx,cy,rx=13,ry=17) =>
    `<ellipse cx="${cx}" cy="${cy-ry/2+2}" rx="${rx}" ry="${ry}" fill="${TREE}" opacity="0.85"/>
     <rect x="${cx-2}" y="${cy-4}" width="4" height="10" fill="${TRNK}" rx="1"/>`;

  const car = (x,y) =>
    `<rect x="${x}" y="${y}" width="28" height="13" rx="3" fill="${CAR}" opacity="0.6" stroke="${S}" stroke-width="0.5"/>
     <rect x="${x+3}" y="${y+2}" width="9" height="7" rx="1" fill="rgba(56,189,248,0.4)"/>
     <rect x="${x+16}" y="${y+2}" width="9" height="7" rx="1" fill="rgba(56,189,248,0.4)"/>
     <circle cx="${x+5}" cy="${y+13}" r="2.5" fill="#64748b"/><circle cx="${x+23}" cy="${y+13}" r="2.5" fill="#64748b"/>`;

  const signage = (text, bx, by, bw, bh, cx) =>
    `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${EMDK}"/>
     <text x="${cx}" y="${by+bh/2+3}" font-family="Arial,Helvetica,sans-serif" font-size="7" fill="white" text-anchor="middle" font-weight="700" letter-spacing="1.5">${text}</text>`;

  /* Sky + Ground shared for all malls */
  const sky = `<defs>
    <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#080d14"/><stop offset="60%" stop-color="#0d1525"/><stop offset="100%" stop-color="#111820"/>
    </linearGradient>
    <linearGradient id="gnd${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d1117"/><stop offset="100%" stop-color="#090c12"/>
    </linearGradient>
  </defs>
  <rect width="400" height="230" fill="url(#sky${id})"/>
  <rect y="195" width="400" height="35" fill="url(#gnd${id})"/>
  <rect y="193" width="400" height="2" fill="#c9a84c" opacity="0.25"/>`;

  /* ── Per-mall bodies ── */
  let body = '';

  if (id === 1) {
    /* Harare — Mall of Africa style: glass tower + sweeping retail wing, angular canopy */
    body = `
    <!-- Main tower left (6 floors) -->
    <rect x="12" y="30" width="72" height="163" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(3, 6, 20, 38, 18, 22, 4, 3)}
    <!-- Horizontal mega-wing -->
    <rect x="84" y="88" width="302" height="105" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(7, 2, 92, 97, 38, 42, 4, 5)}
    <!-- Angular entrance canopy (Mall of Africa inspired) -->
    <polygon points="160,158 240,158 258,193 142,193" fill="${EMD}" fill-opacity="0.88"/>
    <polygon points="165,158 235,158 250,190 150,190" fill="${EM}" fill-opacity="0.5"/>
    <!-- Glazed entrance doors -->
    ${gp(178,160,18,33,GD)} ${gp(200,160,18,33,GD)}
    <!-- Tower accent stripe -->
    <rect x="12" y="30" width="72" height="10" fill="${EMDK}"/>
    <!-- Wing signage band -->
    ${signage('THE VANTAGE HARARE', 84, 88, 302, 14, 235)}
    <!-- Ground shops row -->
    ${[0,1,2,3,4].map(i=>`<rect x="${92+i*56}" y="158" width="48" height="35" fill="${GD}" stroke="${EM}" stroke-width="0.5" rx="1"/>`).join('')}
    <!-- Trees -->
    ${tree(368,193,16,20)} ${tree(8,193,13,17)} ${tree(355,193,10,13)}
    <!-- Cars -->
    ${car(104,205)} ${car(250,205)}
    <!-- Bollards -->
    <rect x="148" y="190" width="4" height="8" rx="2" fill="${S}"/>
    <rect x="248" y="190" width="4" height="8" rx="2" fill="${S}"/>`;
  }

  else if (id === 2) {
    /* Bulawayo — Menlyn Park inspired: curved arch entrance atrium, wide stepped facade */
    body = `
    <!-- Wide main building body -->
    <rect x="12" y="68" width="376" height="125" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(9, 2, 20, 78, 37, 47, 3, 6)}
    <!-- Curved dome atrium entrance (Menlyn style) -->
    <path d="M152,68 Q200,22 248,68" fill="none" stroke="${EMD}" stroke-width="3"/>
    <path d="M155,68 Q200,26 245,68 L245,138 L155,138 Z" fill="${GD}" fill-opacity="0.6"/>
    <!-- Dome ribs -->
    ${[165,180,200,220,235].map(x=>`<line x1="${x}" y1="68" x2="${[155,157,200,243,245][([165,180,200,220,235].indexOf(x))]}" y2="${[110,90,26,90,110][[165,180,200,220,235].indexOf(x)]}" stroke="${EM}" stroke-width="0.7" opacity="0.5"/>`).join('')}
    <!-- Stepped parapets -->
    <rect x="12" y="50" width="140" height="18" fill="${EMDK}" rx="1"/>
    <rect x="248" y="50" width="140" height="18" fill="${EMDK}" rx="1"/>
    <rect x="12" y="35" width="90" height="15" fill="${EMD}" rx="1"/>
    <rect x="298" y="35" width="90" height="15" fill="${EMD}" rx="1"/>
    ${signage('THE VANTAGE BULAWAYO', 12, 50, 376, 14, 200)}
    <!-- Ground level shops -->
    ${[0,1,2,3,4,5].map(i=>`<rect x="${20+i*60}" y="155" width="52" height="38" fill="${GD}" stroke="${EM}" stroke-width="0.5" rx="1"/>`).join('')}
    ${tree(378,193,15,19)} ${tree(6,193,15,19)} ${tree(356,193,10,13)} ${tree(35,193,10,13)}
    ${car(85,205)} ${car(280,205)}`;
  }

  else if (id === 3) {
    /* Mutare — Fourways Mall inspired: multi-wing, central glass atrium dome, landscaping */
    body = `
    <!-- Left wing -->
    <rect x="8" y="98" width="108" height="95" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(2, 2, 16, 107, 42, 38, 4, 5)}
    <!-- Central atrium building -->
    <rect x="116" y="72" width="168" height="121" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    <!-- Atrium dome -->
    <ellipse cx="200" cy="72" rx="84" ry="32" fill="${GD}" fill-opacity="0.5" stroke="${EMD}" stroke-width="2"/>
    <ellipse cx="200" cy="72" rx="60" ry="20" fill="rgba(56,189,248,0.12)" stroke="${EM}" stroke-width="0.8"/>
    ${grid(3, 2, 124, 110, 48, 40, 4, 6)}
    <!-- Right wing -->
    <rect x="284" y="98" width="108" height="95" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(2, 2, 292, 107, 42, 38, 4, 5)}
    <!-- Low link sections -->
    <rect x="116" y="148" width="168" height="45" fill="${W}" stroke="${S}" stroke-width="0.5"/>
    <!-- Entrance -->
    ${gp(170,158,60,35,GD)}
    <line x1="200" y1="158" x2="200" y2="193" stroke="${EM}" stroke-width="0.8"/>
    <!-- Wing signage -->
    <rect x="8" y="98" width="108" height="11" fill="${EMD}"/>
    <rect x="116" y="72" width="168" height="11" fill="${EMDK}"/>
    <text x="200" y="81" font-family="Arial,sans-serif" font-size="6.5" fill="white" text-anchor="middle" font-weight="700" letter-spacing="1.5">THE VANTAGE MUTARE</text>
    <rect x="284" y="98" width="108" height="11" fill="${EMD}"/>
    ${tree(5,193,13,17)} ${tree(388,193,13,17)} ${tree(52,193,10,14)} ${tree(345,193,10,14)}
    ${car(155,205)} ${car(218,205)}`;
  }

  else if (id === 4) {
    /* Gweru — Centurion Mall inspired: distinctive barrel-vault roof, columned facade */
    body = `
    <!-- Barrel vault roof arc -->
    <path d="M18,100 Q200,32 382,100" fill="none" stroke="${EMD}" stroke-width="2.5"/>
    <path d="M18,100 Q200,32 382,100 L382,118 Q200,50 18,118 Z" fill="${W}" stroke="${S}" stroke-width="0.5"/>
    <!-- Vault glass strip -->
    <path d="M50,88 Q200,45 350,88 L350,98 Q200,55 50,98 Z" fill="${GD}" fill-opacity="0.45" stroke="${EM}" stroke-width="0.6"/>
    <!-- Vault ribs -->
    ${[80,130,200,270,320].map(x=>`<line x1="${x}" y1="100" x2="${[68,115,200,285,332][([80,130,200,270,320].indexOf(x))]}" y2="60" stroke="${EM}" stroke-width="0.6" opacity="0.4"/>`).join('')}
    <!-- Main building body -->
    <rect x="18" y="100" width="364" height="93" fill="${W}" stroke="${S}" stroke-width="0.8" rx="1"/>
    <!-- Columns (Centurion style) -->
    ${[55,110,170,200,230,290,345].map(x=>`<rect x="${x-4}" y="100" width="8" height="93" fill="${S}" fill-opacity="0.4" rx="1"/>`).join('')}
    <!-- Glass bays between columns -->
    ${[0,1,2,3,4].map(i=>`<rect x="${59+i*60}" y="105" width="48" height="83" fill="${G}" stroke="${EM}" stroke-width="0.5" rx="1"/>`).join('')}
    <!-- Entrance portico -->
    <polygon points="174,99 226,99 234,130 166,130" fill="${EM}" fill-opacity="0.8"/>
    ${gp(180,130,40,63,GD)}
    <!-- Signage at roof peak area -->
    <rect x="155" y="52" width="90" height="12" fill="${EMDK}" rx="2"/>
    <text x="200" y="61.5" font-family="Arial,sans-serif" font-size="6.5" fill="white" text-anchor="middle" font-weight="700" letter-spacing="1.2">THE VANTAGE GWERU</text>
    ${tree(382,193,15,19)} ${tree(8,193,15,19)}
    ${car(68,205)} ${car(290,205)}`;
  }

  else if (id === 5) {
    /* Masvingo — Heritage-modern: Zimbabwe stone base + chevron pattern band + glass upper */
    body = `
    <!-- Upper glass & cladding section -->
    <rect x="18" y="48" width="364" height="72" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(8, 1, 26, 56, 40, 54, 4, 0)}
    <!-- Zimbabwe chevron heritage band -->
    <rect x="18" y="120" width="364" height="22" fill="${EMDK}"/>
    ${Array.from({length:14},(_,i)=>
      `<polygon points="${18+i*26},120 ${31+i*26},131 ${44+i*26},120" fill="none" stroke="#fbbf24" stroke-width="1.5"/>`
    ).join('')}
    <!-- Stone-effect cladding lower -->
    <rect x="18" y="142" width="364" height="51" fill="#d4c5a0" stroke="${S}" stroke-width="0.5" rx="1"/>
    ${[152,162,172,182].map(y=>`<line x1="18" y1="${y}" x2="382" y2="${y}" stroke="#b9a98c" stroke-width="0.7"/>`).join('')}
    ${[60,90,120,150,180,210,240,280,310,340].map(x=>`<line x1="${x}" y1="142" x2="${x+8}" y2="193" stroke="#b9a98c" stroke-width="0.6"/>`).join('')}
    <!-- Entrance feature with arch -->
    <path d="M170,120 Q200,95 230,120" fill="none" stroke="${EM}" stroke-width="2.5"/>
    ${gp(170,120,60,73,GD)}
    <line x1="200" y1="120" x2="200" y2="193" stroke="${EM}" stroke-width="0.8"/>
    ${signage('THE VANTAGE MASVINGO', 18, 48, 364, 12, 200)}
    ${tree(378,193,14,18)} ${tree(10,193,14,18)}
    ${car(90,205)} ${car(278,205)}`;
  }

  else if (id === 6) {
    /* Victoria Falls — Resort/luxury: curved organic facade, waterfall arch, palms */
    body = `
    <!-- Curved building facade -->
    <path d="M14,165 L14,95 Q60,58 120,76 Q200,50 280,76 Q340,58 386,95 L386,165 Z"
      fill="${W}" stroke="${S}" stroke-width="0.8"/>
    <!-- Glass facade panels curved row -->
    ${Array.from({length:6},(_,i)=>
      `<rect x="${26+i*60}" y="${88+[0,-10,-18,-18,-10,0][i]}" width="50" height="70"
        fill="${G}" stroke="${EM}" stroke-width="0.5" rx="2"/>`
    ).join('')}
    <!-- Waterfall arch / canopy -->
    <path d="M160,77 Q200,38 240,77" fill="none" stroke="${EMD}" stroke-width="3.5"/>
    <path d="M163,77 Q200,42 237,77 L237,130 L163,130 Z" fill="${GD}" fill-opacity="0.65"/>
    <!-- Water droplets detail -->
    ${[[170,92,2.2],[186,104,1.6],[200,88,2],[214,100,1.8],[228,94,2.1]].map(([x,y,r])=>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#38bdf8" opacity="0.75"/>`
    ).join('')}
    <!-- Curved entrance ground -->
    <path d="M155,165 Q200,150 245,165" fill="${EM}" fill-opacity="0.85" stroke="${EMD}" stroke-width="1"/>
    ${gp(175,155,50,10,'rgba(56,189,248,0.3)')}
    <!-- Signage band -->
    <rect x="58" y="95" width="284" height="11" fill="${EMDK}" fill-opacity="0.9"/>
    <text x="200" y="104" font-family="Arial,sans-serif" font-size="6.5" fill="white" text-anchor="middle" font-weight="700" letter-spacing="1.2">THE VANTAGE VICTORIA FALLS</text>
    <!-- Palm trees -->
    ${[-1,1].map((d,i)=>{
      const bx = i===0?12:382, by=150, tx=bx+(d*6);
      return `<line x1="${tx}" y1="193" x2="${tx}" y2="${by}" stroke="${TRNK}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="${tx-8*d}" cy="${by}" rx="20" ry="10" fill="#4ade80" transform="rotate(${d*-18} ${tx} ${by})" opacity="0.9"/>
      <ellipse cx="${tx+6*d}" cy="${by-10}" rx="16" ry="8" fill="${TREE}" transform="rotate(${d*22} ${tx} ${by})" opacity="0.85"/>`;
    }).join('')}
    ${car(90,205)} ${car(280,205)}`;
  }

  else if (id === 7) {
    /* Kwekwe — Industrial modern: exposed steel frame, warehouse-scale windows */
    body = `
    <!-- Exposed steel I-beam columns -->
    ${[22,98,176,254,332].map(x=>
      `<rect x="${x}" y="44" width="12" height="149" fill="#64748b" rx="1"/>
       <rect x="${x-5}" y="44" width="22" height="7" fill="#475569" rx="1"/>
       <rect x="${x-5}" y="186" width="22" height="7" fill="#475569" rx="1"/>`
    ).join('')}
    <!-- Horizontal beams -->
    ${[44,92,138,168].map(y=>
      `<rect x="22" y="${y}" width="322" height="7" fill="#64748b" fill-opacity="0.7" rx="1"/>`
    ).join('')}
    <!-- Industrial glass bays -->
    ${[22,98,176,254].map(x=>
      `<rect x="${x+12}" y="51" width="64" height="87" fill="${G}" stroke="${EM}" stroke-width="0.6"/>
       <line x1="${x+44}" y1="51" x2="${x+44}" y2="138" stroke="${EM}" stroke-width="0.4" opacity="0.6"/>
       <line x1="${x+12}" y1="94" x2="${x+76}" y2="94" stroke="${EM}" stroke-width="0.4" opacity="0.6"/>`
    ).join('')}
    <!-- Lower cladding panels -->
    ${[22,98,176,254].map((x,i)=>
      `<rect x="${x+12}" y="145" width="64" height="48" fill="${i%2===0?'#e8f5e9':'#f1f8f5'}" stroke="${S}" stroke-width="0.5"/>`
    ).join('')}
    <!-- Bold entrance bay -->
    ${gp(176,138,64,55,'rgba(16,185,129,0.22)')}
    <!-- Corrugated roof parapet -->
    <rect x="22" y="37" width="322" height="9" fill="${EMDK}"/>
    ${Array.from({length:16},(_,i)=>`<line x1="${26+i*20}" y1="37" x2="${26+i*20}" y2="46" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>`).join('')}
    ${signage('THE VANTAGE KWEKWE', 22, 37, 322, 12, 183)}
    <!-- Loading dock hint -->
    <rect x="295" y="165" width="48" height="28" fill="#94a3b8" fill-opacity="0.3" stroke="${S}" stroke-width="0.5" rx="1"/>
    <text x="319" y="181" font-family="Arial,sans-serif" font-size="6" fill="${S}" text-anchor="middle">LOADING</text>
    ${tree(385,193,12,16)} ${tree(8,193,12,16)}
    ${car(80,205)} ${car(245,205)}`;
  }

  else if (id === 8) {
    /* Chinhoyi — Aquatic/wave: undulating roofline, blue-tinted glass, cave-inspired */
    body = `
    <!-- Wave roofline -->
    <path d="M8,165 L8,88 Q52,50 96,88 Q140,126 184,88 Q228,50 272,88 Q316,126 360,88 L392,88 L392,165 Z"
      fill="${W}" stroke="${S}" stroke-width="0.8"/>
    <!-- Wave roof highlight strip -->
    <path d="M8,88 Q52,50 96,88 Q140,126 184,88 Q228,50 272,88 Q316,126 360,88 L392,86 Q360,124 316,86 Q272,48 228,86 Q184,124 140,86 Q96,48 52,86 Q16,122 8,86 Z"
      fill="${EM}" fill-opacity="0.12"/>
    <!-- Aqua glass panels with wave offset -->
    ${Array.from({length:6},(_,i)=>
      `<rect x="${18+i*62}" y="${98+[0,-9,0,-9,0,-9][i]}" width="52" height="58"
        fill="rgba(56,189,248,0.15)" stroke="${EM}" stroke-width="0.6" rx="2"/>`
    ).join('')}
    <!-- Crystal cave entrance arch -->
    <path d="M168,98 Q200,70 232,98" fill="none" stroke="${EM}" stroke-width="3"/>
    <path d="M170,98 Q200,73 230,98 L230,165 L170,165 Z" fill="${GD}" fill-opacity="0.6"/>
    <!-- Blue water base band -->
    <rect x="8" y="158" width="384" height="8" fill="rgba(56,189,248,0.25)" stroke="rgba(56,189,248,0.4)" stroke-width="0.5"/>
    <!-- Cave stalactites hint -->
    ${[185,195,205,215].map((x,i)=>
      `<polygon points="${x-3},98 ${x+3},98 ${x},${105+i*2}" fill="${EMD}" fill-opacity="0.5"/>`
    ).join('')}
    <!-- Signage on flat wave crest -->
    <rect x="145" y="54" width="110" height="11" fill="${EMDK}" rx="2"/>
    <text x="200" y="63" font-family="Arial,sans-serif" font-size="6.2" fill="white" text-anchor="middle" font-weight="700" letter-spacing="1.2">THE VANTAGE CHINHOYI</text>
    <!-- Water reflection -->
    <ellipse cx="200" cy="216" rx="50" ry="5" fill="rgba(56,189,248,0.2)" stroke="rgba(56,189,248,0.3)" stroke-width="0.5"/>
    ${tree(385,193,12,16)} ${tree(6,193,12,16)}
    ${car(80,205)} ${car(260,205)}`;
  }

  else if (id === 9) {
    /* Marondera — Agricultural/green: living roof, timber cladding, market arch */
    body = `
    <!-- Main building body -->
    <rect x="18" y="78" width="364" height="115" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    <!-- Timber-style vertical cladding (lower half) -->
    ${Array.from({length:18},(_,i)=>
      `<rect x="${18+i*21}" y="142" width="15" height="51"
        fill="${['#d97706','#b45309','#92400e','#78350f','#a16207'][i%5]}" fill-opacity="0.3" rx="0.5"/>`
    ).join('')}
    <!-- Glass panels upper section -->
    ${grid(7, 1, 26, 88, 47, 48, 4, 0)}
    <!-- Living green roof -->
    <rect x="18" y="64" width="364" height="16" fill="${EMDK}"/>
    ${Array.from({length:14},(_,i)=>
      `<ellipse cx="${30+i*26}" cy="66" rx="${9+i%3}" ry="${8+i%2}" fill="${i%2===0?'#4ade80':TREE}" opacity="0.92"/>`
    ).join('')}
    <!-- Roof garden soil strip -->
    <rect x="18" y="76" width="364" height="4" fill="#92400e" fill-opacity="0.4"/>
    <!-- Barn/market arch entrance -->
    <path d="M162,142 Q200,108 238,142" fill="${GD}" fill-opacity="0.5" stroke="${EM}" stroke-width="2.5"/>
    ${gp(168,142,64,51,GD)}
    <line x1="200" y1="142" x2="200" y2="193" stroke="${EM}" stroke-width="0.8"/>
    <!-- Signage -->
    ${signage('THE VANTAGE MARONDERA', 18, 78, 364, 12, 200)}
    <!-- Paving grass strips -->
    ${[60,120,180,240,300].map(x=>`<rect x="${x}" y="196" width="3" height="30" fill="#4ade80" fill-opacity="0.45"/>`).join('')}
    ${tree(382,193,16,20)} ${tree(6,193,16,20)} ${tree(50,193,12,16)} ${tree(348,193,12,16)}
    ${car(90,205)} ${car(285,205)}`;
  }

  else {
    /* Bindura (id=10) — Community modern: three linked pavilions + community plaza */
    body = `
    <!-- Left pavilion -->
    <rect x="8" y="100" width="105" height="93" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(2, 2, 16, 109, 38, 36, 5, 5)}
    <!-- Central taller pavilion -->
    <rect x="113" y="66" width="174" height="127" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(3, 3, 121, 78, 50, 33, 4, 4)}
    <!-- Right pavilion (slightly shorter) -->
    <rect x="287" y="110" width="105" height="83" fill="${W}" stroke="${S}" stroke-width="0.8" rx="2"/>
    ${grid(2, 2, 295, 119, 38, 32, 5, 4)}
    <!-- Glass link connectors -->
    <rect x="113" y="120" width="174" height="25" fill="${G}" stroke="${EM}" stroke-width="0.4"/>
    <!-- Community plaza entrance -->
    ${gp(168,156,64,37,GD)}
    <line x1="200" y1="156" x2="200" y2="193" stroke="${EM}" stroke-width="0.8"/>
    <!-- Pavilion signage bands -->
    <rect x="8" y="100" width="105" height="11" fill="${EMD}"/>
    <rect x="113" y="66" width="174" height="12" fill="${EMDK}"/>
    <text x="200" y="76" font-family="Arial,sans-serif" font-size="6.5" fill="white" text-anchor="middle" font-weight="700" letter-spacing="1.5">THE VANTAGE BINDURA</text>
    <rect x="287" y="110" width="105" height="11" fill="${EMD}"/>
    <!-- Community plaza feature -->
    <circle cx="200" cy="200" r="7" fill="none" stroke="${EM}" stroke-width="1.8"/>
    <circle cx="200" cy="200" r="3" fill="${EM}" fill-opacity="0.6"/>
    <!-- Paving pattern -->
    ${Array.from({length:4},(_,i)=>`<line x1="${168+i*16}" y1="193" x2="${168+i*16}" y2="230" stroke="#94a3b8" stroke-width="0.4"/>`).join('')}
    ${tree(383,193,14,18)} ${tree(4,193,14,18)} ${tree(52,193,10,13)} ${tree(348,193,10,13)}
    ${car(76,205)} ${car(292,205)}`;
  }

  return `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    ${sky}${body}
  </svg>`;
}

/* ── Mall Card HTML ──────────────────────────── */
function mallCardHTML(m) {
  const investment = `$${m.investmentUSD}`;
  return `
  <article class="mall-card fade-in" data-id="${m.id}" data-status="${m.status}" data-city="${m.city.toLowerCase()}" tabindex="0" role="button" aria-label="View details for The Vantage ${m.city}">
    <div class="card-header">
      <div class="card-visual" aria-hidden="true">${getMallImage(m)}</div>
      <div class="card-number">${String(m.id).padStart(2, '0')}</div>
      <span class="card-status ${statusClass(m.status)}">${m.status}</span>
    </div>
    <div class="card-body">
      <div class="card-city">${m.province}</div>
      <h3 class="card-name"><span class="brand">The Vantage</span> ${m.city}</h3>
      <div class="card-location">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        ${m.location}
      </div>
      <p class="card-desc">${m.description}</p>
      <div class="card-metrics">
        <div class="metric">
          <div class="metric-val">${fmt(m.size_sqm)}</div>
          <div class="metric-key">m² GLA</div>
        </div>
        <div class="metric">
          <div class="metric-val">${m.stores}</div>
          <div class="metric-key">Stores</div>
        </div>
        <div class="metric">
          <div class="metric-val">${m.estimatedCompletion}</div>
          <div class="metric-key">Est. Open</div>
        </div>
      </div>
      <div class="card-footer">
        <div class="card-invest">Investment <strong>${investment}</strong></div>
        <div class="card-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </div>
    </div>
  </article>`;
}

/* ── Render grid ─────────────────────────────── */
function renderGrid(malls) {
  const grid = $('#mall-grid');
  const noRes = $('#no-results');
  if (!malls.length) {
    grid.innerHTML = '';
    noRes.classList.add('show');
  } else {
    noRes.classList.remove('show');
    grid.innerHTML = malls.map(mallCardHTML).join('');
    observeFadeIns();
    $$('.mall-card').forEach(card => {
      card.addEventListener('click', () => openModal(Number(card.dataset.id)));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(Number(card.dataset.id)); }
      });
    });
  }
}

/* ── Filter & Search ─────────────────────────── */
function applyFilters() {
  const query = ($('#search-input')?.value || '').toLowerCase().trim();
  const filtered = allMalls.filter(m => {
    const matchFilter =
      activeFilter === 'all' ||
      (activeFilter === 'planned'     && m.status === 'Planned') ||
      (activeFilter === 'feasibility' && m.status === 'Feasibility Study') ||
      (activeFilter === 'concept'     && m.status === 'Concept Design');
    const matchSearch =
      !query ||
      m.city.toLowerCase().includes(query) ||
      m.name.toLowerCase().includes(query) ||
      m.province.toLowerCase().includes(query) ||
      m.location.toLowerCase().includes(query);
    return matchFilter && matchSearch;
  });
  renderGrid(filtered);
}

/* ── Modal ───────────────────────────────────── */
function openModal(id) {
  const m = allMalls.find(x => x.id === id);
  if (!m) return;
  const overlay = $('#modal-overlay');
  const pct = phasePercent(m.phase);

  $('#modal-content').innerHTML = `
    <div class="modal-header">
      <div class="modal-header-bg" style="width:100%;height:100%;">${getMallImage(m)}</div>
      <div class="modal-header-overlay"></div>
      <button class="modal-close" id="modal-close-btn" aria-label="Close">✕</button>
      <div class="modal-header-content">
        <span class="card-status modal-status ${statusClass(m.status)}">${m.status}</span>
        <h2 class="modal-title"><span class="brand">The Vantage</span> ${m.city}</h2>
        <div class="modal-location">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${m.location}, ${m.province}
        </div>
      </div>
    </div>
    <div class="modal-body">
      <div class="modal-section">
        <div class="modal-section-title">Overview</div>
        <p class="modal-desc">${m.description}</p>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Key Figures</div>
        <div class="info-grid">
          <div class="info-item"><div class="info-key">Total Investment</div><div class="info-val gold">$${m.investmentUSD}</div></div>
          <div class="info-item"><div class="info-key">Gross Leasable Area</div><div class="info-val">${fmt(m.size_sqm)} m²</div></div>
          <div class="info-item"><div class="info-key">Retail Stores</div><div class="info-val">${m.stores}</div></div>
          <div class="info-item"><div class="info-key">Parking Bays</div><div class="info-val">${fmt(m.parking)}</div></div>
          <div class="info-item"><div class="info-key">Floors</div><div class="info-val">${m.floors}</div></div>
          <div class="info-item"><div class="info-key">Est. Completion</div><div class="info-val gold">${m.estimatedCompletion}</div></div>
        </div>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Development Timeline</div>
        <div class="timeline-bar">
          <span class="timeline-phase">${m.phase}</span>
          <div class="timeline-track"><div class="timeline-fill" style="width:${pct}%"></div></div>
          <span class="timeline-year">${m.estimatedCompletion}</span>
        </div>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Mall Features</div>
        <div class="features-list">${m.features.map(f=>`<span class="feature-tag">${f}</span>`).join('')}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Anchor Tenants</div>
        <div class="anchors-list">${m.anchors.map(a=>`<span class="anchor-tag">${a}</span>`).join('')}</div>
      </div>
    </div>`;

  lastFocused = document.activeElement;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  const closeBtn = $('#modal-close-btn');
  closeBtn.addEventListener('click', closeModal);
  closeBtn.focus({ preventScroll: true });
}

let lastFocused = null;
function closeModal() {
  const overlay = $('#modal-overlay');
  if (!overlay.classList.contains('open')) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
}

/* ── Hero Map SVG ────────────────────────────── */
function buildHeroMap(malls) {
  const mapContainer = $('#hero-map-bg');
  if (!mapContainer) return;
  const cityDots = malls.map(m => {
    const lngRange = [25.0, 33.5], latRange = [-15.3, -22.7];
    const x = ((m.coordinates.lng - lngRange[0]) / (lngRange[1] - lngRange[0])) * 320 + 40;
    const y = ((m.coordinates.lat - latRange[0]) / (latRange[1] - latRange[0])) * 300 + 30;
    return { m, x, y };
  });

  mapContainer.innerHTML = `
  <svg class="map-svg" viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#c9a84c" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#c9a84c" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="200" cy="180" rx="180" ry="150" fill="url(#mapGlow)"/>
    <path d="M 80 60 L 200 40 L 340 80 L 360 140 L 340 220 L 280 280 L 200 310 L 120 280 L 70 220 L 60 150 Z"
      fill="none" stroke="#c9a84c" stroke-width="1.5" stroke-opacity="0.3" stroke-dasharray="4,3"/>
    ${cityDots.map(({ m, x, y }) => `
    <g class="city-dot" data-id="${m.id}" transform="translate(${x},${y})">
      <circle r="18" fill="#c9a84c" fill-opacity="0.08"/>
      <circle r="10" fill="#c9a84c" fill-opacity="0.15"/>
      <circle r="5" fill="#e8c96a" fill-opacity="0.9"/>
      <circle r="5" fill="#c9a84c" opacity="0.4">
        <animate attributeName="r" values="5;14;5" dur="2.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite"/>
      </circle>
      <text x="8" y="-8" font-size="9" fill="#e6edf3" opacity="0.9" font-weight="600">${m.city}</text>
    </g>`).join('')}
    <text x="200" y="340" text-anchor="middle" font-size="10" fill="#8b949e" letter-spacing="4">ZIMBABWE</text>
  </svg>`;

  $$('.city-dot', mapContainer).forEach(dot => {
    dot.addEventListener('click', () => {
      const card = $(`.mall-card[data-id="${dot.dataset.id}"]`);
      if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
  });
}

/* ── Stat counter animation ─────────────────── */
function animateCounter(el, target, suffix = '', prefix = '') {
  const duration = 1800, fps = 60;
  let frame = 0;
  const total = Math.round(duration / (1000 / fps));
  const timer = setInterval(() => {
    frame++;
    const eased = 1 - Math.pow(1 - frame/total, 3);
    const current = Math.round(eased * target);
    el.textContent = prefix + fmt(current) + suffix;
    if (frame >= total) { clearInterval(timer); el.textContent = prefix + fmt(target) + suffix; }
  }, 1000 / fps);
}

/* ── Intersection observer ───────────────────── */
function observeFadeIns() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  $$('.fade-in').forEach(el => obs.observe(el));
}

/* ── Navbar ──────────────────────────────────── */
function initNavbar() {
  const nav = $('nav');
  const links = $$('.nav-links a');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    const sections = ['#home','#malls','#map','#phases'];
    let active = '';
    sections.forEach(s => { const el = $(s); if (el && window.scrollY >= el.offsetTop - 120) active = s; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === active));
  });
  const ham = $('#hamburger');
  const navLinks = $('.nav-links');
  const setMenu = open => {
    navLinks.classList.toggle('open', open);
    ham?.setAttribute('aria-expanded', open ? 'true' : 'false');
    ham?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  ham?.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
  navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
}

/* ── Toast ───────────────────────────────────── */
function showToast(icon, msg) {
  const t = $('#toast');
  if (!t) return;
  t.querySelector('.toast-icon').textContent = icon;
  t.querySelector('.toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ── Smooth scroll ───────────────────────────── */
function initSmoothScroll() {
  $$('a[href^="#"]:not([data-open-mall])').forEach(a => {
    a.addEventListener('click', e => {
      const target = $(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); $('.nav-links')?.classList.remove('open'); }
    });
  });
}

/* ── Phase tags ──────────────────────────────── */
function initPhaseTags() {
  $$('.phase-mall-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const cityName = tag.textContent.replace('The Vantage ', '').trim();
      const mall = allMalls.find(m => m.city === cityName);
      if (mall) openModal(mall.id);
    });
  });
}

/* ── Large map dots ──────────────────────────── */
function initMapDots() {
  $$('.city-dot[data-id]', $('#map')).forEach(dot => {
    dot.addEventListener('click', () => openModal(Number(dot.dataset.id)));
  });
}

/* ── Keyboard ────────────────────────────────── */
function initKeyboard() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.key === '/' && !e.target.closest('input')) { e.preventDefault(); $('#search-input')?.focus(); }
  });
}

/* ── Stats counters ──────────────────────────── */
function initStatsCounters(stats) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      [
        { el: $('#stat-malls'),       val: stats.totalMalls },
        { el: $('#stat-investment'),  val: 169, suffix: 'M', prefix: '$' },
        { el: $('#stat-stores'),      val: stats.totalStores },
        { el: $('#stat-jobs'),        val: stats.totalJobs },
        { el: $('#stat-provinces'),   val: stats.provinces }
      ].forEach(({ el, val, suffix = '', prefix = '' }) => {
        if (el) animateCounter(el, val, suffix, prefix);
      });
    });
  }, { threshold: 0.4 });
  const statsEl = $('#stats-section');
  if (statsEl) obs.observe(statsEl);
}

/* ── Footer year ─────────────────────────────── */
function initFooterYear() {
  const el = $('#footer-year');
  if (el) el.textContent = new Date().getFullYear();
  $('.toast-close')?.addEventListener('click', e => e.currentTarget.parentElement.classList.remove('show'));
}

/* ── Main ────────────────────────────────────── */
async function init() {
  initNavbar();
  initSmoothScroll();
  initKeyboard();
  initFooterYear();

  let data;
  try {
    data = await fetchData();
  } catch (err) {
    console.error('Failed to load Vantage data:', err);
    hideLoader();
    const grid = $('#mall-grid');
    if (grid) {
      grid.innerHTML = `<div class="load-error">
        <div class="no-results-icon">⚠️</div>
        <h3>Couldn't load development data</h3>
        <p>Please check your connection and try again.</p>
        <button class="btn btn-outline" id="retry-load">Retry</button>
      </div>`;
      $('#retry-load')?.addEventListener('click', () => location.reload());
    }
    return;
  }

  allMalls = data.malls;
  window.allMalls = allMalls;

  renderGrid(allMalls);
  buildHeroMap(allMalls);
  initStatsCounters(data.stats);
  initPhaseTags();
  initMapDots();
  observeFadeIns();
  hideLoader();

  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  $('#search-input')?.addEventListener('input', applyFilters);
  $$('[data-open-mall]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    openModal(Number(a.dataset.openMall));
  }));
  $('#modal-overlay')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });

  setTimeout(() => showToast('🏗️', `${data.malls.length} Vantage developments loaded`), 1800);
}

document.addEventListener('DOMContentLoaded', init);
