/* ==========================================================================
   1. Dati Statici del Calendario
   ========================================================================== */
const STORAGE_KEY = 'avvento_3d_it_v1';

// I 5 personaggi estratti in locale nella cartella assets/
const MINI_CHARACTERS = [
  { src: 'assets/gingerbread.jpg', alt: 'Omino di pan di zenzero 3D' },
  { src: 'assets/reindeer.jpg', alt: 'Renna 3D' },
  { src: 'assets/snowman.jpg', alt: 'Pupazzo di neve 3D' },
  { src: 'assets/elf.jpg', alt: 'Elfo natalizio 3D' },
  { src: 'assets/penguin.png', alt: 'Pinguino di Natale 3D' }
];

const GIFT_BOX_IMAGE_URL = 'assets/gift-box.png';

const MEMORY_IMAGE_URL = 'assets/holly-ornament.png';

// Elenco delle 25 sorprese (una per ogni giorno fino a Natale)
const SURPRISES = [
  { day: 1, type: 'Lettera', icon: 'mail', title: 'Primo Giorno di Dicembre', subtitle: 'Un biglietto scritto con il cuore', body: 'Iniziano venticinque mattine speciali insieme: tazze calde, passeggiate lente e piccole sorprese pensate solo per te.' },
  { day: 2, type: 'Playlist', icon: 'music_note', title: 'Note Davanti al Camino', subtitle: '4 brani per una sera d’inverno', body: 'Metti in play la nostra playlist acustica di dicembre: chitarre calde, pianoforte e classici natalizi.' },
  { day: 3, type: 'Ricordo', icon: 'photo_library', title: 'Lo Scorso Inverno in Montagna', subtitle: 'Scatto Polaroid', body: 'Ti ricordi quando cercavamo cioccolata calda e abbiamo trovato quella piccola pasticceria tra i pini?' },
  { day: 4, type: 'Buono Regalo', icon: 'confirmation_number', title: 'Colazione a Letto', subtitle: 'Valido qualsiasi weekend', body: 'Vale per brioche calde, caffè appena fatto e zero sveglie.' },
  { day: 5, type: 'Indovinello', icon: 'psychology', title: 'L’Indovinello d’Inverno', subtitle: 'Piccola sfida natalizia', body: 'Cado senza fare rumore, vesto di bianco ogni tetto e svanisco con il sole. Chi sono? (La neve!)' },
  { day: 6, type: 'Lettera', icon: 'edit_note', title: 'Tre Cose che Amo di Te', subtitle: 'Un pensiero tascabile', body: 'La tua risata, il modo in cui dividi sempre l’ultimo biscotto e la tua calma nei lunghi viaggi.' },
  { day: 7, type: 'Sfida', icon: 'local_cafe', title: 'Serata Cioccolata Speziata', subtitle: 'Rituale della sera', body: 'Missione di stasera: aggiungi un pizzico di cannella alla tazza e spegni il telefono per un’ora.' },
  { day: 8, type: 'Audio', icon: 'graphic_eq', title: 'Messaggio Vocale', subtitle: 'Registrazione da 0:48', body: 'Un breve audio per augurarti una splendida giornata e ricordarti quanto sei speciale.' },
  { day: 9, type: 'Ricordo', icon: 'photo_camera', title: 'Lucine sul Balcone', subtitle: 'Dicembre 2024', body: 'Due fili di luci calde annodati e quaranta minuti di risate con i guanti.' },
  { day: 10, type: 'Buono Regalo', icon: 'movie', title: 'Maratona Film di Natale', subtitle: 'Due film a tua scelta', body: 'Include popcorn caldi, coperta di lana e nessuna interruzione.' },
  { day: 11, type: 'Lettera', icon: 'favorite', title: 'Un Respiro a Metà Mese', subtitle: 'Promemoria gentile', body: 'Dicembre corre veloce: oggi concediti cinque minuti di silenzio davanti alla finestra.' },
  { day: 12, type: 'Playlist', icon: 'headphones', title: 'Jazz di Mezzanotte', subtitle: 'Atmosfera vinile', body: 'Sassofoni morbidi per accompagnare i pacchetti regalo della sera.' },
  { day: 13, type: 'Sfida', icon: 'bakery_dining', title: 'Biscotti Fatti in Casa', subtitle: 'Avventura in cucina', body: 'Stelle di frolla o pan di zenzero: un po’ di farina sul tavolo è d’obbligo.' },
  { day: 14, type: 'Buono Regalo', icon: 'park', title: 'Passeggiata Sotto le Stelle', subtitle: 'Con thermos caldo', body: 'Copriamoci bene e usciamo a cercare Orione sopra i tetti.' },
  { day: 15, type: 'Ricordo', icon: 'auto_awesome', title: 'La Stella Fatta a Mano', subtitle: 'Storia di famiglia', body: 'La nostra piccola stella di feltro storta finisce sempre sul ramo più alto.' },
  { day: 16, type: 'Indovinello', icon: 'extension', title: 'Quiz delle Feste', subtitle: 'Curiosità natalizia', body: 'Quale dolce natalizio aveva in origine la forma di un bastone da pastore? (Il bastoncino di zucchero!)' },
  { day: 17, type: 'Lettera', icon: 'mark_email_read', title: 'Manca Una Settimana', subtitle: 'Biglietto serale', body: 'Solo otto risvegli a Natale. Grazie per rendere luminoso ogni giorno.' },
  { day: 18, type: 'Audio', icon: 'podcasts', title: 'Camino Scoppiettante', subtitle: '15 minuti di relax', body: 'Legno di cedro che scoppietta e vento d’inverno per leggere in pace.' },
  { day: 19, type: 'Buono Regalo', icon: 'spa', title: 'Domenica Senza Impegni', subtitle: 'Zero commissioni', body: 'Oggi penso a tutto io: il tuo unico compito è riposare.' },
  { day: 20, type: 'Ricordo', icon: 'collections', title: 'Pattinaggio sul Ghiaccio', subtitle: 'Ricordo d’inverno', body: 'Per dieci minuti non abbiamo mollato il bordo della pista, ma quanto abbiamo riso!' },
  { day: 21, type: 'Sfida', icon: 'draw', title: 'Un Desiderio per il 2027', subtitle: 'Solstizio d’inverno', body: 'Nella notte più lunga dell’anno, scrivi un sogno da rileggere il prossimo dicembre.' },
  { day: 22, type: 'Playlist', icon: 'library_music', title: 'Cori del Mattino', subtitle: 'Archi e voci', body: 'Armonie classiche per accompagnare il conto alla rovescia finale.' },
  { day: 23, type: 'Lettera', icon: 'volunteer_activism', title: 'Quasi Vigilia', subtitle: 'Nota della sera', body: 'La casa profuma di pino e spezie. Domani sera accendiamo tutte le candele.' },
  { day: 24, type: 'Buono Regalo', icon: 'redeem', title: 'Pigiama della Vigilia', subtitle: 'Tradizione di casa', body: 'Un piccolo pacchetto da aprire stasera prima di andare a dormire.' },
  { day: 25, type: 'Gran Finale', icon: 'celebration', title: 'Buon Natale!', subtitle: 'Sorpresa Speciale del 25 Dicembre', body: 'Tutte le venticinque caselle sono tue! Guarda sotto l’albero per la tua sorpresa reale — e grazie di cuore per questo Natale insieme.' }
];

