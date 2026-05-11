const participantSlides = document.querySelectorAll('.participant');
const participantsBlock = document.getElementById('participants-block');
const participantsWrapper = document.getElementById('participants-wrapper');
const counter = document.getElementById('participants-carousel-counter');
const counterMobile = document.getElementById('participants-carousel-counter-mobile');
const prevParticipantBtn = document.getElementById('prev-participant');
const nextParticipantBtn = document.getElementById('next-participant');
const prevParticipantMobileBtn = document.getElementById('prev-participant-mobile');
const nextParticipantMobileBtn = document.getElementById('next-participant-mobile');

let currentParticipantIndex = 0;

let autoplay;
const timeInterval = 4000;

prevParticipantBtn.addEventListener('click', () => {
  currentParticipantIndex--;
  updatePosition(true);
  restartAutoplay();
});

nextParticipantBtn.addEventListener('click', () => {
  currentParticipantIndex++;
  updatePosition(true);
  restartAutoplay();
});

prevParticipantMobileBtn.addEventListener('click', () => {
  currentParticipantIndex--;
  updatePosition(true);
  restartAutoplay();
});

nextParticipantMobileBtn.addEventListener('click', () => {
  currentParticipantIndex++;
  updatePosition(true);
  restartAutoplay();
});

participantsBlock.addEventListener('mouseenter', stopAutoplay);

participantsBlock.addEventListener('mouseleave', startAutoplay);

// создаем карусель участников
const originalSlides = Array.from(participantsWrapper.children);
const firstClone = originalSlides[0].cloneNode(true);
const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);

participantsWrapper.appendChild(firstClone);
participantsWrapper.insertBefore(lastClone, originalSlides[0]);

let slideWidth = participantSlides[0].clientWidth;

// переход к слайду участника
function updatePosition(withAnimation = true) {
  if (currentParticipantIndex < 0) {
    currentParticipantIndex = participantSlides.length - 1;
  } else if (currentParticipantIndex >= participantSlides.length) {
    currentParticipantIndex = 0;
  }

  participantsWrapper.style.transition = withAnimation ? 'transform 0.5s ease' : 'none';
  participantsWrapper.style.transform = `translateX(-${currentParticipantIndex * (slideWidth + 57 + 37)}px)`;

  updateCounter();
}

// обновление состояния счетчика участников
function updateCounter() {
  const counterText = `${currentParticipantIndex + 1} / ${participantSlides.length}`;
  counter.innerText = counterText;
  counterMobile.innerText = counterText;
}

function startAutoplay() {
  autoplay = setInterval(() => {
    currentParticipantIndex++;
    updatePosition();
  }, timeInterval);
}

function stopAutoplay() {
  clearInterval(autoplay);
}

function restartAutoplay() {
  stopAutoplay();
  startAutoplay();
}

startAutoplay();

participantsWrapper.addEventListener('transitionend', () => {
  if (participantSlides[currentParticipantIndex] === firstClone) {
    currentParticipantIndex = 1;
    updatePosition(false);
  }

  if (participantSlides[currentParticipantIndex] === lastClone) {
    currentParticipantIndex = participantSlides.length - 2;
    updatePosition(false);
  }
});

window.addEventListener('resize', () => {
  slideWidth = participantSlides[0].clientWidth;
  updatePosition(false);
});