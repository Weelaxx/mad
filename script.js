function triggerHaptic(ms = 12) {
  if (navigator.vibrate) {
    navigator.vibrate(ms);
  }
}

const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const consoleOutput = document.getElementById('consoleOutput');

btnYes.addEventListener('click', (e) => {
  triggerHaptic(18);
  consoleOutput.classList.remove('error');
  consoleOutput.innerHTML = `<span class="prompt-arrow">&gt;</span> meow1(): "прально" ✨ Самая лучшая!`;
  spawnHearts(e.clientX, e.clientY, 8);
});

btnNo.addEventListener('click', () => {
  triggerHaptic([25, 40, 25]);
  consoleOutput.classList.remove('error');
  void consoleOutput.offsetWidth;
  consoleOutput.classList.add('error');
  consoleOutput.innerHTML = `<span class="prompt-arrow">&gt;</span> meow2(): "Охуел мужло?" 😾 Попробуй ещё раз!`;
});

document.querySelectorAll('[data-tilt]').forEach((card) => {
  const handleMove = (clientX, clientY) => {
    const rect = card.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.01)`;
  };

  card.addEventListener('mousemove', (e) => handleMove(e.clientX, e.clientY));
  card.addEventListener('touchmove', (e) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  const resetTilt = () => {
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)';
  };
  card.addEventListener('mouseleave', resetTilt);
  card.addEventListener('touchend', resetTilt);
});

const reasons = [
  "За твой взгляд сквозь очки, от которого тает всё вокруг",
  "За то, как красиво ты читаешь Эриха Фромма",
  "За твой неповторимый стиль и чувство юмора",
  "За заряд энергии, который ты приносишь в каждый день",
  "За то, что рядом с тобой хочется улыбаться без повода",
  "Потому что ты — моя любимая красопетка 💖"
];

let loveLevel = 100;
let reasonIndex = 0;
const heartBtn = document.getElementById('heartBtn');
const reasonText = document.getElementById('reasonText');
const loveCount = document.getElementById('loveCount');

heartBtn.addEventListener('click', () => {
  triggerHaptic(15);
  loveLevel += Math.floor(Math.random() * 15) + 10;
  loveCount.textContent = `${loveLevel}%`;
  reasonText.textContent = reasons[reasonIndex % reasons.length];
  reasonIndex++;

  const rect = heartBtn.getBoundingClientRect();
  spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 6);
});

function spawnHearts(x, y, count = 5) {
  const emojis = ['💖', '✨', '🖤', '🌸', '😻'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'floating-heart';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 140}px`);
    el.style.setProperty('--rot', `${(Math.random() - 0.5) * 50}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('[data-lightbox]').forEach((item) => {
  item.addEventListener('click', () => {
    triggerHaptic(10);
    lightboxImg.src = item.dataset.lightbox;
    lightboxCaption.textContent = item.dataset.title || '';
    lightbox.classList.add('open');
  });
});

lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