/* ==========================================================================
   2. Stato dell'Applicazione e Persistenza (localStorage)
   ========================================================================== */
const DEFAULT_STATE = {
  openedDays: [1, 2],
  motionEnabled: true,
  previewDay: '5'
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(saved) };
  } catch (error) {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // Se localStorage non è disponibile (es. modalità privata restrittiva), ignoriamo l'errore
  }
}

/* ==========================================================================
   3. Logica Date e Sblocco Caselle
   ========================================================================== */
function getEffectiveDateInfo() {
  if (state.previewDay !== 'real') {
    const day = parseInt(state.previewDay, 10);
    return { day, isDecember: true };
  }

  const now = new Date();
  // In JavaScript i mesi partono da 0: 11 corrisponde a Dicembre
  return {
    day: now.getDate(),
    isDecember: now.getMonth() === 11
  };
}

function isDoorUnlocked(doorDay) {
  const info = getEffectiveDateInfo();
  if (!info.isDecember) return false;
  return doorDay <= info.day;
}

function getCharacterForDay(day) {
  return MINI_CHARACTERS[(day - 1) % MINI_CHARACTERS.length];
}

/* ==========================================================================
   4. Aggiornamento Interfaccia (UI)
   ========================================================================== */
function updateProgressUI() {
  const openedCount = state.openedDays.length;
  const percent = Math.round((openedCount / SURPRISES.length) * 100);

  document.getElementById('progress-text').textContent = `${openedCount} / ${SURPRISES.length}`;
  document.getElementById('progress-percent').textContent = `${percent}%`;
  document.getElementById('progress-bar').style.width = `${percent}%`;
}

