/* =========================================================
   DESAFIO DA ACENTUAÇÃO — script.js
   Lógica do jogo: navegação de telas, cronômetro, vidas,
   pontuação, sons (Web Audio API), confete/estrelas em canvas,
   ranking em localStorage e modo quadro-negro.
   ========================================================= */

(() => {
  "use strict";

  /* ---------- constantes ---------- */
  const TOTAL_QUESTIONS = 30;
  const TIME_PER_QUESTION = 15; // segundos
  const MAX_LIVES = 3;
  const POINTS_PER_HIT = 100;
  const RANKING_KEY = "acentuacao_ranking_v1";
  const SETTINGS_KEY = "acentuacao_settings_v1";

  /* ---------- estado do jogo ---------- */
  let state = {
    order: [],          // índices das perguntas nesta partida
    currentIndex: 0,     // posição atual dentro de "order"
    score: 0,
    lives: MAX_LIVES,
    correctCount: 0,
    wrongCount: 0,
    timeLeft: TIME_PER_QUESTION,
    timerId: null,
    answered: false,
    startTimestamp: null,
    playerName: "Jogador",
    log: []               // histórico de respostas para revisão
  };

  let settings = {
    sound: true,
    theme: "light"
  };

  /* ---------- elementos ---------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const screens = $$(".screen");
  const chalkMotif = $("#chalk-motif");
  const fxCanvas = $("#fx-canvas");
  const ctx = fxCanvas.getContext("2d");

  /* =========================================================
     NAVEGAÇÃO ENTRE TELAS
     ========================================================= */
  function goTo(screenName){
    screens.forEach(s => s.classList.toggle("active", s.dataset.screen === screenName));
    if (screenName === "ranking") renderRanking();
    window.scrollTo({top:0, behavior:"smooth"});
  }

  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn){
      playClickSound();
      goTo(navBtn.dataset.nav);
    }
  });

  /* =========================================================
     CONFIGURAÇÕES (som / tema) + PERSISTÊNCIA
     ========================================================= */
  function loadSettings(){
    try{
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
      if (saved) settings = { ...settings, ...saved };
    }catch(e){ /* localStorage indisponível ou dado inválido: mantém padrão */ }
    applySettings();
  }

  function saveSettings(){
    try{ localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }
    catch(e){ /* ignora falha de armazenamento */ }
  }

  function applySettings(){
    document.documentElement.classList.toggle("dark", settings.theme === "dark");
    $("#btn-theme").textContent = settings.theme === "dark" ? "☀️" : "🌙";
    $("#btn-sound").textContent = settings.sound ? "🔊" : "🔇";
    $("#setting-sound").checked = settings.sound;
    $("#setting-theme").checked = settings.theme === "dark";
  }

  $("#btn-theme").addEventListener("click", () => {
    settings.theme = settings.theme === "dark" ? "light" : "dark";
    applySettings(); saveSettings();
  });
  $("#btn-sound").addEventListener("click", () => {
    settings.sound = !settings.sound;
    applySettings(); saveSettings();
  });
  $("#setting-theme").addEventListener("change", (e) => {
    settings.theme = e.target.checked ? "dark" : "light";
    applySettings(); saveSettings();
  });
  $("#setting-sound").addEventListener("change", (e) => {
    settings.sound = e.target.checked;
    applySettings(); saveSettings();
  });
  $("#btn-clear-ranking").addEventListener("click", () => {
    if (confirm("Apagar todo o ranking salvo?")){
      localStorage.removeItem(RANKING_KEY);
      renderRanking();
    }
  });

  /* =========================================================
     SONS — gerados via Web Audio API (sem arquivos externos)
     ========================================================= */
  let audioCtx = null;
  function getAudioCtx(){
    if (!audioCtx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    return audioCtx;
  }

  function beep(freq, duration, type = "sine", startGain = 0.18, delay = 0){
    if (!settings.sound) return;
    const ac = getAudioCtx();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(startGain, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function playCorrectSound(){
    beep(523.25, 0.14, "triangle", 0.2, 0);
    beep(659.25, 0.16, "triangle", 0.2, 0.1);
    beep(783.99, 0.22, "triangle", 0.2, 0.2);
  }
  function playWrongSound(){
    beep(220, 0.25, "sawtooth", 0.15, 0);
    beep(160, 0.3, "sawtooth", 0.15, 0.12);
  }
  function playClickSound(){
    beep(440, 0.06, "square", 0.08, 0);
  }
  function playGameOverSound(){
    beep(392, 0.2, "sawtooth", 0.15, 0);
    beep(329.6, 0.2, "sawtooth", 0.15, 0.18);
    beep(261.6, 0.35, "sawtooth", 0.15, 0.36);
  }
  function playVictorySound(){
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => beep(f, 0.2, "triangle", 0.18, i * 0.12));
  }

  /* =========================================================
     FUNDO — acentos gráficos flutuando (assinatura visual)
     ========================================================= */
  function spawnChalkMotif(){
    const glyphs = ["´", "`", "^", "~", "ç", "ã", "é", "ú"];
    const count = window.innerWidth < 640 ? 10 : 18;
    chalkMotif.innerHTML = "";
    for (let i = 0; i < count; i++){
      const span = document.createElement("span");
      span.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      span.style.left = `${Math.random() * 100}%`;
      span.style.top = `${Math.random() * 100}%`;
      span.style.fontSize = `${2 + Math.random() * 3.5}rem`;
      span.style.animationDuration = `${14 + Math.random() * 14}s`;
      span.style.animationDelay = `-${Math.random() * 10}s`;
      chalkMotif.appendChild(span);
    }
  }

  /* =========================================================
     CANVAS FX — confete e estrelas
     ========================================================= */
  function resizeCanvas(){
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  let particles = [];
  let fxRunning = false;

  function launchConfetti(originX, originY){
    const colors = ["#21B39F", "#FFC94A", "#FF5D73", "#7C5CFC", "#2A6F97"];
    for (let i = 0; i < 40; i++){
      particles.push({
        type: "confetti",
        x: originX, y: originY,
        vx: (Math.random() - 0.5) * 8,
        vy: -Math.random() * 7 - 3,
        size: 5 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        life: 0,
        maxLife: 90 + Math.random() * 30
      });
    }
    startFxLoop();
  }

  function launchStars(originX, originY){
    for (let i = 0; i < 14; i++){
      const angle = (Math.PI * 2 * i) / 14;
      particles.push({
        type: "star",
        x: originX, y: originY,
        vx: Math.cos(angle) * (2 + Math.random() * 3),
        vy: Math.sin(angle) * (2 + Math.random() * 3),
        size: 10 + Math.random() * 8,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.2,
        life: 0,
        maxLife: 40 + Math.random() * 20
      });
    }
    startFxLoop();
  }

  function drawStar(px, py, size, rotation){
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let i = 0; i < 5; i++){
      const outerAngle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      const innerAngle = outerAngle + Math.PI / 5;
      ctx.lineTo(Math.cos(outerAngle) * size, Math.sin(outerAngle) * size);
      ctx.lineTo(Math.cos(innerAngle) * size * 0.45, Math.sin(innerAngle) * size * 0.45);
    }
    ctx.closePath();
    ctx.fillStyle = "#FFC94A";
    ctx.fill();
    ctx.restore();
  }

  function startFxLoop(){
    if (fxRunning) return;
    fxRunning = true;
    requestAnimationFrame(fxTick);
  }

  function fxTick(){
    ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter(p => p.life < p.maxLife);

    particles.forEach(p => {
      p.life++;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.type === "confetti" ? 0.18 : 0.05;
      p.rotation += p.vr;
      const fade = 1 - p.life / p.maxLife;

      if (p.type === "confetti"){
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalAlpha = fade;
        drawStar(p.x, p.y, p.size, p.rotation);
        ctx.restore();
      }
    });

    if (particles.length > 0){
      requestAnimationFrame(fxTick);
    } else {
      fxRunning = false;
      ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    }
  }

  /* =========================================================
     INÍCIO DE PARTIDA
     ========================================================= */
  $("#btn-start-game").addEventListener("click", startGame);
  $("#btn-retry-gameover").addEventListener("click", startGame);
  $("#btn-retry-result").addEventListener("click", startGame);

  function startGame(){
    const nameInput = $("#player-name").value.trim();
    state.playerName = nameInput || "Jogador";

    state.order = QUESTIONS.map((_, i) => i); // ordem fixa (em ordem), conforme especificação
    state.currentIndex = 0;
    state.score = 0;
    state.lives = MAX_LIVES;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.answered = false;
    state.startTimestamp = Date.now();
    state.log = [];

    updateHud();
    goTo("game");
    renderQuestion();
  }

  /* =========================================================
     RENDERIZAÇÃO DE PERGUNTA
     ========================================================= */
  function renderQuestion(){
    state.answered = false;
    const qIndex = state.order[state.currentIndex];
    const q = QUESTIONS[qIndex];

    $("#hud-question-num").textContent = state.currentIndex + 1;
    $("#progress-fill").style.width = `${(state.currentIndex / TOTAL_QUESTIONS) * 100}%`;

    const badge = $("#difficulty-badge");
    const badgeMap = {
      facil: { label: "🟢 Fácil", cls: "facil" },
      medio: { label: "🟡 Médio", cls: "medio" },
      dificil: { label: "🔴 Difícil", cls: "dificil" }
    };
    const badgeInfo = badgeMap[q.difficulty] || badgeMap.facil;
    badge.textContent = badgeInfo.label;
    badge.className = `difficulty-badge ${badgeInfo.cls}`;

    $("#question-text").textContent = q.question;

    const grid = $("#options-grid");
    grid.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${escapeHtml(opt)}`;
      btn.addEventListener("click", () => handleAnswer(i, btn));
      grid.appendChild(btn);
    });

    $("#explanation-box").classList.remove("show");
    removeStamp();

    resetTimer();
  }

  function escapeHtml(str){
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* =========================================================
     CRONÔMETRO
     ========================================================= */
  const CIRCUMFERENCE = 2 * Math.PI * 45;

  function resetTimer(){
    clearInterval(state.timerId);
    state.timeLeft = TIME_PER_QUESTION;
    updateTimerDisplay();
    state.timerId = setInterval(tickTimer, 1000);
  }

  function tickTimer(){
    state.timeLeft--;
    updateTimerDisplay();
    if (state.timeLeft <= 0){
      clearInterval(state.timerId);
      if (!state.answered) handleTimeout();
    }
  }

  function updateTimerDisplay(){
    $("#timer-number").textContent = Math.max(state.timeLeft, 0);
    const ring = $("#timer-ring-fg");
    const ratio = Math.max(state.timeLeft, 0) / TIME_PER_QUESTION;
    ring.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - ratio)}`;
    ring.classList.toggle("warning", state.timeLeft <= 5);
  }

  function handleTimeout(){
    if (state.answered) return;
    state.answered = true;
    const qIndex = state.order[state.currentIndex];
    const q = QUESTIONS[qIndex];

    // marca visualmente a alternativa correta, sem selecionar nenhuma
    const buttons = $$("#options-grid .option-btn");
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) b.classList.add("correct");
    });

    registerResult(false, null, q);
    loseLife();
    showExplanation(q, false);
  }

  /* =========================================================
     RESPOSTA DO JOGADOR
     ========================================================= */
  function handleAnswer(selectedIndex, btnEl){
    if (state.answered) return;
    state.answered = true;
    clearInterval(state.timerId);

    const qIndex = state.order[state.currentIndex];
    const q = QUESTIONS[qIndex];
    const isCorrect = selectedIndex === q.correct;

    const buttons = $$("#options-grid .option-btn");
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) b.classList.add("correct");
      if (i === selectedIndex && !isCorrect) b.classList.add("wrong");
    });

    registerResult(isCorrect, selectedIndex, q);

    if (isCorrect){
      state.score += POINTS_PER_HIT;
      state.correctCount++;
      updateHud();
      playCorrectSound();
      const rect = btnEl.getBoundingClientRect();
      launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
      launchStars(rect.left + rect.width / 2, rect.top + rect.height / 2);
      showStamp("´");
    } else {
      playWrongSound();
      loseLife();
    }

    showExplanation(q, isCorrect);
  }

  function registerResult(isCorrect, selectedIndex, q){
    state.log.push({
      question: q.question,
      options: q.options,
      correct: q.correct,
      selected: selectedIndex,
      isCorrect,
      explanation: q.explanation,
      difficulty: q.difficulty
    });
    if (!isCorrect) state.wrongCount++;
  }

  function loseLife(){
    state.lives--;
    updateHud();
    $("#hud-lives").classList.add("shake-lives");
    setTimeout(() => $("#hud-lives").classList.remove("shake-lives"), 500);
  }

  function showExplanation(q, isCorrect){
    $("#explanation-text").textContent = q.explanation;
    $("#explanation-box").classList.add("show");

    const nextBtn = $("#btn-next-question");
    nextBtn.textContent = (state.currentIndex + 1 >= TOTAL_QUESTIONS) ? "Ver resultado ▶" : "Próxima pergunta ▶";

    if (state.lives <= 0){
      nextBtn.textContent = "Continuar ▶";
    }
  }

  function showStamp(glyph){
    const card = $("#question-card");
    const stamp = document.createElement("div");
    stamp.className = "stamp";
    stamp.textContent = glyph;
    card.appendChild(stamp);
    requestAnimationFrame(() => stamp.classList.add("play"));
    setTimeout(() => stamp.remove(), 650);
  }
  function removeStamp(){
    $$(".stamp").forEach(s => s.remove());
  }

  /* =========================================================
     AVANÇAR / FINALIZAR
     ========================================================= */
  $("#btn-next-question").addEventListener("click", () => {
    playClickSound();
    if (state.lives <= 0){
      endGameOver();
      return;
    }
    state.currentIndex++;
    if (state.currentIndex >= TOTAL_QUESTIONS){
      endGameResult();
    } else {
      renderQuestion();
    }
  });

  function updateHud(){
    $("#hud-lives").textContent = "❤️".repeat(Math.max(state.lives, 0)) + "🖤".repeat(MAX_LIVES - Math.max(state.lives, 0));
    $("#hud-score").textContent = `⭐ ${state.score}`;
  }

  function endGameOver(){
    clearInterval(state.timerId);
    playGameOverSound();
    $("#gameover-score").textContent = state.score;
    saveToRanking();
    goTo("gameover");
  }

  function endGameResult(){
    clearInterval(state.timerId);
    const totalSeconds = Math.round((Date.now() - state.startTimestamp) / 1000);
    const accuracy = Math.round((state.correctCount / TOTAL_QUESTIONS) * 100);

    $("#result-score").textContent = state.score;
    $("#result-correct").textContent = state.correctCount;
    $("#result-wrong").textContent = state.wrongCount;
    $("#result-accuracy").textContent = `${accuracy}%`;
    $("#result-time").textContent = formatTime(totalSeconds);

    const medal = getMedal(accuracy);
    $("#medal-emoji").textContent = medal.emoji;
    $("#medal-title").textContent = medal.label;

    saveToRanking();

    if (accuracy >= 60){
      playVictorySound();
      setTimeout(() => launchConfetti(window.innerWidth / 2, window.innerHeight / 3), 200);
    }

    goTo("result");
    renderReview();
  }

  function getMedal(accuracy){
    if (accuracy >= 90) return { emoji: "🥇", label: "Ouro" };
    if (accuracy >= 70) return { emoji: "🥈", label: "Prata" };
    return { emoji: "🥉", label: "Bronze" };
  }

  function formatTime(totalSeconds){
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  }

  /* =========================================================
     RANKING (localStorage)
     ========================================================= */
  function saveToRanking(){
    try{
      const list = JSON.parse(localStorage.getItem(RANKING_KEY)) || [];
      list.push({ name: state.playerName, score: state.score, date: new Date().toISOString() });
      list.sort((a, b) => b.score - a.score);
      localStorage.setItem(RANKING_KEY, JSON.stringify(list.slice(0, 10)));
    }catch(e){ /* armazenamento indisponível: ranking não é salvo */ }
  }

  function renderRanking(){
    let list = [];
    try{ list = JSON.parse(localStorage.getItem(RANKING_KEY)) || []; }
    catch(e){ list = []; }

    const listEl = $("#ranking-list");
    const emptyEl = $("#ranking-empty");
    listEl.innerHTML = "";

    if (list.length === 0){
      emptyEl.style.display = "block";
      return;
    }
    emptyEl.style.display = "none";

    list.forEach(entry => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="ranking-name">${escapeHtml(entry.name)}</span><span class="ranking-score">${entry.score} pts</span>`;
      listEl.appendChild(li);
    });
  }

  /* =========================================================
     REVISÃO DE RESPOSTAS
     ========================================================= */
  $("#btn-review").addEventListener("click", () => {
    playClickSound();
    goTo("review");
  });

  function renderReview(){
    const container = $("#review-list");
    container.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    state.log.forEach((entry, idx) => {
      const div = document.createElement("div");
      div.className = "review-item" + (entry.isCorrect ? "" : " is-wrong");

      const userAnswerText = entry.selected === null
        ? "Não respondida (tempo esgotado)"
        : `${letters[entry.selected]}) ${entry.options[entry.selected]}`;

      const badgeMap = { facil: "🟢 Fácil", medio: "🟡 Médio", dificil: "🔴 Difícil" };
      const badgeLabel = badgeMap[entry.difficulty] || "";

      div.innerHTML = `
        <p class="review-q">${idx + 1}. [${badgeLabel}] ${escapeHtml(entry.question)}</p>
        <p class="review-a ${entry.isCorrect ? "user-correct" : "user-wrong"}">Sua resposta: ${escapeHtml(userAnswerText)}</p>
        ${!entry.isCorrect ? `<p class="review-a user-correct">Correta: ${letters[entry.correct]}) ${escapeHtml(entry.options[entry.correct])}</p>` : ""}
        <p class="review-exp">${escapeHtml(entry.explanation)}</p>
      `;
      container.appendChild(div);
    });
  }

  /* =========================================================
     INICIALIZAÇÃO
     ========================================================= */
  function init(){
    loadSettings();
    spawnChalkMotif();
    goTo("home");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
