const stageSlides = document.querySelectorAll('.stage-slide');
const dotsContainer = document.getElementById('carousel-dots');
const prevStageBtn = document.getElementById('prev-stage');
const nextStageBtn = document.getElementById('next-stage');
let currentStageIndex = 0;

prevStageBtn.addEventListener('click', () => {
  if (prevStageBtn.classList.contains('active')) {
    goToStageSlide(currentStageIndex - 1);
    checkActiveStageButtons();
  }
});

nextStageBtn.addEventListener('click', () => {
  if (nextStageBtn.classList.contains('active')) {
    goToStageSlide(currentStageIndex + 1);
    checkActiveStageButtons();
  }
});

// при ините страницы смотрим сколько слайдов этапов и создаем "точки"
stageSlides.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.classList.add('button-dot');
  if (index === 0) { dot.classList.add('current'); }

  dot.addEventListener('click', () => {
    goToStageSlide(index);
    checkActiveStageButtons();
  });

  dotsContainer.appendChild(dot);
});

// переход к слайду этапа по изменению currentStageIndex
function goToStageSlide(index) {
  currentStageIndex = index;

  stageSlides[currentStageIndex].scrollIntoView({
    behavior: 'smooth',
    block: 'nearest',
  });

  updateDots();
}

// обновление состояния точек
function updateDots() {
  const dots = document.querySelectorAll('.button-dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('current', index === currentStageIndex);
  });
}

// обновление состояния кнопок влево-вправо
function checkActiveStageButtons() {
  if (currentStageIndex === 0) {
    prevStageBtn.classList.remove('active');
  } else {
    prevStageBtn.classList.add('active');
  }

  if (currentStageIndex === stageSlides.length - 1) {
    nextStageBtn.classList.remove('active');
  } else {
    nextStageBtn.classList.add('active');
  }
}