function updateEyebrow() {
  const eyebrow = document.getElementById('status-eyebrow');
  const info = getEffectiveDateInfo();

  if (state.previewDay === '5') {
    eyebrow.textContent = 'Prime 5 caselle sbloccate';
  } else if (state.previewDay !== 'real') {
    eyebrow.textContent = `Anteprima ${info.day} Dicembre`;
  } else if (info.isDecember) {
    eyebrow.textContent = `${info.day} Dicembre`;
  } else {
    eyebrow.textContent = 'Inizia il 1° Dicembre';
  }
}

function updateMotionUI() {
  const root = document.getElementById('app-root');
  const snowLayer = document.getElementById('snow-layer');

  root.classList.toggle('reduce-motion', !state.motionEnabled);
  snowLayer.classList.toggle('is-hidden', !state.motionEnabled);
}

function createDoorButton(item) {
  const unlocked = isDoorUnlocked(item.day);
  const opened = state.openedDays.includes(item.day);
  const isChristmas = item.day === 25;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'door-tile';

  if (isChristmas) {
    btn.classList.add('door--christmas');
  }

  // Applichiamo la classe visiva in base allo stato della casella
  if (opened) {
    btn.classList.add('door--opened');
    btn.setAttribute('aria-label', `Casella ${item.day}: Aperta - ${item.title}`);
  } else if (unlocked) {
    btn.classList.add('door--unlocked');
    btn.setAttribute('aria-label', `Casella ${item.day}: Disponibile`);
  } else {
    btn.classList.add('door--locked');
    btn.setAttribute('aria-label', `Casella ${item.day}: Bloccata fino al ${item.day} dicembre`);
  }

  // Contenuto interno della casella
  if (isChristmas && !opened) {
    btn.innerHTML = `
      <div class="door-christmas-inner">
        <img src="${GIFT_BOX_IMAGE_URL}" alt="Pacco regalo 3D" class="door-christmas-img" onerror="this.style.display='none'">
        <div>
          <span class="door-christmas-title">25 Dicembre</span>
          <span class="door-christmas-sub">${unlocked ? 'Apri il Gran Finale!' : 'Sorpresa di Natale'}</span>
        </div>
      </div>
    `;
  } else if (opened) {
    const character = getCharacterForDay(item.day);
    btn.innerHTML = `
      <span class="door-day-badge">${item.day}</span>
      <img src="${character.src}" alt="${character.alt}" class="door-avatar">
      <span class="door-type">${item.type}</span>
    `;
  } else if (unlocked) {
    btn.innerHTML = `
      <span class="door-dot" aria-hidden="true"></span>
      <span class="door-number">${item.day}</span>
      <span class="door-label">Scopri!</span>
    `;
  } else {
    btn.innerHTML = `
      <span class="material-symbols-outlined" aria-hidden="true">lock</span>
      <span class="door-number">${item.day}</span>
      <span class="door-label">${item.day} Dic</span>
    `;
  }

  btn.addEventListener('click', () => handleDoorClick(item, btn));
  return btn;
}

function renderCalendar() {
  updateProgressUI();
  updateEyebrow();
  updateMotionUI();

  const grid = document.getElementById('doors-grid');
  grid.innerHTML = '';

  SURPRISES.forEach((item) => {
    const doorBtn = createDoorButton(item);
    grid.appendChild(doorBtn);
  });
}

/* ==========================================================================
   5. Gestione Click sulle Caselle e Modali
   ========================================================================== */
