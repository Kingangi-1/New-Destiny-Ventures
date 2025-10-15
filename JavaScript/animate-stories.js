const storiesRow = document.querySelector('.our-stories-row');
const storiesCards = document.querySelectorAll('.our-stories-card');
const storiesPrevBtn = document.querySelector('.prev');
const storiesNextBtn = document.querySelector('.next');

let storiesIndex = 0;
let storiesVisibleCards = 4; // default desktop
let storiesCardWidth; 
let storiesAutoSlide;

// Clone first & last N cards for infinite loop
function storiesCloneCards() {
  const total = storiesCards.length;
  const headClones = [];
  const tailClones = [];

  for (let i = 0; i < storiesVisibleCards; i++) {
    headClones.push(storiesCards[i].cloneNode(true));
    tailClones.push(storiesCards[total - 1 - i].cloneNode(true));
  }

  // Add tail clones at the start
  tailClones.reverse().forEach(clone => storiesRow.prepend(clone));
  // Add head clones at the end
  headClones.forEach(clone => storiesRow.appendChild(clone));
}

storiesCloneCards();

// Get updated list after cloning
let storiesAllCards = document.querySelectorAll('.our-stories-card');

// Setup widths and starting position
function storiesUpdateSlider() {
  if (window.innerWidth <= 480) storiesVisibleCards = 1;
  else if (window.innerWidth <= 768) storiesVisibleCards = 2;
  else if (window.innerWidth <= 1024) storiesVisibleCards = 3;
  else storiesVisibleCards = 4;

  storiesCardWidth = storiesAllCards[0].offsetWidth + 20; // includes gap
  storiesIndex = storiesVisibleCards; // start from the first real card
  storiesRow.style.transform = `translateX(-${storiesIndex * storiesCardWidth}px)`;
}

storiesUpdateSlider();
window.addEventListener('resize', storiesUpdateSlider);

// Slide function
function storiesMoveToIndex() {
  storiesRow.style.transition = "transform 0.6s ease-in-out";
  storiesRow.style.transform = `translateX(-${storiesIndex * storiesCardWidth}px)`;
}

// Next & Prev
storiesNextBtn.addEventListener('click', () => {
  storiesIndex++;
  storiesMoveToIndex();
});

storiesPrevBtn.addEventListener('click', () => {
  storiesIndex--;
  storiesMoveToIndex();
});

// Reset after transition (infinite effect)
storiesRow.addEventListener('transitionend', () => {
  if (storiesIndex >= storiesAllCards.length - storiesVisibleCards) {
    storiesRow.style.transition = "none";
    storiesIndex = storiesVisibleCards; // reset to first real card
    storiesRow.style.transform = `translateX(-${storiesIndex * storiesCardWidth}px)`;
  }
  if (storiesIndex < storiesVisibleCards) {
    storiesRow.style.transition = "none";
    storiesIndex = storiesAllCards.length - storiesVisibleCards * 2; // reset to last real card
    storiesRow.style.transform = `translateX(-${storiesIndex * storiesCardWidth}px)`;
  }
});

// Auto-scroll every 4s
function storiesStartAutoSlide() {
  storiesAutoSlide = setInterval(() => {
    storiesIndex++;
    storiesMoveToIndex();
  }, 4000);
}

function storiesStopAutoSlide() {
  clearInterval(storiesAutoSlide);
}

storiesRow.addEventListener('mouseenter', storiesStopAutoSlide);
storiesRow.addEventListener('mouseleave', storiesStartAutoSlide);

storiesStartAutoSlide();


