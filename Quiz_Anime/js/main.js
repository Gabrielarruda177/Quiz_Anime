// ===== DATA =====
const QUESTIONS = {
  jjk: [
    { q: "Qual é a técnica inata de Yuji Itadori?", opts: ["Divergent Fist", "Black Flash", "Piercing Blood", "Divergent Sigma"], a: 0 },
    { q: "Quem é o rei das maldições que habita o corpo de Yuji?", opts: ["Mahito", "Jogo", "Ryomen Sukuna", "Hanami"], a: 2 },
    { q: "Qual é a técnica do domínio de Gojo Satoru?", opts: ["Coffin of the Iron Mountain", "Idle Death Gamble", "Infinite Void", "Malevolent Shrine"], a: 2 },
    { q: "Qual escola Yuji, Megumi e Nobara frequentam?", opts: ["Escola de Magia Jujutsu de Kyoto", "Escola Técnica Metropolitana de Jujutsu de Tóquio", "Academia Jujutsu de Osaka", "Colégio de Feiticeiros Sendai"], a: 1 },
    { q: "Qual é a técnica herdada de Megumi Fushiguro?", opts: ["Limitless", "Ten Shadows Technique", "Straw Doll Technique", "Divergent Fist"], a: 1 },
    { q: "Quantos dedos de Sukuna existem ao total?", opts: ["15", "18", "20", "24"], a: 2 },
    { q: "Qual é o grau máximo de um feiticeiro em Jujutsu Kaisen?", opts: ["Grau 1", "Grau Especial", "Grau 0", "Grau Supremo"], a: 1 },
    { q: "Quem é o professor e supervisor do trio principal?", opts: ["Nanami Kento", "Gojo Satoru", "Yaga Masamichi", "Ijichi Kiyotaka"], a: 1 },
    { q: "Qual maldição especial usa manipulação de corpo e Idle Transfiguration?", opts: ["Jogo", "Hanami", "Mahito", "Dagon"], a: 2 },
    { q: "Qual é o nome do domínio de expansão de Sukuna?", opts: ["Infinite Void", "Malevolent Shrine", "Coffin of the Iron Mountain", "Horizon of the Captivating Skandha"], a: 1 },
  ],
  ds: [
    { q: "Qual é o nome completo do protagonista de Demon Slayer?", opts: ["Tanjiro Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira", "Tomioka Giyu"], a: 0 },
    { q: "Qual respiração Tanjiro domina profundamente durante a série?", opts: ["Respiração da Água", "Respiração do Sol", "Respiração da Fera", "Respiração do Trovão"], a: 1 },
    { q: "Quem é o líder supremo dos demônios em Demon Slayer?", opts: ["Akaza", "Doma", "Kokushibo", "Muzan Kibutsuji"], a: 3 },
    { q: "Qual é o nome do ancestral de Tanjiro que foi o primeiro a usar a Respiração do Sol?", opts: ["Yoriichi Tsugikuni", "Kokushibo", "Gyomei Himejima", "Sanemi Shinazugawa"], a: 0 },
    { q: "Qual respiração Zenitsu domina completamente?", opts: ["Respiração do Vento", "Respiração do Trovão", "Respiração da Água", "Respiração da Fera"], a: 1 },
    { q: "Como se chama a organização que combate os demônios?", opts: ["Corpo de Caça", "Hashira Corps", "Pilar da Lua", "Kisatsutai (Corpo de Matadores de Demônios)"], a: 3 },
    { q: "Qual é o poder especial de Nezuko?", opts: ["Ela pode falar com humanos", "Não precisa de sangue humano e tem chamas demônicas", "Ela pode andar à luz do sol", "Ela pode usar respiração"], a: 1 },
    { q: "Qual é o nome da técnica definitiva da Respiração do Sol?", opts: ["Forma Décima Terceira", "Flor Carmesim da Dança do Fogo", "Forma Décima Primeira da Água", "Ciclo Solar Total"], a: 0 },
    { q: "Quem é a Hashira do Amor?", opts: ["Mitsuri Kanroji", "Shinobu Kocho", "Kanao Tsuyuri", "Aoi Kanzaki"], a: 0 },
    { q: "Qual foi o demônio que destruiu a família de Tanjiro?", opts: ["Akaza", "Doma", "Muzan Kibutsuji", "Rui"], a: 2 },
  ]
};