function handleDoorClick(item, btnEl) {
  if (!isDoorUnlocked(item.day)) {
    // Piccolo effetto "shake" per indicare che la casella è ancora bloccata
    btnEl.classList.remove('door-shake');
    void btnEl.offsetWidth; // Forza il reflow per riavviare l'animazione CSS
    btnEl.classList.add('door-shake');
    openLockedNotice(item);
    return;
  }

  if (!state.openedDays.includes(item.day)) {
    state.openedDays.push(item.day);
    saveState();
  }

  openSurpriseModal(item);
  renderCalendar();
}

function openLockedNotice(item) {
  const modal = document.getElementById('surprise-modal');
  const charImg = document.getElementById('surprise-char-img');
  const pill = document.getElementById('surprise-type-pill');

  modal.classList.remove('modal--gold');
  charImg.classList.add('is-hidden');

  pill.className = 'modal-pill modal-pill--muted';
  pill.textContent = 'Casella Sigillata';

  document.getElementById('surprise-title').textContent = `Casella ${item.day}`;
  document.getElementById('surprise-subtitle').textContent = `Disponibile dal ${item.day} dicembre`;
  document.getElementById('surprise-body').innerHTML = `
    <div class="locked-notice">
      <span class="locked-icon" aria-hidden="true">
        <span class="material-symbols-outlined">lock</span>
      </span>
      <p>Un po' di pazienza: questa sorpresa si sbloccherà il <strong>${item.day} dicembre</strong>.</p>
    </div>
  `;

  modal.showModal();
}

function renderSurpriseBody(item) {
  const bodyEl = document.getElementById('surprise-body');

  if (item.type === 'Buono Regalo') {
    bodyEl.innerHTML = `
      <div class="ivory-box ivory-box--coupon">
        <div class="ivory-box-header">
          <span class="ivory-title">
            <span class="material-symbols-outlined" aria-hidden="true">${item.icon}</span>
            <span>Buono Speciale</span>
          </span>
          <span class="coupon-tag">#${String(item.day).padStart(2, '0')}</span>
        </div>
        <p>${item.body}</p>
        <button id="redeem-coupon-btn" type="button" class="coupon-btn">Riscatta Buono</button>
      </div>
    `;

    document.getElementById('redeem-coupon-btn').addEventListener('click', (e) => {
      e.currentTarget.textContent = 'Buono Riscattato ✓';
      e.currentTarget.classList.add('coupon-btn--redeemed');
    });
    return;
  }

  if (item.type === 'Playlist' || item.type === 'Audio') {
    bodyEl.innerHTML = `
      <div class="audio-box">
        <div class="audio-row">
          <button id="play-audio-btn" type="button" class="play-btn" aria-label="Riproduci">
            <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
          </button>
          <div>
            <strong>${item.title}</strong>
            <span id="audio-status-label" class="audio-status">Tocca per ascoltare</span>
          </div>
        </div>
        <p>${item.body}</p>
      </div>
    `;

    let isPlaying = false;
    document.getElementById('play-audio-btn').addEventListener('click', (e) => {
      isPlaying = !isPlaying;
      e.currentTarget.querySelector('span').textContent = isPlaying ? 'pause' : 'play_arrow';
      document.getElementById('audio-status-label').textContent = isPlaying ? 'In riproduzione...' : 'In pausa';
    });
    return;
  }

  if (item.type === 'Ricordo') {
    bodyEl.innerHTML = `
      <div class="ivory-box">
        <div class="memory-banner">
          <img src="${MEMORY_IMAGE_URL}" alt="Ricordo natalizio" class="memory-img" onerror="this.style.display='none'">
          <span>${item.subtitle}</span>
        </div>
        <p>${item.body}</p>
      </div>
    `;
    return;
  }

  if (item.type === 'Gran Finale') {
    bodyEl.innerHTML = `
      <div class="finale-box">
        <img src="${GIFT_BOX_IMAGE_URL}" alt="Regalo di Natale" class="finale-img" onerror="this.style.display='none'">
        <p>${item.body}</p>
      </div>
    `;
    return;
  }

  // Formato standard per Lettera, Indovinello e Sfida
  bodyEl.innerHTML = `
    <div class="ivory-box">
      <div class="ivory-box-header">
        <span class="ivory-title">
          <span class="material-symbols-outlined" aria-hidden="true">${item.icon}</span>
          <span>${item.subtitle}</span>
        </span>
      </div>
      <p>${item.body}</p>
    </div>
  `;
}

