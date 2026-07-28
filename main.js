/* =========================================================
   Yamna's 19th Birthday Site — shared interactions
   ========================================================= */

// ---------- ambient sparkles (every page) ----------
(function sparkles(){
  const field = document.querySelector('.sparkle-field');
  if(!field) return;
  const glyphs = ['✦','✧','⋆','✩','･'];
  const count = window.innerWidth < 600 ? 10 : 18;
  for(let i=0;i<count;i++){
    const s = document.createElement('span');
    s.className = 'sparkle';
    s.textContent = glyphs[Math.floor(Math.random()*glyphs.length)];
    s.style.left = Math.random()*100 + 'vw';
    s.style.top = Math.random()*100 + 'vh';
    s.style.animationDelay = (Math.random()*6) + 's';
    s.style.fontSize = (0.8 + Math.random()*0.9) + 'rem';
    field.appendChild(s);
  }
})();

// ---------- confetti burst (used across pages) ----------
// NOTE: confetti pieces are position:fixed, so x/y here are VIEWPORT
// coordinates (e.g. straight from getBoundingClientRect()) — do not add
// window.scrollX/scrollY, or the burst spawns off-screen once the page
// has been scrolled.
function burstConfetti(x, y, amount){
  amount = amount || 60;
  const colors = ['#B98CE0','#F3B6D3','#F2C572','#8B5FBF','#8FD9C4','#FFFFFF'];
  const shapes = ['rect','circle'];
  for(let i=0;i<amount;i++){
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = 6 + Math.random()*7;
    el.style.width = size + 'px';
    el.style.height = (Math.random() < 0.4 ? size : size*0.4) + 'px';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    if(shapes[Math.floor(Math.random()*shapes.length)] === 'circle'){
      el.style.borderRadius = '50%';
    }
    const startX = x !== undefined ? x : Math.random()*window.innerWidth;
    const startY = y !== undefined ? y : -20;
    el.style.left = (startX + (Math.random()*220 - 110)) + 'px';
    el.style.top = startY + 'px';
    el.style.setProperty('--rot', (Math.random()*720 - 360) + 'deg');
    el.style.transform = `rotate(${Math.random()*360}deg)`;
    el.style.animationDuration = (2.4 + Math.random()*1.8) + 's';
    el.style.animationDelay = (Math.random()*0.25) + 's';
    document.body.appendChild(el);
    setTimeout(()=> el.remove(), 4600);
  }
}
window.burstConfetti = burstConfetti;

// ---------- full-screen "Happy Birthday" celebration ----------
function celebrate(message){
  let overlay = document.querySelector('.celebration-overlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'celebration-overlay';
    overlay.innerHTML = '<div class="celebration-message"></div>';
    document.body.appendChild(overlay);
  }
  overlay.querySelector('.celebration-message').textContent = message || 'HAPPY BIRTHDAY GURLLL!!! 🎉';

  overlay.classList.remove('show');
  void overlay.offsetWidth; // restart animation if triggered again
  overlay.classList.add('show');

  // confetti raining from a few points across the top
  burstConfetti(window.innerWidth*0.5, 0, 90);
  setTimeout(()=> burstConfetti(window.innerWidth*0.12, 0, 55), 150);
  setTimeout(()=> burstConfetti(window.innerWidth*0.88, 0, 55), 300);
  setTimeout(()=> burstConfetti(window.innerWidth*0.3, 0, 40), 500);
  setTimeout(()=> burstConfetti(window.innerWidth*0.7, 0, 40), 650);

  // balloons rising all over the screen
  const balloonColors = ['#F3B6D3','#B98CE0','#F2C572','#8FD9C4','#FFD3E8','#D9C2FF'];
  const count = window.innerWidth < 600 ? 10 : 16;
  for(let i=0;i<count;i++){
    const b = document.createElement('div');
    b.className = 'fly-balloon';
    b.style.left = (Math.random()*90) + '%';
    b.style.setProperty('--dur', (4.5 + Math.random()*3) + 's');
    b.style.setProperty('--delay', (Math.random()*1.4) + 's');
    b.style.setProperty('--drift', ((Math.random()*80) - 40) + 'px');
    b.style.background = `radial-gradient(circle at 32% 28%, #fff, ${balloonColors[Math.floor(Math.random()*balloonColors.length)]} 70%)`;
    document.body.appendChild(b);
    setTimeout(()=> b.remove(), 8200);
  }

  clearTimeout(celebrate._t);
  celebrate._t = setTimeout(()=> overlay.classList.remove('show'), 3400);
}
window.celebrate = celebrate;
window.showBirthdayBanner = celebrate; // kept as alias so existing calls still work

