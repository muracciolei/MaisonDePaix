import { COURSE, TIPS, LEVEL_NAMES } from './content.js';
import {
  loadState, saveState, clearState, defaultState, dayKey, MAX_HEARTS,
  refillHearts, registerHeartLoss, registerActivity,
} from './db.js';
import { playSound, speak, stopSpeaking, hasSpeech } from './media.js';

const app = document.getElementById('app');
const toastRegion = document.getElementById('toast-region');
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const UNIT_COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ff4b4b', '#00cd9c'];
const TYPE_LABELS = {
  choice: 'Elegí la respuesta',
  write: 'Escribí en francés',
  bank: 'Armá la frase',
  listen: 'Escuchá y elegí',
  match: 'Emparejá',
};

const LESSONS = COURSE.units.flatMap((unit, unitIndex) =>
  unit.lessons.map((lesson, lessonIndex) => ({
    ...lesson,
    unit,
    unitIndex,
    lessonIndex,
    globalIndex: COURSE.units.slice(0, unitIndex).reduce((n, u) => n + u.lessons.length, 0) + lessonIndex,
  }))
);
const LESSON_BY_ID = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

let state = defaultState();
let installPrompt = null;
let lesson = null;

// ---------- Utilidades ----------

const esc = (value) => String(value ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

const norm = (value) => String(value ?? '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[’‘`]/g, "'")
  .replace(/[¿?¡!.,;:]/g, '')
  .replace(/\s+/g, ' ')
  .trim();

const shuffle = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const sample = (array, count) => shuffle(array).slice(0, count);

function toast(message, kind = 'info') {
  const el = document.createElement('div');
  el.className = `toast toast-${kind}`;
  el.textContent = message;
  toastRegion.appendChild(el);
  setTimeout(() => el.classList.add('is-hiding'), 2600);
  setTimeout(() => el.remove(), 3100);
}

function go(path) {
  const target = `#/${path.replace(/^\/?#?\/?/, '')}`;
  if (location.hash === target) render();
  else location.hash = target;
}

function persist() {
  return saveState(state);
}

function levelInfo() {
  const level = Math.min(LEVEL_NAMES.length - 1, Math.floor(state.xp / 100));
  const current = state.xp % 100;
  return { name: LEVEL_NAMES[level], current, next: level >= LEVEL_NAMES.length - 1 ? 100 : 100, level };
}

function isUnlocked(item) {
  const index = LESSONS.findIndex((lessonItem) => lessonItem.id === item.id);
  if (index < 0) return false;
  if (index === 0) return true;
  return Boolean(state.completed[LESSONS[index - 1].id]);
}

function nextLesson() {
  return LESSONS.find((item) => !state.completed[item.id]) || LESSONS[LESSONS.length - 1];
}

function completedCount() {
  return LESSONS.filter((item) => state.completed[item.id]).length;
}

function accuracy() {
  if (!state.stats.totalAnswers) return 0;
  return Math.round((state.stats.correctAnswers / state.stats.totalAnswers) * 100);
}

function levelPercent() {
  const info = levelInfo();
  return Math.round((info.current / info.next) * 100);
}

function dailyQuote() {
  const index = Array.from(dayKey()).reduce((n, char) => n + char.charCodeAt(0), 0);
  return TIPS[index % TIPS.length];
}

// ---------- Estructura general ----------

function topbar(active) {
  return `
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#/" aria-label="MaisonLingo, ir al inicio">
          <span class="brand-mark" aria-hidden="true">🦉</span>
          <span>Maison<span class="brand-accent">Lingo</span></span>
        </a>
        <div class="top-stats" aria-label="Tus estadísticas">
          <span class="pill pill-streak" title="Racha de días">🔥 ${state.streak.count}</span>
          <span class="pill pill-hearts" title="Vidas">❤️ ${state.hearts}</span>
          <span class="pill pill-xp" title="Experiencia">⭐ ${state.xp}</span>
        </div>
      </div>
    </header>`;
}

function bottomNav(active) {
  const items = [
    ['home', '🏠', 'Inicio'],
    ['learn', '📚', 'Aprender'],
    ['practice', '🏃', 'Práctica'],
    ['profile', '👤', 'Perfil'],
  ];
  return `
    <nav class="bottom-nav" aria-label="Navegación principal">
      ${items.map(([id, icon, label]) => `
        <a href="#/${id}" class="nav-item ${active === id ? 'is-active' : ''}"
           ${active === id ? 'aria-current="page"' : ''}>
          <span class="nav-icon" aria-hidden="true">${icon}</span>
          <span>${label}</span>
        </a>`).join('')}
    </nav>`;
}

function shell(view, active) {
  app.innerHTML = `
    <div class="shell">
      ${topbar(active)}
      <main class="view" id="view">${view}</main>
      ${bottomNav(active)}
    </div>`;
}

function sectionTitle(title, subtitle = '') {
  return `<div class="section-heading"><h2>${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</div>`;
}

// ---------- Pantallas ----------

function renderHome() {
  const next = nextLesson();
  const done = completedCount();
  const goalPct = Math.min(100, Math.round((state.daily.xp / state.dailyGoal) * 100));
  const greeting = new Date().getHours() < 12 ? 'Buen día' : new Date().getHours() < 20 ? 'Buenas tardes' : 'Buenas noches';
  const installable = Boolean(installPrompt);
  const level = levelInfo();

  shell(`
    <section class="hero card">
      <div class="hero-copy">
        <span class="eyebrow">${greeting}${state.name ? `, ${esc(state.name)}` : ', che'}</span>
        <h1>¿Vamos a hablar francés?</h1>
        <p>Un ratito por día y vas a meterle. Tu curso va desde el español argentino, sin vueltas.</p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-action="continue">
            ${done ? 'Seguir aprendiendo' : 'Empezar ahora'} <span aria-hidden="true">→</span>
          </button>
          ${installable ? '<button class="btn btn-ghost" data-action="install">Instalar app</button>' : ''}
        </div>
        <p class="hero-next">Próxima lección: <strong>${esc(next.unit.title)} · ${esc(next.title)}</strong></p>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="mascot-big">🦉</div>
        <div class="speech-bubble">Bonjour !</div>
        <div class="flag-ribbon" aria-hidden="true"><i></i><i></i><i></i></div>
      </div>
    </section>

    <section class="stats-grid" aria-label="Resumen de progreso">
      <article class="card stat-card">
        <span class="stat-icon">🔥</span>
        <strong>${state.streak.count} ${state.streak.count === 1 ? 'día' : 'días'}</strong>
        <span>Racha actual</span>
        <small>Mejor: ${state.streak.best}</small>
      </article>
      <article class="card stat-card">
        <span class="stat-icon">⭐</span>
        <strong>${state.xp} XP</strong>
        <span>${esc(level.name)}</span>
        <div class="mini-progress"><i style="width:${levelPercent()}%"></i></div>
      </article>
      <article class="card stat-card">
        <span class="stat-icon">✅</span>
        <strong>${done}/${LESSONS.length}</strong>
        <span>Lecciones</span>
        <small>${accuracy()}% de aciertos</small>
      </article>
    </section>

    <section class="card goal-card">
      <div class="goal-head">
        <div>
          <h2>Meta de hoy</h2>
          <p>${state.daily.xp} de ${state.dailyGoal} XP · ${goalPct}%</p>
        </div>
        <span class="goal-badge">🎯 ${state.dailyGoal} XP</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${goalPct}%"></div></div>
      <p class="goal-note">${goalPct >= 100 ? '¡Meta cumplida! Hoy te ganaste un mate. 🇫🇷' : `Te faltan ${Math.max(0, state.dailyGoal - state.daily.xp)} XP. Una lección suele dar 10.`}</p>
    </section>

    <section class="home-grid">
      <article class="card action-card">
        <div class="action-icon review">🔁</div>
        <div>
          <h3>Repasar errores</h3>
          <p>${state.mistakes.length ? `Tenés ${state.mistakes.length} ejercicios para afianzar.` : 'Cuando te equivoques, van a aparecer acá.'}</p>
        </div>
        <button class="btn btn-outline" data-action="practice" data-mode="review">Ir</button>
      </article>
      <article class="card action-card">
        <div class="action-icon listen">🎧</div>
        <div>
          <h3>Práctica rápida</h3>
          <p>5 ejercicios surtidos, sin compromiso.</p>
        </div>
        <button class="btn btn-outline" data-action="practice" data-mode="mixed">Ir</button>
      </article>
    </section>

    <section class="tip-card">
      <span class="tip-quote">“</span>
      <p>${esc(dailyQuote())}</p>
      <span class="tip-sign">— MaisonLingo</span>
    </section>
  `, 'home');
}

function lessonNode(item, color) {
  const done = state.completed[item.id];
  const unlocked = isUnlocked(item);
  const current = !done && unlocked;
  const stateName = done ? 'done' : current ? 'current' : 'locked';
  const icon = done ? '✓' : unlocked ? esc(item.icon || '📖') : '🔒';
  return `
    <button class="path-node ${stateName}" style="--node-color:${color}"
            data-action="start-lesson" data-id="${esc(item.id)}"
            ${unlocked ? '' : 'disabled'}
            aria-label="${esc(item.title)}${unlocked ? '' : ' (bloqueada)'}">
      <span class="node-circle">${icon}</span>
      <span class="node-label">${esc(item.title)}</span>
      ${done ? `<span class="node-score">${done.score}%</span>` : ''}
    </button>`;
}

function renderLearn() {
  const done = completedCount();
  shell(`
    ${sectionTitle('Tu camino', `${done} de ${LESSONS.length} lecciones completadas. Argentina → Francia, paso a paso.`)}
    <div class="course-progress">
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round((done / LESSONS.length) * 100)}%"></div></div>
    </div>
    <div class="units">
      ${COURSE.units.map((unit, ui) => {
        const unitDone = unit.lessons.filter((l) => state.completed[l.id]).length;
        const color = UNIT_COLORS[ui % UNIT_COLORS.length];
        return `
          <section class="unit-card" style="--unit-color:${color}">
            <header class="unit-header">
              <span class="unit-icon" aria-hidden="true">${esc(unit.icon)}</span>
              <div class="unit-heading">
                <h2>Unidad ${ui + 1}: ${esc(unit.title)}</h2>
                <p>${esc(unit.subtitle)}</p>
              </div>
              <span class="unit-count">${unitDone}/${unit.lessons.length}</span>
            </header>
            <div class="unit-path">
              ${unit.lessons.map((lessonItem) => lessonNode(lessonItem, color)).join('')}
            </div>
          </section>`;
      }).join('')}
    </div>
    <p class="path-footer">💡 Las lecciones se desbloquean cuando completás la anterior. ¡No hay apuro!</p>
  `, 'learn');
}

function renderPractice() {
  shell(`
    ${sectionTitle('Práctica', 'Repetir es la mejor forma de que las palabras se queden.')}
    <div class="practice-hero card">
      <div>
        <span class="eyebrow">Sala de entrenamiento</span>
        <h2>¿Qué querés practicar hoy?</h2>
        <p>Todo lo que hagas acá también suma XP.</p>
      </div>
      <span class="practice-emoji" aria-hidden="true">🏋️</span>
    </div>
    <div class="practice-list">
      <article class="card practice-item">
        <span class="practice-icon review">🔁</span>
        <div><h3>Tus errores</h3><p>${state.mistakes.length ? `${state.mistakes.length} ejercicios guardados para repasar.` : 'Todavía no guardamos errores. ¡Casi no es mérito!'}</p></div>
        <button class="btn btn-outline" data-action="practice" data-mode="review" ${state.mistakes.length ? '' : 'disabled'}>Empezar</button>
      </article>
      <article class="card practice-item">
        <span class="practice-icon listen">🎧</span>
        <div><h3>Oído afinado</h3><p>Solo ejercicios para escuchar francés y reconocerlo.</p></div>
        <button class="btn btn-outline" data-action="practice" data-mode="listen">Empezar</button>
      </article>
      <article class="card practice-item">
        <span class="practice-icon mixed">🎲</span>
        <div><h3>Mezcla completa</h3><p>Un poco de todo lo que viste hasta ahora.</p></div>
        <button class="btn btn-outline" data-action="practice" data-mode="mixed">Empezar</button>
      </article>
    </div>
    <p class="path-footer">Las vidas se recuperen solas: una cada 30 minutos. ${MAX_HEARTS - state.hearts > 0 ? `Te faltan ${MAX_HEARTS - state.hearts}.` : 'Estás lleno de vidas.'}</p>
  `, 'practice');
}

function renderProfile() {
  const level = levelInfo();
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const key = dayKey(date);
    return {
      key,
      label: ['D', 'L', 'M', 'M', 'J', 'V', 'S'][date.getDay()],
      xp: state.history[key] || 0,
      today: key === dayKey(),
    };
  });
  const max = Math.max(10, ...days.map((d) => d.xp));
  const badges = [
    ['🌱', 'Primer paso', completedCount() >= 1],
    ['🔥', 'Racha de 3', state.streak.best >= 3],
    ['📚', '10 lecciones', completedCount() >= 10],
    ['🎧', 'Oído afinado', state.stats.listenCorrect >= 10],
    ['⭐', '100 XP', state.xp >= 100],
    ['🏆', 'Curso completo', completedCount() === LESSONS.length],
  ];

  shell(`
    ${sectionTitle('Tu perfil', 'Todo lo que lograste queda guardado en este dispositivo.')}
    <section class="card profile-card">
      <div class="avatar" aria-hidden="true">🦉</div>
      <div class="profile-id">
        <h2>${state.name ? esc(state.name) : 'Estudiante'}</h2>
        <p>Nivel ${level.level + 1} · ${esc(level.name)}</p>
        <div class="mini-progress"><i style="width:${levelPercent()}%"></i></div>
        <small>${level.current}/${level.next} XP para el siguiente nivel</small>
      </div>
      <a class="btn btn-ghost" href="#/settings">Ajustes</a>
    </section>

    <section class="stats-grid profile-stats">
      <article class="card stat-card"><strong>${state.xp}</strong><span>XP total</span></article>
      <article class="card stat-card"><strong>${state.streak.best}</strong><span>Mejor racha</span></article>
      <article class="card stat-card"><strong>${completedCount()}</strong><span>Lecciones</span></article>
      <article class="card stat-card"><strong>${accuracy()}%</strong><span>Precisión</span></article>
    </section>

    <section class="card week-card">
      <div class="week-head"><h2>Tu semana</h2><span>XP por día</span></div>
      <div class="week-chart">
        ${days.map((d) => `
          <div class="week-day ${d.today ? 'is-today' : ''}" title="${d.xp} XP el ${d.key}">
            <div class="week-bar-wrap"><div class="week-bar" style="height:${Math.max(4, (d.xp / max) * 100)}%"></div></div>
            <span>${d.label}</span>
          </div>`).join('')}
      </div>
    </section>

    <section class="card badges-card">
      <h2>Insignias</h2>
      <div class="badges">
        ${badges.map(([icon, label, earned]) => `
          <div class="badge ${earned ? 'is-earned' : ''}" title="${earned ? 'Desbloqueada' : 'Aún no desbloqueada'}">
            <span>${icon}</span><small>${label}</small>
          </div>`).join('')}
      </div>
    </section>
  `, 'profile');
}