function openSurpriseModal(item) {
  const modal = document.getElementById('surprise-modal');
  const charImg = document.getElementById('surprise-char-img');
  const pill = document.getElementById('surprise-type-pill');
  const character = getCharacterForDay(item.day);

  modal.classList.add('modal--gold');
  charImg.src = character.src;
  charImg.alt = character.alt;
  charImg.classList.remove('is-hidden');

  pill.className = 'modal-pill';
  pill.textContent = `✨ ${item.type} · Giorno ${item.day}`;

  document.getElementById('surprise-title').textContent = item.title;
  document.getElementById('surprise-subtitle').textContent = `${item.day} Dicembre · ${item.subtitle}`;

  renderSurpriseBody(item);
  modal.showModal();
}

function openArchiveModal() {
  const modal = document.getElementById('archive-modal');
  const list = document.getElementById('archive-list');
  list.innerHTML = '';

  if (state.openedDays.length === 0) {
    list.innerHTML = `
      <div class="archive-empty">
        Non hai ancora aperto nessuna casella. Tocca una delle caselle luminose per iniziare!
      </div>
    `;
    modal.showModal();
    return;
  }

  const sortedDays = [...state.openedDays].sort((a, b) => a - b);
  sortedDays.forEach((dayNum) => {
    const item = SURPRISES.find((s) => s.day === dayNum);
    if (!item) return;

    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'archive-item';
    row.innerHTML = `
      <div class="archive-item-left">
        <span class="material-symbols-outlined" aria-hidden="true">${item.icon}</span>
        <div>
          <span class="archive-item-title">${item.day} Dic · ${item.title}</span>
          <span class="archive-item-type">${item.type}</span>
        </div>
      </div>
      <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
    `;

    row.addEventListener('click', () => {
      modal.close();
      openSurpriseModal(item);
    });

    list.appendChild(row);
  });

  modal.showModal();
}

function openSettingsModal() {
  const modal = document.getElementById('settings-modal');
  document.getElementById('toggle-motion').checked = state.motionEnabled;
  document.getElementById('preview-date-select').value = state.previewDay;
  modal.showModal();
}

/* ==========================================================================
   6. Inizializzazione & Collegamento Eventi
   ========================================================================== */
function initApp() {
  const surpriseModal = document.getElementById('surprise-modal');
  const archiveModal = document.getElementById('archive-modal');
  const settingsModal = document.getElementById('settings-modal');

  // Pulsanti chiusura modali
  document.getElementById('close-surprise-x').addEventListener('click', () => surpriseModal.close());
  document.getElementById('close-surprise-btn').addEventListener('click', () => surpriseModal.close());

  document.getElementById('btn-archive').addEventListener('click', openArchiveModal);
  document.getElementById('btn-footer-archive').addEventListener('click', openArchiveModal);
  document.getElementById('close-archive-x').addEventListener('click', () => archiveModal.close());
  document.getElementById('close-archive-btn').addEventListener('click', () => archiveModal.close());

  document.getElementById('btn-footer-settings').addEventListener('click', openSettingsModal);
  document.getElementById('close-settings-x').addEventListener('click', () => settingsModal.close());
  document.getElementById('close-settings-btn').addEventListener('click', () => settingsModal.close());

  // Controlli nelle Preferenze
  document.getElementById('toggle-motion').addEventListener('change', (e) => {
    state.motionEnabled = e.target.checked;
    saveState();
    updateMotionUI();
  });

  document.getElementById('preview-date-select').addEventListener('change', (e) => {
    state.previewDay = e.target.value;
    saveState();
    renderCalendar();
  });

  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    state.openedDays = [];
    saveState();
    renderCalendar();
    settingsModal.close();
  });

  // Render iniziale della griglia
  renderCalendar();
}

document.addEventListener('DOMContentLoaded', initApp);