// ---------- hero cake: one tap blows out every candle + celebrates ----------
(function cake(){
  const candles = document.querySelectorAll('.candle');
  if(!candles.length) return;
  const hint = document.querySelector('.cake-hint');
  let blown = false;

  function blowAll(originEl){
    if(blown) return;
    blown = true;
    candles.forEach((c, idx)=>{
      setTimeout(()=> c.classList.add('out'), idx * 35);
    });
    if(hint) hint.textContent = 'Make a wish, birthday girl! 🎉';
    const rect = (originEl || candles[Math.floor(candles.length/2)]).getBoundingClientRect();
    setTimeout(()=>{
      celebrate('HAPPY BIRTHDAY GURLLL!!! 🎉');
      burstConfetti(rect.left + rect.width/2, rect.top, 60);
    }, candles.length * 35 + 120);
  }

  candles.forEach(c=>{
    c.addEventListener('click', (e)=> blowAll(e.currentTarget));
  });
})();

// ---------- superlative flip cards (awards page) ----------
(function awardCards(){
  const cards = document.querySelectorAll('.award-card');
  if(!cards.length) return;
  cards.forEach(card=>{
    const toggle = ()=> card.classList.toggle('flipped');
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(); }
    });
  });
})();

// ---------- envelope open/close (letter page) ----------
(function envelope(){
  const env = document.querySelector('.envelope');
  const letter = document.querySelector('.letter-content');
  if(!env) return;
  env.setAttribute('role','button');
  env.setAttribute('tabindex','0');
  env.setAttribute('aria-label','Open the letter');
  const open = ()=>{
    env.classList.add('open');
    if(letter){
      setTimeout(()=> letter.classList.add('show'), 350);
    }
  };
  env.addEventListener('click', open);
  env.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); }
  });
})();

// ---------- quiz ----------
(function quiz(){
  const root = document.querySelector('[data-quiz]');
  if(!root) return;

  const questions = [
    {
      q: "Who is your favourite cousin?",
      options: ["Hiba duh!!", "Hiba obviously", "Hiba Abrar", "All of the above"],
      answer: 3
    },
    {
      q: "What do you deserve on your birthday?",
      options: ["Cake", "Candles", "Money", "Everything gurl youre a baddieee!!!!"],
      answer: 3
    },
    {
      q: "Turning 19 officially makes Yamna...",
      options: ["A certified icon", "Still iconic, obviously", "Even more unbothered", "All of the above, no notes"],
      answer: 3
    },
    {
      q: "How should Yamna spend this entire birthday?",
      options: ["Cake for breakfast", "Zero responsibilities", "Spoiled rotten by everyone who loves her", "Literally all of the above"],
      answer: 3
    }
  ];

  let i = 0, score = 0;
  const dotsWrap = root.querySelector('.progress-dots');
  const qEl = root.querySelector('.q-text');
  const optsEl = root.querySelector('.quiz-options');
  const resultEl = root.querySelector('.quiz-result');
  const stage = root.querySelector('.quiz-stage');

  questions.forEach(()=>{
    const dot = document.createElement('span');
    dotsWrap.appendChild(dot);
  });

  function renderDots(){
    [...dotsWrap.children].forEach((d,idx)=>{
      d.className = idx < i ? 'done' : (idx === i ? 'active' : '');
    });
  }

  function renderQuestion(){
    renderDots();
    const item = questions[i];
    qEl.textContent = item.q;
    optsEl.innerHTML = '';
    item.options.forEach((opt, idx)=>{
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.addEventListener('click', ()=> choose(idx, btn));
      optsEl.appendChild(btn);
    });
  }

  function choose(idx, btn){
    const item = questions[i];
    const allBtns = [...optsEl.children];
    allBtns.forEach(b=> b.disabled = true);
    if(idx === item.answer){
      btn.classList.add('correct');
      score++;
    } else {
      btn.classList.add('wrong');
      allBtns[item.answer].classList.add('correct');
    }
    setTimeout(()=>{
      i++;
      if(i < questions.length){
        renderQuestion();
      } else {
        renderDots();
        showResult();
      }
    }, 850);
  }

  function showResult(){
    stage.style.display = 'none';
    resultEl.style.display = 'block';
    resultEl.querySelector('.score').textContent = `${score} / ${questions.length}`;
    const msgs = [
      "However this went, the real answer is: you're adored, 19 times over.",
      "Every single question here was rigged to be about how great you are.",
      "Spoiler: there's no losing this quiz. Happy birthday, Yamna."
    ];
    resultEl.querySelector('.result-msg').textContent = msgs[Math.floor(Math.random()*msgs.length)];
  }

  renderQuestion();
})();

