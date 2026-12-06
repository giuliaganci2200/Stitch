/* ==========================================================================
   1. I 4 Passaggi della Storia Iniziale
   ========================================================================== */
const STEPS = [
  {
    img: 'assets/santa.png',
    alt: 'Babbo Natale 3D che saltella e saluta',
    laugh: 'Ho Ho Ho!',
    title: 'Ciao, sono Babbo Natale!',
    body: "Ho preparato un calendario dell'Avvento speciale con 25 piccole sorprese solo per te.",
    cta: 'Continua'
  },
  {
    img: 'assets/gift-box.png',
    alt: 'Pacco regalo natalizio 3D rosso a pois bianchi',
    laugh: 'Ogni mattina!',
    title: 'Una casella al giorno',
    body: 'Dal 1° al 25 dicembre si sbloccherà una nuova sorpresa: lettere, ricordi, musica e buoni regalo.',
    cta: 'Avanti'
  },
  {
    img: 'assets/holly-ornament.png',
    alt: 'Decorazione natalizia 3D con agrifoglio e pallina a righe',
    laugh: 'Collezionali tutti!',
    title: 'Mini personaggi 3D',
    body: 'Dietro ogni casella aperta troverai un simpatico compagno delle feste ad aspettarti.',
    cta: 'Ancora uno!'
  },
  {
    img: 'assets/santa-sleigh.png',
    alt: 'Babbo Natale 3D sulla sua slitta con le renne',
    laugh: '25 Dicembre!',
    title: 'Pronto a iniziare?',
    body: 'Le prime 5 caselle sono già pronte per te. Io salto sulla slitta e ti aspetto a Natale!',
    cta: 'Fai volare Babbo Natale'
  }
];

/* ==========================================================================
   2. Stato e Controllo del Racconto
   ========================================================================== */
function initWelcome() {
  let currentStep = 0;
  let flown = false;

  const stage = document.getElementById('story-stage');
  const appRoot = document.getElementById('app-root');
  const santaImg = document.getElementById('santa-img');
  const laughPill = document.getElementById('santa-laugh');
  const storyTitle = document.getElementById('story-title');
  const storyBody = document.getElementById('story-body');
  const nextBtn = document.getElementById('next-step-btn');
  const nextLabel = document.getElementById('next-step-label');
  const enterLink = document.getElementById('enter-calendar-link');
  const replayBtn = document.getElementById('replay-btn');
  const backStoryBtn = document.getElementById('btn-back-story');

  function showCalendarView() {
    stage.classList.add('is-hidden');
    appRoot.classList.remove('is-hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function showWelcomeView(event) {
    appRoot.classList.add('is-hidden');
    stage.classList.remove('is-hidden');
    resetStory(event);
    if (window.location.hash === '#calendario') {
      history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateDots(activeIndex) {
    for (let i = 0; i < STEPS.length; i++) {
      const dot = document.getElementById(`dot-${i}`);
      dot.classList.remove('story-dot--active', 'story-dot--done');

      if (i === activeIndex) {
        dot.classList.add('story-dot--active');
      } else if (i < activeIndex) {
        dot.classList.add('story-dot--done');
      }
    }
  }

  function applyStep(step) {
    santaImg.style.display = '';
    santaImg.nextElementSibling.hidden = true;
    santaImg.src = step.img;
    santaImg.alt = step.alt;
    laughPill.textContent = step.laugh;
    storyTitle.textContent = step.title;
    storyBody.textContent = step.body;
    nextLabel.textContent = step.cta;
  }

  function hopSanta() {
    santaImg.classList.remove('santa-hop');
    void santaImg.offsetWidth; // Forza il reflow per riavviare l'animazione
    santaImg.classList.add('santa-hop');
  }

  function advanceStory() {
    if (flown) return;

    if (currentStep < STEPS.length - 1) {
      currentStep += 1;
      applyStep(STEPS[currentStep]);
      updateDots(currentStep);
      hopSanta();
      return;
    }

    // Passo finale: Babbo Natale parte sulla slitta e compare il link al calendario
    flown = true;
    laughPill.textContent = 'Buon Natale! Ho Ho Ho!';
    storyTitle.textContent = 'Si parte sulla slitta!';
    storyBody.textContent = 'Il calendario è pronto. Tocca qui sotto per aprire le tue prime caselle.';

    santaImg.classList.remove('santa-bounce', 'santa-hop');
    santaImg.classList.add('santa-fly-off');

    nextBtn.classList.add('is-hidden');
    enterLink.classList.remove('is-hidden');
    replayBtn.classList.remove('is-hidden');
  }

  function resetStory(event) {
    if (event) event.stopPropagation();
    flown = false;
    currentStep = 0;

    applyStep(STEPS[0]);
    santaImg.classList.remove('santa-fly-off', 'santa-hop');
    santaImg.classList.add('santa-bounce');
    updateDots(0);

    nextBtn.classList.remove('is-hidden');
    enterLink.classList.add('is-hidden');
    replayBtn.classList.add('is-hidden');
  }

  // Click ovunque sullo stage per avanzare, escludendo link finale e tasto ripeti
  stage.addEventListener('click', (event) => {
    if (event.target.closest('a') || event.target.closest('#replay-btn')) return;
    advanceStory();
  });

  enterLink.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.hash = 'calendario';
    showCalendarView();
  });

  if (backStoryBtn) {
    backStoryBtn.addEventListener('click', showWelcomeView);
  }

  replayBtn.addEventListener('click', resetStory);

  if (window.location.hash === '#calendario') {
    showCalendarView();
  }
}

document.addEventListener('DOMContentLoaded', initWelcome);
