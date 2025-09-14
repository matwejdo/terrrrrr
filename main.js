// ------------------------
// Дані контенту (довгі тексти)
// ------------------------
const speciesData = [
  {
    id: 1,
    name: "Прусак",
    latin: "Blattella germanica",
    img: "https://superagronom.com/uploads/all/b4/09/3c/b4093c0b1ca532a73d58627b892c56ae.jpg",
    short: "Найпоширеніший «квартирний» вид. Любить тепло, вологу та доступ до їжі.",
    long: [
      "Прусак — дрібний, світло-коричневий таракан з двома темними смужками на пронотумі. Його часто знаходять на кухнях, у ванних кімнатах, під електроприладами, у щілинах меблів та біля труб.",
      "Він майстер виживання у міських умовах завдяки короткому життєвому циклу та здатності швидко знаходити джерела води. Оотеку самка носить до вилуплення німф, що підвищує їхні шанси на успіх.",
      "Прусак активний вночі. Вдень ховається в затишних теплих місцях: за холодильником, плитою, у пеналах і роз’ємних стиках меблів.",
      "У боротьбі працюють гелеві приманки, розміщені короткими «краплями» кожні 10–20 см у місцях пересування. Обов’язково перекрити воду та прибрати крихти."
    ]
  },
  {
    id: 2,
    name: "Чорний тарган",
    latin: "Blatta orientalis",
    img: "https://superagronom.com/uploads/all/40/cf/a9/40cfa9507ede9d2e9f4c60ba16b2efc0.jpg",
    short: "Більший, темний вид. Частіше мешкає у підвалах і на перших поверхах.",
    long: [
      "Чорний тарган масивніший, темно-коричневий або майже чорний. Він повільніший за прусака, але чудово виживає у прохолодніших і вологих місцях.",
      "Нерідко колонії формуються в підвалах, сміттєпроводах, технічних шахтах. У квартири потрапляють через тріщини, вентиляцію, під’їзд.",
      "Для контролю важлива герметизація щілин і джерел проникнення знизу. Пастки варто ставити вздовж маршрутів, біля вентрешіток і стояків.",
      "Обробка підвальних приміщень та координація із сусідами часто критично важливі: без цього популяція повертається."
    ]
  },
  {
    id: 3,
    name: "Мадагаскарський шиплячий",
    latin: "Gromphadorhina portentosa",
    short: "Великий екзотичний вид, що видає характерне шипіння. У квартирах як шкідник не трапляється.",
    long: [
      "Цей вид часто утримують у тераріумах як навчальних або колекційних комах. Він нешкідливий для житла, але надзвичайно цікавий для спостережень.",
      "Шипіння виникає не ротом, а через спеціальні дихальця — це спосіб комунікації й захисту.",
      "Може стати «послом» поваги до комах: показує, що таракани — різноманітна група, а не тільки «кухонні мешканці»."
    ]
  },
  {
    id: 4,
    name: "Американський таракан",
    latin: "Periplaneta americana",
    short: "Один із найбільших синантропних видів. Полюбляє теплі технічні приміщення, підвали, склади.",
    long: [
      "Американський таракан трапляється у теплих кліматах та інженерних приміщеннях будівель. Швидко бігає, здатен планерувати на короткі відстані.",
      "Контроль включає обмеження доступу до води, гелі-приманки біля комунікацій та санітарію складських зон.",
      "Важлива співпраця з керуючими будинком: без системного підходу з технічними поверхами результат нестійкий."
    ]
  }
];

const facts = [
  "Дихання через трахеї дозволяє тараканам певний час витримувати втрату частин тіла — кисень надходить прямо до тканин.",
  "Оотека — «капсула» з яйцями; у прусака самка часто носить її до вилуплення німф, що підвищує виживання.",
  "Таракани — всеїдні та орієнтуються в просторі завдяки вусикам: шукають вологу, тепло, їжу й укриття.",
  "Мадагаскарський шиплячий таракан «сичить» дихальцями, а не ротом — це спосіб комунікації.",
  "Клеєві пастки корисні не лише як «ловці», а і як інструмент моніторингу маршрутів."
];