function toggleRow(label, description, key, checked) {
  return `
    <label class="setting-row">
      <span><strong>${label}</strong><small>${description}</small></span>
      <input type="checkbox" data-setting="${key}" ${checked ? 'checked' : ''} />
      <span class="switch" aria-hidden="true"></span>
    </label>`;
}

function renderSettings() {
  const s = state.settings;
  shell(`
    ${sectionTitle('Ajustes', 'Poné MaisonLingo a tu medida.')}
    <section class="card settings-card">
      <h2>General</h2>
      <label class="setting-row name-row">
        <span><strong>Tu nombre</strong><small>Así te vamos a saludar</small></span>
        <input type="text" id="player-name" maxlength="24" placeholder="Che..." value="${esc(state.name)}" />
      </label>
      ${toggleRow('Sonidos', 'Soniditos al acertar y al equivocarte.', 'sound', s.sound)}
      ${toggleRow('Audio automático', 'Escuchar la frase al abrir un ejercicio.', 'autoPlay', s.autoPlay)}
      ${toggleRow('Modo oscuro', 'Para estudiar de noche.', 'dark', s.dark)}
    </section>

    <section class="card settings-card">
      <h2>Voz francesa</h2>
      <label class="setting-range">
        <span><strong>Velocidad</strong><small>${Math.round(s.rate * 100)}%</small></span>
        <input type="range" id="voice-rate" min="0.6" max="1.3" step="0.1" value="${s.rate}" />
      </label>
      <button class="btn btn-outline full" data-action="test-voice">🔊 Probar voz</button>
      ${hasSpeech() ? '' : '<p class="setting-warning">Este navegador no tiene síntesis de voz. El resto de la app funciona igual.</p>'}
    </section>

    <section class="card settings-card">
      <h2>Meta diaria</h2>
      <div class="goal-options">
        ${[5, 10, 15, 20].map((n) => `<button class="chip ${state.dailyGoal === n ? 'is-selected' : ''}" data-action="set-goal" data-value="${n}">${n} XP</button>`).join('')}
      </div>
    </section>

    <section class="card settings-card">
      <h2>Instalación</h2>
      <p class="setting-copy">MaisonLingo es una PWA: podés instalarla en el celular o la compu y usarla sin internet.</p>
      <button class="btn btn-primary full" data-action="install">${installPrompt ? 'Instalar MaisonLingo' : 'Cómo instalarla'}</button>
      ${installPrompt ? '' : '<p class="setting-warning">En Chrome: menú ⋮ → “Instalar aplicación”. En iPhone: Compartir → “Agregar a pantalla de inicio”.</p>'}
    </section>

    <section class="card settings-card danger-zone">
      <h2>Progreso</h2>
      <p class="setting-copy">Tu progreso vive en IndexedDB en este dispositivo. Borrarlo no se puede deshacer.</p>
      <button class="btn btn-danger full" data-action="reset-progress">Borrar todo el progreso</button>
    </section>
    <p class="version-note">MaisonLingo v1.0.0 · Hecho con cariño para los que aprendemos francés desde Argentina.</p>
  `, 'settings');
}