const RANKS = {
  jjk: [
    { min:0,max:3,icon:"💀",title:"Grau 4",desc:"Ainda aprendendo o básico das técnicas malditas. Continue treinando, jovem feiticeiro." },
    { min:4,max:6,icon:"⚔️",title:"Grau 2",desc:"Conhecimento sólido sobre o mundo das maldições. Você tem potencial!" },
    { min:7,max:8,icon:"🌀",title:"Grau 1",desc:"Impressionante domínio das técnicas malditas! Quase um feiticeiro de grau especial." },
    { min:9,max:10,icon:"♾️",title:"Grau Especial",desc:"Você domina o infinito! Seu conhecimento de Jujutsu Kaisen é de grau especial!" },
  ],
  ds: [
    { min:0,max:3,icon:"🌱",title:"Novato Kasugai",desc:"Você está apenas começando a trilha do caçador. Treine mais as respirações!" },
    { min:4,max:6,icon:"🗡️",title:"Caçador de Demônios",desc:"Bom conhecimento do mundo de Kimetsu no Yaiba. Continue avançando!" },
    { min:7,max:8,icon:"🌸",title:"Pilar em Treinamento",desc:"Excelente! Você já demonstra o nível de um Hashira!" },
    { min:9,max:10,icon:"☀️",title:"Hashira Lendário",desc:"Perfeito! Você conhece Demon Slayer como Yoriichi dominava a Respiração do Sol!" },
  ]
};

// ===== STATE =====
let state = {
  anime: null, 
  player: '', 
  current: 0, 
  score: 0, 
  answered: false,
  questions: [], 
  userAnswers: [],
  shuffledOpts: []
};