const myths = [
  { q: "Таракани бояться світла", a: "Насправді вони нічні — світло не магія. Ключ — прибрати причини (їжа, вода, укриття)." },
  { q: "Достатньо раз обробити — і все", a: "Життєвий цикл триває тижні. Потрібні повторні заходи, щоб «підловити» німф після линьки." },
  { q: "Ультразвук вирішить проблему", a: "Доказів ефективності недостатньо. Краще поєднувати санітарію, гелі та герметизацію." }
];

// Вікторина (5 питань)
const quizQuestions = [
  {
    text: "Через що таракан дихає?",
    options: ["Легені", "Шкіра", "Трахеї"], correct: 2
  },
  {
    text: "Що таке оотека?",
    options: ["Кокон із листя", "Капсула з яйцями", "Слинна капсула"], correct: 1
  },
  {
    text: "Що головне у боротьбі?",
    options: ["Тільки аерозоль", "Комплекс: чистота + гелі + герметизація", "Лише борна кислота"], correct: 1
  },
  {
    text: "Хто «шипить» дихальцями?",
    options: ["Прусак", "Мадагаскарський шиплячий", "Чорний тарган"], correct: 1
  },
  {
    text: "Для чого корисні клеєві пастки?",
    options: ["Тільки ловити", "Тільки відлякувати", "Ловити і моніторити маршрути"], correct: 2
  }
];

// ------------------------
// Допоміжні посилання на DOM
// ------------------------
const pages = {
  home: document.getElementById('page-home'),
  species: document.getElementById('page-species'),
  facts: document.getElementById('page-facts'),
  fight: document.getElementById('page-fight'),
  game: document.getElementById('page-game')
};

// ------------------------
// Навігація
// ------------------------
document.querySelectorAll('.main-nav .nav-btn').forEach(btn=>{
  btn.addEventListener('click', ()=> showPage(btn.dataset.page));
});