// ---------- Motor de lecciones ----------

function createLesson(source, mode = 'lesson') {
  return {
    id: source.id,
    title: source.title,
    exercises: source.exercises,
    mode,
    index: 0,
    phase: 'question',
    selected: null,
    skipped: false,
    wasCorrect: false,
    bank: { pool: [], slots: [] },
    match: { selectedLeft: null, matched: [], wrong: null, lostHeart: false },
    spokenFor: -1,
    correctCount: 0,
    reviewResults: {},
    earned: 0,
    startedAt: Date.now(),
  };
}

function currentExercise() {
  return lesson.exercises[lesson.index];
}

function resetExerciseState() {
  const ex = currentExercise();
  lesson.selected = null;
  lesson.skipped = false;
  lesson.wasCorrect = false;
  if (ex.type === 'bank') lesson.bank = { pool: shuffle(ex.tokens), slots: [] };
  if (ex.type === 'match') {
    lesson.match = {
      selectedLeft: null,
      matched: [],
      wrong: null,
      lostHeart: false,
      orderLeft: shuffle(ex.pairs.map((_, i) => i)),
      orderRight: shuffle(ex.pairs.map((_, i) => i)),
    };
  }
}

function startLesson(id) {
  const source = LESSON_BY_ID.get(id);
  if (!source) return toast('No encontramos esa lección.', 'error');
  if (!isUnlocked(source)) return toast('Terminá la lección anterior para desbloquear esta.', 'error');
  lesson = createLesson(source, 'lesson');
  resetExerciseState();
  go(`lesson/${id}`);
}