// ---------- reasons generator ----------
(function reasons(){
  const btn = document.querySelector('[data-reason-btn]');
  if(!btn) return;
  const card = document.querySelector('.reason-card');
  const counter = document.querySelector('.reason-counter');

  const reasons = [
    "The way you laugh like it's a full-body event.",
    "You remember the tiny details people mention once, in passing, months ago.",
    "Your texts somehow always arrive at exactly the right moment.",
    "You make ordinary plans feel like an occasion.",
    "You're fiercely loyal to the people you love — no conditions attached.",
    "You give the best hype-woman energy of anyone I know.",
    "You have impeccable taste and zero patience for pretending otherwise.",
    "You notice when someone's quiet, and you actually ask why.",
    "Nineteen years in and you're only getting more yourself.",
    "You turn ordinary days into inside jokes that last for years.",
    "You show up. Every single time, you show up.",
    "Your playlists are unreasonably good.",
    "You say the thing everyone's thinking, but kinder and funnier.",
    "You make people feel like the main character when they're around you.",
    "You've somehow never once made me feel unimportant.",
    "You give advice like you actually thought about it, not just to sound wise.",
    "You're the friend people describe by saying 'you'd love her.'",
    "You still get excited about small good things. That's rare.",
    "You forgive people faster than they deserve, and grow anyway.",
    "Simply put — the world is better with you turning 19 in it."
  ];

  let used = [];
  function next(){
    if(used.length === reasons.length) used = [];
    let idx;
    do{ idx = Math.floor(Math.random()*reasons.length); } while(used.includes(idx));
    used.push(idx);
    card.classList.remove('pop');
    void card.offsetWidth;
    card.textContent = reasons[idx];
    card.classList.add('pop');
    counter.textContent = `Reason ${used.length} of ${reasons.length} — tap again for more`;
  }
  btn.addEventListener('click', next);
  next();
})();

// ---------- wishes wall ----------
(function wishes(){
  const form = document.querySelector('[data-wish-form]');
  if(!form) return;
  const input = form.querySelector('input');
  const board = document.querySelector('.wish-board');
  const STORAGE_KEY = 'yamna-birthday-wishes';

  const balloonThemes = [
    'linear-gradient(160deg, #FCEFFF, #F3D9FF)',
    'linear-gradient(160deg, #FFF3E0, #FFE1EC)',
    'linear-gradient(160deg, #E9F9F3, #DCEBFF)',
    'linear-gradient(160deg, #FFEFF6, #F6D9EA)',
    'linear-gradient(160deg, #F1E9FF, #E4D3FF)'
  ];

  function addBalloon(text, persist){
    const b = document.createElement('div');
    b.className = 'balloon';
    b.textContent = text;
    b.style.left = (5 + Math.random()*80) + '%';
    b.style.setProperty('--dur', (7 + Math.random()*5) + 's');
    b.style.background = balloonThemes[Math.floor(Math.random()*balloonThemes.length)];
    board.appendChild(b);
    b.addEventListener('animationend', ()=> b.remove());
    if(persist){
      try{
        const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        list.push(text);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-40)));
      }catch(e){ /* storage unavailable, ignore */ }
    }
  }

  // replay any saved wishes from this browser, staggered
  try{
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    saved.forEach((text, idx)=>{
      setTimeout(()=> addBalloon(text, false), idx * 900);
    });
  }catch(e){ /* ignore */ }

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const val = input.value.trim();
    if(!val) return;
    addBalloon(val, true);
    input.value = '';
  });

  const blowBtn = document.querySelector('[data-confetti-btn]');
  if(blowBtn){
    blowBtn.addEventListener('click', ()=>{
      const rect = blowBtn.getBoundingClientRect();
      celebrate('HAPPY BIRTHDAY GURLLL!!! 🎉');
      burstConfetti(rect.left + rect.width/2, rect.top, 60);
    });
  }
})();
