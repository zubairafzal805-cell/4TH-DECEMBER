const welcome = document.getElementById('welcome');
const garden = document.getElementById('garden');
const letterScreen = document.getElementById('letterScreen');
const cards = [...document.querySelectorAll('.flower-card')];
const progress = document.getElementById('cardsProgress');
const nextButton = document.getElementById('toLetter');
let discovered = 0;

function showScreen(screen){
  [welcome, garden, letterScreen].forEach(item => item.classList.remove('active'));
  screen.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

document.getElementById('enterGarden').addEventListener('click', () => showScreen(garden));

cards.forEach(card => {
  card.addEventListener('click', () => {
    if (!card.classList.contains('flipped')) {
      card.classList.add('flipped');
      discovered += 1;
      progress.textContent = `${discovered} of 5 little flowers discovered`;
      if (discovered === cards.length) {
        nextButton.disabled = false;
        nextButton.classList.add('ready');
        progress.textContent = 'All five little reminders are yours ♡';
      }
    }
  });
});

nextButton.addEventListener('click', () => showScreen(letterScreen));

const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const tapEnvelope = document.getElementById('tapEnvelope');
envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  letter.classList.add('show');
  tapEnvelope.textContent = 'A LITTLE LETTER, FROM THE HEART';
  setTimeout(() => letter.scrollIntoView({behavior:'smooth', block:'center'}), 250);
});

document.getElementById('backToGarden').addEventListener('click', () => showScreen(garden));

function makePetal(){
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = ['✿','❀','✧','♡'][Math.floor(Math.random()*4)];
  petal.style.left = `${Math.random()*100}vw`;
  petal.style.fontSize = `${12 + Math.random()*14}px`;
  petal.style.animationDuration = `${8 + Math.random()*7}s`;
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 16000);
}
setInterval(makePetal, 1500);