function startPractice(mode) {
  let exercises = [];
  if (mode === 'review') {
    exercises = state.mistakes.slice(0, 6).map(({ exercise }) => exercise).filter(Boolean);
  } else if (mode === 'listen') {
    exercises = LESSONS.flatMap((l) => l.exercises).filter((e) => e.type === 'listen').slice(0, 5);
  } else {
    const pool = LESSONS.flatMap((l) => l.exercises);
    exercises = sample(pool, 5);
  }
  if (!exercises.length) return toast('No hay ejercicios disponibles para esa práctica.', 'error');
  lesson = createLesson({ id: 'practice', title: 'Práctica', exercises }, 'practice');
  resetExerciseState();
  go('lesson/practice');
}

function canCheck() {
  const ex = currentExercise();
  if (lesson.phase === 'feedback') return false;
  if (ex.type === 'choice' || ex.type === 'listen') return lesson.selected !== null;
  if (ex.type === 'write') return Boolean($('#write-input')?.value.trim());
  if (ex.type === 'bank') return lesson.bank.slots.length > 0;
  if (ex.type === 'match') return lesson.match.matched.length === ex.pairs.length;
  return false;
}

function storeMistake(exercise) {
  state.mistakes = state.mistakes.filter((item) => item.exercise.id !== exercise.id);
  state.mistakes.unshift({ exercise, at: Date.now() });
  state.mistakes = state.mistakes.slice(0, 40);
}