// ===== PARTICLES =====
function initParticles() {
  const c = document.getElementById('particles');
  if (!c) return;
  const colors = ['#8e44ad','#c0392b','#1abc9c','#e67e22','#d4a843'];
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = Math.random()*6+2;
    p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;filter:blur(${Math.random()*2}px);`;
    c.appendChild(p);
  }
}

// ===== NAVIGATION =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}

function goHome() {
  state.anime = null;
  state.player = '';
  document.getElementById('playerName').value = '';
  document.querySelectorAll('.anime-option').forEach(o => o.classList.remove('selected'));
  const btn = document.getElementById('btnStart');
  btn.disabled = true;
  btn.className = 'btn-start';
  btn.textContent = 'Começar Quiz';
  showScreen('home');
}

function goToSelection(anime) {
  state.anime = anime;
  selectAnime(anime);
  showScreen('selection');
}

function selectAnime(anime) {
  state.anime = anime;
  document.querySelectorAll('.anime-option').forEach(o => o.classList.remove('selected'));
  document.getElementById('opt-'+anime).classList.add('selected');
  updateStartBtn();
}

function updateStartBtn() {
  const name = document.getElementById('playerName').value.trim();
  const btn = document.getElementById('btnStart');
  if (name && state.anime) {
    btn.disabled = false;
    btn.className = 'btn-start '+(state.anime==='jjk'?'jjk-btn':'ds-btn');
    btn.textContent = state.anime==='jjk' ? '呪 Iniciar Quiz' : '鬼 Iniciar Quiz';
  } else {
    btn.disabled = true;
    btn.className = 'btn-start';
    btn.textContent = 'Começar Quiz';
  }
}

// ===== QUIZ =====
function startQuiz() {
  state.player = document.getElementById('playerName').value.trim();
  state.current = 0;
  state.score = 0;
  state.answered = false;
  state.userAnswers = [];
  state.shuffledOpts = [];
  state.questions = [...QUESTIONS[state.anime]].sort(()=>Math.random()-.5);
  
  const quizEl = document.getElementById('quiz');
  quizEl.className = 'screen '+(state.anime==='jjk'?'jjk-theme':'ds-theme');
  document.getElementById('quizAnimeLabel').textContent = state.anime==='jjk'?'⚡ Jujutsu Kaisen':'🔥 Demon Slayer';
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.current];
  state.answered = false;
  
  document.getElementById('progressFill').style.width = ((state.current+1)/10*100)+'%';
  document.getElementById('questionCounter').textContent = `Pergunta ${state.current+1} de 10`;
  document.getElementById('questionNumber').textContent = `PERGUNTA ${String(state.current+1).padStart(2,'0')}`;
  document.getElementById('questionText').textContent = q.q;
  document.getElementById('quizScoreLabel').textContent = `⚡ ${state.score} pts`;
  
  const grid = document.getElementById('answersGrid');
  grid.innerHTML = '';
  
  const letters = ['A','B','C','D'];
  const shuffled = q.opts.map((o,i)=>({text:o,orig:i})).sort(()=>Math.random()-.5);
  state.shuffledOpts[state.current] = shuffled;
  
  shuffled.forEach((opt,i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.innerHTML = `<span class="answer-letter">${letters[i]}</span>${opt.text}`;
    btn.onclick = () => answer(btn, i, opt.orig===q.a, shuffled, q.a);
    grid.appendChild(btn);
  });
  
  document.getElementById('btnNext').className = 'btn-next '+(state.anime==='jjk'?'jjk-theme':'ds-theme');
}

function answer(clickedBtn, clickedIdx, isCorrect, shuffled, correctOrigIdx) {
  if (state.answered) return;
  state.answered = true;
  
  const btns = document.querySelectorAll('.answer-btn');
  btns.forEach(b => b.disabled = true);
  
  clickedBtn.classList.add('selected-ans');
  
  if (isCorrect) state.score++;
  
  const chosenOrig = shuffled[clickedIdx].orig;
  state.userAnswers[state.current] = { chosenOrig, isCorrect, correctOrigIdx };
  
  document.getElementById('quizScoreLabel').textContent = `⚡ ${state.score} pts`;
  document.getElementById('btnNext').classList.add('show');
}

function nextQuestion() {
  state.current++;
  if (state.current >= 10) showResult();
  else renderQuestion();
}

// ===== RESULT =====
function showResult() {
  const theme = state.anime==='jjk'?'jjk-theme':'ds-theme';
  document.getElementById('result').className = 'screen '+theme;
  document.getElementById('btnRetry').className = 'btn-action primary';
  
  const ranks = RANKS[state.anime];
  const rank = ranks.find(r=>state.score>=r.min&&state.score<=r.max);
  
  document.getElementById('resultIcon').textContent = rank.icon;
  document.getElementById('resultTitle').textContent = rank.title;
  document.getElementById('resultName').textContent = `${state.player}, você acertou:`;
  document.getElementById('scoreNumber').textContent = 0;
  document.getElementById('rankLabel').textContent = rank.title;
  document.getElementById('rankDesc').textContent = rank.desc;
  
  saveHistory();
  showScreen('result');
  
  let count = 0;
  const el = document.getElementById('scoreNumber');
  const t = setInterval(()=>{
    if(count>=state.score){clearInterval(t);return;}
    count++;
    el.textContent=count;
  },150);
}

// ===== REVIEW =====
function showReview() {
  const theme = state.anime==='jjk'?'jjk-theme':'ds-theme';
  document.getElementById('review').className = 'screen '+theme;
  document.getElementById('reviewRetryBtn').className = 'btn-action primary';
  
  const animeName = state.anime==='jjk'?'Jujutsu Kaisen':'Demon Slayer';
  document.getElementById('reviewTitle').textContent = '📋 Gabarito';
  document.getElementById('reviewSub').textContent = `${state.player} — ${animeName} — ${state.score}/10 acertos`;
  
  const list = document.getElementById('reviewList');
  list.innerHTML = '';
  
  const letters = ['A','B','C','D'];
  state.questions.forEach((q, qi) => {
    const ua = state.userAnswers[qi];
    const shuffled = state.shuffledOpts[qi];
    const item = document.createElement('div');
    item.className = 'review-item';
    
    let answersHTML = '';
    shuffled.forEach((opt,i) => {
      const isCorrectOpt = opt.orig === q.a;
      const isChosen = ua && opt.orig === ua.chosenOrig;
      let cls = 'neutral-ans';
      let icon = letters[i];
      if (isCorrectOpt) { cls = 'correct-ans'; icon = '✓'; }
      else if (isChosen && !isCorrectOpt) { cls = 'wrong-ans'; icon = '✗'; }
      const chosenTag = isChosen ? '<span class="review-your-tag">sua resposta</span>' : '';
      answersHTML += `<div class="review-ans ${cls}"><span class="review-badge">${icon}</span>${opt.text}${chosenTag}</div>`;
    });
    
    item.innerHTML = `
      <div class="review-q-num">Pergunta ${qi+1}</div>
      <div class="review-q">${q.q}</div>
      <div class="review-answers">${answersHTML}</div>
    `;
    list.appendChild(item);
  });
  
  showScreen('review');
}

function retryQuiz() {
  state.current = 0;
  state.score = 0;
  state.answered = false;
  state.userAnswers = [];
  state.shuffledOpts = [];
  state.questions = [...QUESTIONS[state.anime]].sort(()=>Math.random()-.5);
  
  const quizEl = document.getElementById('quiz');
  quizEl.className = 'screen '+(state.anime==='jjk'?'jjk-theme':'ds-theme');
  showScreen('quiz');
  renderQuestion();
}

// ===== HISTORY =====
function getHistory() {
  try { return JSON.parse(localStorage.getItem('animeQuizHistory')||'[]'); } catch(e){ return []; }
}

function saveHistory() {
  const hist = getHistory();
  const ranks = RANKS[state.anime];
  const rank = ranks.find(r=>state.score>=r.min&&state.score<=r.max);
  hist.unshift({
    player: state.player,
    anime: state.anime,
    score: state.score,
    rank: rank.title,
    icon: rank.icon,
    date: new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})
  });
  if (hist.length > 50) hist.splice(50);
  localStorage.setItem('animeQuizHistory', JSON.stringify(hist));
}

function clearHistory() {
  if (confirm('Tem certeza? Todo o histórico será apagado.')) {
    localStorage.removeItem('animeQuizHistory');
    renderHistoryContent();
  }
}

function showHistory() {
  renderHistoryContent();
  showScreen('history');
}

function renderHistoryContent() {
  const hist = getHistory();
  const container = document.getElementById('histContent');
  if (!hist.length) {
    container.innerHTML = `<div class="hist-empty"><div class="hist-empty-icon">📜</div><div class="hist-empty-text">Nenhuma partida jogada ainda</div></div>`;
    return;
  }
  const animeNames = { jjk:'Jujutsu Kaisen', ds:'Demon Slayer' };
  container.innerHTML = `<div class="hist-list">${hist.map(h=>`
    <div class="hist-item ${h.anime}-item">
      <div class="hist-icon">${h.icon}</div>
      <div class="hist-info">
        <div class="hist-player">${h.player}</div>
        <div class="hist-anime">${animeNames[h.anime]||h.anime}</div>
        <div class="hist-date">🕐 ${h.date}</div>
      </div>
      <div class="hist-score-wrap">
        <div class="hist-score">${h.score}/10</div>
        <div class="hist-score-label">ACERTOS</div>
        <div class="hist-rank">${h.rank}</div>
      </div>
    </div>`).join('')}
  </div>`;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  initParticles();
  
  // Player name input
  const playerNameInput = document.getElementById('playerName');
  if (playerNameInput) {
    playerNameInput.addEventListener('input', updateStartBtn);
  }
});