function showPage(name){
  Object.values(pages).forEach(p => p.classList.add('hidden'));
  pages[name].classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ------------------------
// Домашня: рандомний факт
// ------------------------
document.getElementById('fact-btn').addEventListener('click', ()=>{
  const f = facts[Math.floor(Math.random()*facts.length)];
  document.getElementById('random-fact').textContent = f;
});

// ------------------------
// Галерея
// ------------------------
const gallery = document.getElementById('gallery');
speciesData.slice(0,3).forEach(s=>{
  const img = document.createElement('img');
  img.src = s.img; img.alt = s.name;
  img.addEventListener('click', ()=> alert(`${s.name} — ${s.latin}\n\n${s.short}`));
  gallery.appendChild(img);
});

// ------------------------
// Рендер «Види» (довгі тексти з розкриттям)
// ------------------------
const speciesList = document.getElementById('species-list');
speciesData.forEach(s=>{
  const card = document.createElement('article');
  card.className = 'spec card';
  card.innerHTML = `
    <div class="spec-head">
      <img src="${s.img}" alt="${s.name}" />
      <div>
        <h4>${s.name} <small class="muted"><em>${s.latin}</em></small></h4>
        <p class="muted">${s.short}</p>
      </div>
    </div>
    <details class="spec-details">
      <summary>Докладніше</summary>
      ${s.long.map(p=>`<p>${p}</p>`).join('')}
    </details>
  `;
  speciesList.appendChild(card);
});

// ------------------------
// Розділ «Факти»: списки та міфи
// ------------------------
(function renderFacts(){
  // Додаткові абзаци вже в HTML. Тут — могли б підвантажувати ще.
  const factsWrap = document.createElement('ul');
  factsWrap.className = 'long-list';
  facts.forEach(f=>{
    const li = document.createElement('li');
    li.textContent = f;
    factsWrap.appendChild(li);
  });
  pages.facts.appendChild(factsWrap);

  const mythsWrap = document.createElement('div');
  myths.forEach(m=>{
    const det = document.createElement('details');
    det.className = 'note';
    det.innerHTML = `<summary><strong>${m.q}</strong></summary><p>${m.a}</p>`;
    mythsWrap.appendChild(det);
  });
  pages.facts.appendChild(mythsWrap);
})();

// ------------------------
// Розділ «Ігри» — міні-гра
// ------------------------
const gameCfg = { seconds: 15, moveMs: 750 };
document.getElementById('cfg-seconds').textContent = gameCfg.seconds;

const gameArea = document.getElementById('game-area');
const startBtn = document.getElementById('start-game');
const timeLeftEl = document.getElementById('time-left');
const scoreEl = document.getElementById('score');
const highscoreEl = document.getElementById('highscore');

let game = {
  running: false,
  time: gameCfg.seconds,
  score: 0,
  roachEl: null,
  moveTimer: null,
  timerInterval: null,
  highscore: Number(localStorage.getItem('roach_highscore') || 0)
};
highscoreEl.textContent = game.highscore;

function placeRoachRandom(el){
  const x = Math.random()*88 + 6; // 6%..94%
  const y = Math.random()*78 + 6; // 6%..84%
  el.style.left = x + '%';
  el.style.top = y + '%';
}

function spawnRoach(){
  if(game.roachEl) game.roachEl.remove();
  const el = document.createElement('button');
  el.className = 'roach';
  el.setAttribute('aria-label','Таракан');
  el.textContent = '🪳';
  placeRoachRandom(el);
  el.addEventListener('click', ()=>{
    if(!game.running) return;
    game.score++;
    scoreEl.textContent = game.score;
    el.style.transform = 'translate(-50%,-50%) scale(0.86)';
    setTimeout(()=>{ placeRoachRandom(el); el.style.transform = 'translate(-50%,-50%)'; }, 120);
  });
  gameArea.appendChild(el);
  game.roachEl = el;
}

function startGame(){
  if(game.running) return;
  game.running = true;
  game.time = gameCfg.seconds;
  game.score = 0;
  timeLeftEl.textContent = game.time;
  scoreEl.textContent = game.score;
  spawnRoach();

  game.moveTimer = setInterval(()=>{
    if(game.roachEl) placeRoachRandom(game.roachEl);
  }, gameCfg.moveMs);

  game.timerInterval = setInterval(()=>{
    game.time--;
    timeLeftEl.textContent = game.time;
    if(game.time <= 0) stopGame();
  }, 1000);
}

function stopGame(){
  game.running = false;
  clearInterval(game.moveTimer);
  clearInterval(game.timerInterval);
  if(game.roachEl) game.roachEl.remove();
  if(game.score > game.highscore){
    game.highscore = game.score;
    localStorage.setItem('roach_highscore', String(game.highscore));
    highscoreEl.textContent = game.highscore;
    alert(`Новий рекорд: ${game.highscore}!`);
  } else {
    alert(`Раунд завершено. Результат: ${game.score}`);
  }
  game.roachEl = null;
}

startBtn.addEventListener('click', startGame);

// ------------------------
// Розділ «Ігри» — вікторина
// ------------------------
const quizWrap = document.getElementById('quiz');
quizQuestions.forEach((q, i)=>{
  const block = document.createElement('div');
  block.className = 'quiz-q card';
  block.innerHTML = `
    <p><strong>${i+1}.</strong> ${q.text}</p>
    <div class="quiz-options">
      ${q.options.map((opt, idx)=>`
        <label>
          <input type="radio" name="q${i}" value="${idx}" />
          <span>${opt}</span>
        </label>
      `).join('')}
    </div>
  `;
  quizWrap.appendChild(block);
});

document.getElementById('quiz-check').addEventListener('click', ()=>{
  let score = 0;
  quizQuestions.forEach((q, i)=>{
    const checked = document.querySelector(`input[name="q${i}"]:checked`);
    if(checked && Number(checked.value) === q.correct) score++;
  });
  document.getElementById('quiz-score').textContent = score;
  if(score === quizQuestions.length){
    alert('Вау! Ідеально 👍');
  }else if(score >= 3){
    alert('Добре! Є куди рости 😉');
  }else{
    alert('Спробуй ще раз — перечитай «Факти» і вперед!');
  }
});

// ------------------------
// Підписка (демо)
// ------------------------
document.getElementById('subscribe').addEventListener('click', ()=>{
  const email = document.getElementById('email').value.trim();
  if(!email || !email.includes('@')) return alert('Введи коректний email');
  alert('Дякуємо! Підписка оформлена (демо): ' + email);
  document.getElementById('email').value = '';
});

// ------------------------
// Службові дрібниці
// ------------------------
document.getElementById('year').textContent = new Date().getFullYear();

// Клавіші швидкого доступу
document.addEventListener('keydown', (e)=>{
  if(e.key === '1') showPage('home');
  if(e.key === '2') showPage('species');
  if(e.key === '3') showPage('facts');
  if(e.key === '4') showPage('fight');
  if(e.key === '5') showPage('game');
});