function speakText(text) {
  if (!hasSpeech()) return toast('Este navegador no puede reproducir la voz.', 'error');
  speak(text, state.settings.rate);
}

function exerciseBody(ex) {
  const feedback = lesson.phase === 'feedback';
  if (ex.type === 'choice' || ex.type === 'listen') {
    return `
      ${ex.type === 'listen' ? `
        <button class="audio-button" data-action="speak" data-text="${esc(ex.audioText)}" aria-label="Escuchar frase">
          <span aria-hidden="true">🔊</span><span>Escuchar otra vez</span>
        </button>` : ''}
      <div class="options">
        ${ex.options.map((option, i) => {
          const isCorrect = feedback && i === ex.answer;
          const isWrongPick = feedback && lesson.selected === i && !isCorrect;
          return `<button class="option ${lesson.selected === i ? 'is-selected' : ''} ${isCorrect ? 'is-correct' : ''} ${isWrongPick ? 'is-wrong' : ''}"
                    data-action="select-option" data-index="${i}" ${feedback ? 'disabled' : ''}>
                    <span class="option-key">${'ABCD'[i] || i + 1}</span>
                    <span>${esc(option)}</span>
                  </button>`;
        }).join('')}
      </div>`;
  }

  if (ex.type === 'write') {
    return `
      <button class="audio-button small" data-action="speak" data-text="${esc(ex.answer)}" aria-label="Escuchar respuesta">
        <span aria-hidden="true">🔊</span><span>Escuchar</span>
      </button>
      <div class="write-area">
        <input id="write-input" class="write-input" type="text" autocomplete="off" spellcheck="false"
               placeholder="Escribí acá..." value="" ${feedback ? 'disabled' : ''}
               aria-label="Tu respuesta en francés" />
        ${feedback ? `<div class="write-reveal">Respuesta: <strong>${esc(ex.answer)}</strong></div>` : ''}
      </div>`;
  }

  if (ex.type === 'bank') {
    return `
      <button class="audio-button small" data-action="speak" data-text="${esc(ex.answer)}" aria-label="Escuchar frase">
        <span aria-hidden="true">🔊</span><span>Escuchar</span>
      </button>
      <div class="bank-area">
        <div class="bank-slots ${lesson.bank.slots.length ? '' : 'is-empty'}">
          ${lesson.bank.slots.length
            ? lesson.bank.slots.map((token, i) => `<button class="token token-in" data-action="bank-remove" data-index="${i}" ${feedback ? 'disabled' : ''}>${esc(token)}</button>`).join('')
            : '<span class="slot-hint">Tocá las palabras para armar la frase</span>'}
        </div>
        <div class="bank-pool">
          ${lesson.bank.pool.map((token, i) => `<button class="token ${feedback ? 'is-ghost' : ''}" data-action="bank-add" data-index="${i}" ${feedback ? 'disabled' : ''}>${esc(token)}</button>`).join('')}
        </div>
      </div>`;
  }

  if (ex.type === 'match') {
    const m = lesson.match;
    return `
      <div class="match-grid">
        <div class="match-column">
          ${m.orderLeft.map((i) => `<button class="match-item ${m.matched.includes(i) ? 'is-matched' : ''} ${m.selectedLeft === i ? 'is-selected' : ''} ${m.wrong?.left === i ? 'is-wrong' : ''}"
              data-action="match-left" data-index="${i}" ${m.matched.includes(i) || feedback ? 'disabled' : ''}>${esc(ex.pairs[i][0])}</button>`).join('')}
        </div>
        <div class="match-column">
          ${m.orderRight.map((i) => `<button class="match-item ${m.matched.includes(i) ? 'is-matched' : ''} ${m.wrong?.right === i ? 'is-wrong' : ''}"
              data-action="match-right" data-index="${i}" ${m.matched.includes(i) || feedback ? 'disabled' : ''}>${esc(ex.pairs[i][1])}</button>`).join('')}
        </div>
      </div>
      ${m.matched.length ? `<p class="match-progress">${m.matched.length}/${ex.pairs.length} pares encontrados</p>` : '<p class="match-progress">Tocá una frase francesa y después su traducción.</p>'}`;
  }
  return '';
}

function answerForDisplay(ex) {
  if (ex.type === 'choice' || ex.type === 'listen') return ex.options[ex.answer];
  if (ex.type === 'bank') return ex.answer;
  if (ex.type === 'write') return ex.answer;
  if (ex.type === 'match') return ex.pairs.map(([a, b]) => `${a} = ${b}`).join(' · ');
  return '';
}

function footerMarkup(ex, isLast) {
  if (lesson.phase === 'feedback') {
    const good = lesson.wasCorrect;
    const title = good ? '¡Excelente!' : lesson.skipped ? 'No pasa nada' : 'Casi, casi…';
    const sub = good
      ? (ex.explanation || '¡Seguí así!')
      : `La respuesta era <strong>${esc(answerForDisplay(ex))}</strong>${ex.explanation ? `<br>${esc(ex.explanation)}` : ''}`;
    return `
      <div class="feedback ${good ? 'feedback-good' : 'feedback-bad'}">
        <div class="feedback-icon" aria-hidden="true">${good ? '✅' : '❌'}</div>
        <div class="feedback-copy"><strong>${title}</strong><p>${sub}</p></div>
        <button class="btn ${good ? 'btn-primary' : 'btn-red'}" data-action="feedback-next">${isLast ? 'Terminar' : 'Continuar'}</button>
      </div>`;
  }
  return `
    <div class="lesson-controls">
      <button class="text-button" data-action="skip">No lo sé</button>
      <button class="btn btn-primary" data-action="check" ${canCheck() ? '' : 'disabled'}>Comprobar</button>
    </div>`;
}

function lessonScreen() {
  const ex = currentExercise();
  const progress = Math.round((lesson.index / lesson.exercises.length) * 100);
  return `
    <div class="lesson-screen">
      <header class="lesson-header">
        <button class="icon-button" data-action="close-lesson" aria-label="Salir de la lección">✕</button>
        <div class="lesson-progress" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
          <div class="lesson-progress-fill" style="width:${progress}%"></div>
        </div>
        <span class="lesson-hearts" aria-label="Vidas">❤️ ${state.hearts}</span>
      </header>
      <div class="lesson-body">
        <span class="exercise-type">${esc(TYPE_LABELS[ex.type] || 'Ejercicio')}</span>
        <h1 class="exercise-prompt">${esc(ex.prompt)}</h1>
        ${ex.hint && lesson.phase !== 'feedback' ? `<p class="exercise-hint">💡 ${esc(ex.hint)}</p>` : ''}
        ${exerciseBody(ex)}
      </div>
      <footer class="lesson-footer">${footerMarkup(ex, lesson.index === lesson.exercises.length - 1)}</footer>
    </div>`;
}

function summaryScreen() {
  const total = lesson.exercises.length;
  const pct = Math.round((lesson.correctCount / total) * 100);
  return `
    <div class="lesson-screen summary-screen">
      <div class="confetti-layer" id="confetti-layer" aria-hidden="true"></div>
      <header class="lesson-header">
        <button class="icon-button" data-action="close-lesson" aria-label="Salir">✕</button>
        <div class="lesson-progress"><div class="lesson-progress-fill" style="width:100%"></div></div>
        <span class="lesson-hearts">❤️ ${state.hearts}</span>
      </header>
      <div class="summary-content">
        <div class="trophy" aria-hidden="true">${pct === 100 ? '🏆' : '🎉'}</div>
        <h1>${lesson.mode === 'practice' ? '¡Práctica terminada!' : '¡Lección completada!'}</h1>
        <p class="summary-sub">${pct === 100 ? 'Impecable, che. Te ganaste un aplauso bien francés.' : 'Buen trabajo. Lo que falló queda guardado para repasar.'}</p>
        <div class="summary-stats">
          <div><strong>+${lesson.earned}</strong><span>XP ganados</span></div>
          <div><strong>${pct}%</strong><span>Aciertos</span></div>
          <div><strong>${lesson.correctCount}/${total}</strong><span>Ejercicios</span></div>
        </div>
        ${state.streak.count > 1 ? `<p class="summary-streak">🔥 Llevás ${state.streak.count} días seguidos.</p>` : ''}
      </div>
      <footer class="lesson-footer lesson-controls">
        <a class="btn btn-outline" href="#/learn">Volver al camino</a>
        <button class="btn btn-primary" data-action="close-lesson">Listo</button>
      </footer>
    </div>`;
}

function heartsScreen() {
  return `
    <div class="lesson-screen hearts-screen">
      <header class="lesson-header">
        <button class="icon-button" data-action="close-lesson" aria-label="Salir">✕</button>
        <div class="lesson-progress"><div class="lesson-progress-fill" style="width:${Math.round((lesson.index / lesson.exercises.length) * 100)}%"></div></div>
        <span class="lesson-hearts">❤️ 0</span>
      </header>
      <div class="hearts-content">
        <div class="trophy" aria-hidden="true">💚</div>
        <h1>Se te acabaron las vidas</h1>
        <p>Pasó, no es una boludez. Respirá, que las vidas se recargan solas cada 30 minutos.</p>
        <p class="hearts-note">Si no querés esperar, te damos 3 vidas para seguir ahora mismo.</p>
      </div>
      <footer class="lesson-footer lesson-controls">
        <a class="btn btn-outline" href="#/home">Volver al inicio</a>
        <button class="btn btn-primary" data-action="retry-hearts">Seguir aprendiendo</button>
      </footer>
    </div>`;
}

function renderLesson(param) {
  if (!lesson || (lesson.id !== param && !(param === 'practice' && lesson.mode === 'practice'))) {
    const source = LESSON_BY_ID.get(param);
    if (!source) {
      lesson = null;
      return go('learn');
    }
    lesson = createLesson(source, 'lesson');
    resetExerciseState();
  }
  document.body.classList.add('lesson-mode');

  if (lesson.phase === 'summary') app.innerHTML = summaryScreen();
  else if (lesson.phase === 'hearts') app.innerHTML = heartsScreen();
  else app.innerHTML = lessonScreen();

  if (lesson.phase === 'summary') launchConfetti();

  if (lesson.phase === 'question' && lesson.exercises[lesson.index].type === 'listen'
      && state.settings.autoPlay && lesson.spokenFor !== lesson.index) {
    lesson.spokenFor = lesson.index;
    const activeLesson = lesson;
    const text = lesson.exercises[lesson.index].audioText;
    setTimeout(() => {
      if (lesson === activeLesson && lesson.phase === 'question') speak(text, state.settings.rate);
    }, 250);
  }
}

function launchConfetti() {
  const layer = $('#confetti-layer');
  if (!layer) return;
  const colors = ['#58cc02', '#1cb0f6', '#ff9600', '#ff4b4b', '#ce82ff'];
  for (let i = 0; i < 45; i += 1) {
    const piece = document.createElement('i');
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
  }
  setTimeout(() => layer.replaceChildren(), 3600);
}

function finishLesson() {
  const total = lesson.exercises.length;
  const isLesson = lesson.mode === 'lesson';
  const xp = isLesson ? 10 + (lesson.correctCount === total ? 5 : 0) : 5;
  lesson.earned = xp;
  registerActivity(state, xp, isLesson);

  if (isLesson) {
    state.completed[lesson.id] = {
      score: Math.round((lesson.correctCount / total) * 100),
      at: Date.now(),
    };
  } else {
    state.stats.practiceSessions += 1;
    state.mistakes = state.mistakes.filter((item) => !lesson.reviewResults[item.exercise.id]);
  }
  lesson.phase = 'summary';
  playSound('complete', state.settings.sound);
  persist();
}

function checkAnswer() {
  if (!canCheck()) return;
  const ex = currentExercise();
  let correct = false;

  if (ex.type === 'choice' || ex.type === 'listen') {
    correct = lesson.selected === ex.answer;
  } else if (ex.type === 'write') {
    const typed = norm($('#write-input')?.value);
    correct = typed === norm(ex.answer) || (ex.alternatives || []).some((alt) => norm(alt) === typed);
  } else if (ex.type === 'bank') {
    correct = norm(lesson.bank.slots.join(' ')) === norm(ex.answer);
  } else if (ex.type === 'match') {
    correct = lesson.match.matched.length === ex.pairs.length;
  }

  lesson.wasCorrect = correct;
  lesson.phase = 'feedback';
  state.stats.totalAnswers += 1;

  if (correct) {
    lesson.correctCount += 1;
    state.stats.correctAnswers += 1;
    if (ex.type === 'listen') state.stats.listenCorrect += 1;
    if (lesson.mode === 'practice') lesson.reviewResults[ex.id] = true;
    playSound('correct', state.settings.sound);
    state.mistakes = state.mistakes.filter((item) => item.exercise.id !== ex.id);
  } else {
    registerHeartLoss(state);
    storeMistake(ex);
    playSound('wrong', state.settings.sound);
  }
  persist();
  renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
}

function skipExercise() {
  const ex = currentExercise();
  lesson.phase = 'feedback';
  lesson.skipped = true;
  lesson.wasCorrect = false;
  state.stats.totalAnswers += 1;
  storeMistake(ex);
  persist();
  renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
}

function advance() {
  if (state.hearts <= 0) {
    lesson.phase = 'hearts';
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }
  if (lesson.index + 1 < lesson.exercises.length) {
    lesson.index += 1;
    resetExerciseState();
    lesson.phase = 'question';
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }
  finishLesson();
  renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
}

// ---------- Router y eventos ----------

function currentRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [name, param] = raw.split('/');
  return { name: name || 'home', param };
}

function render() {
  stopSpeaking();
  const { name, param } = currentRoute();
  if (name === 'lesson') return renderLesson(param);

  document.body.classList.remove('lesson-mode');
  lesson = null;
  applyTheme();
  switch (name) {
    case 'learn': renderLearn(); break;
    case 'practice': renderPractice(); break;
    case 'profile': renderProfile(); break;
    case 'settings': renderSettings(); break;
    default: renderHome();
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.settings.dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',
    state.settings.dark ? '#1c1c1c' : '#1cb0f6');
}

async function tryInstall() {
  if (!installPrompt) {
    toast('Usá el menú del navegador → “Instalar aplicación” para tener MaisonLingo en el celular.', 'info');
    return;
  }
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
}

document.addEventListener('click', async (event) => {
  const target = event.target.closest('[data-action]');
  if (!target || target.disabled) return;
  const { action } = target.dataset;

  if (action === 'continue') return go(`lesson/${nextLesson().id}`);
  if (action === 'start-lesson') return startLesson(target.dataset.id);
  if (action === 'practice') return startPractice(target.dataset.mode);
  if (action === 'install') return tryInstall();

  if (action === 'close-lesson') {
    const inProgress = lesson && lesson.phase !== 'summary' && lesson.phase !== 'hearts' && lesson.index > 0;
    if (inProgress && !window.confirm('¿Querés salir? Vas a perder el progreso de esta lección.')) return;
    lesson = null;
    return go('learn');
  }

  if (action === 'select-option' && lesson?.phase === 'question') {
    lesson.selected = Number(target.dataset.index);
    playSound('tap', state.settings.sound);
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }

  if (action === 'check') return checkAnswer();
  if (action === 'skip') return skipExercise();
  if (action === 'feedback-next') return advance();

  if (action === 'speak') return speakText(target.dataset.text);

  if (action === 'bank-add' && lesson?.phase === 'question') {
    const [token] = lesson.bank.pool.splice(Number(target.dataset.index), 1);
    if (token) lesson.bank.slots.push(token);
    playSound('tap', state.settings.sound);
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }
  if (action === 'bank-remove' && lesson?.phase === 'question') {
    const [token] = lesson.bank.slots.splice(Number(target.dataset.index), 1);
    if (token) lesson.bank.pool.push(token);
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }

  if (action === 'match-left' && lesson?.phase === 'question') {
    lesson.match.selectedLeft = Number(target.dataset.index);
    lesson.match.wrong = null;
    playSound('tap', state.settings.sound);
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }
  if (action === 'match-right' && lesson?.phase === 'question') {
    const m = lesson.match;
    if (m.selectedLeft === null) return toast('Primero tocá la frase en francés.', 'info');
    const right = Number(target.dataset.index);
    if (m.selectedLeft === right) {
      m.matched.push(right);
      m.selectedLeft = null;
      m.wrong = null;
      playSound('correct', state.settings.sound);
      if (currentExercise().type === 'listen') state.stats.listenCorrect += 1;
    } else {
      m.wrong = { left: m.selectedLeft, right };
      if (!m.lostHeart) {
        registerHeartLoss(state);
        m.lostHeart = true;
        storeMistake(currentExercise());
        persist();
        playSound('wrong', state.settings.sound);
      }
      const activeLesson = lesson;
      setTimeout(() => {
        if (lesson === activeLesson && lesson?.match) {
          lesson.match.wrong = null;
          lesson.match.selectedLeft = null;
          renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
        }
      }, 700);
    }
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }

  if (action === 'retry-hearts') {
    state.hearts = 3;
    state.lastHeartLoss = Date.now();
    lesson.phase = 'question';
    await persist();
    return renderLesson(lesson.mode === 'practice' ? 'practice' : lesson.id);
  }

  if (action === 'set-goal') {
    state.dailyGoal = Number(target.dataset.value);
    await persist();
    renderSettings();
    return toast(`Meta diaria: ${state.dailyGoal} XP`, 'success');
  }

  if (action === 'test-voice') return speakText("Bonjour ! J'apprends le français. Très bien !");

  if (action === 'reset-progress') {
    const ok = window.confirm('¿Borrar todo tu progreso? Esta acción no se puede deshacer.');
    if (!ok) return;
    const ok2 = window.confirm('¿Seguro? Se van tus XP, rachas y lecciones completadas.');
    if (!ok2) return;
    await clearState();
    state = defaultState();
    applyTheme();
    await persist();
    go('home');
    return toast('Progreso borrado. Empezamos de cero, como corresponde.', 'success');
  }
});

document.addEventListener('change', async (event) => {
  const setting = event.target.dataset?.setting;
  if (setting) {
    state.settings[setting] = event.target.checked;
    if (setting === 'dark') applyTheme();
    await persist();
    toast('Ajuste guardado', 'success');
  }
  if (event.target.id === 'player-name') {
    state.name = event.target.value.trim().slice(0, 24);
    await persist();
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'write-input') {
    const checkButton = document.querySelector('[data-action="check"]');
    if (checkButton) checkButton.disabled = !event.target.value.trim();
  }
  if (event.target.id === 'voice-rate') {
    const value = Number(event.target.value);
    state.settings.rate = value;
    const label = event.target.closest('.setting-range')?.querySelector('small');
    if (label) label.textContent = `${Math.round(value * 100)}%`;
    persist();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target.id === 'write-input') {
    event.preventDefault();
    checkAnswer();
  }
});

window.addEventListener('hashchange', render);
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  if (currentRoute().name === 'home') renderHome();
});

// ---------- Arranque ----------

async function init() {
  state = await loadState();
  refillHearts(state);
  applyTheme();
  render();
  await persist();

  if ('serviceWorker' in navigator) {
    const registerSW = () => navigator.serviceWorker.register('./sw.js').catch((error) =>
      console.warn('[MaisonLingo] No se pudo registrar el service worker:', error));
    if (document.readyState === 'complete') registerSW();
    else window.addEventListener('load', registerSW, { once: true });
  }
}

init();
