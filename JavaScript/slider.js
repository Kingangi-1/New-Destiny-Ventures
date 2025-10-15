$(document).ready(function() {
  // Function to check if element is in viewport
  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.bottom >= 0
    );
  }

  // Function to animate counters
  function animateCounters() {
    $('.counter').each(function() {
      if ($(this).hasClass('animated')) return;
      
      if (isInViewport(this)) {
        const $this = $(this);
        const target = parseInt($this.attr('data-target'));
        const duration = 2000; // Animation duration in ms
        const start = 0;
        const increment = target / (duration / 16); // 60fps

        let current = start;
        const counter = setInterval(() => {
          current += increment;
          if (current >= target) {
            clearInterval(counter);
            $this.text(target);
            $this.addClass('animated');
          } else {
            $this.text(Math.floor(current));
          }
        }, 16);
      }
    });
  }

  // Function to animate elements
  function animateElements() {
    $('.animate').each(function() {
      if (isInViewport(this)) {
        $(this).addClass('show');
      }
    });
  }

  // Run on load and scroll
  $(window).on('load scroll', function() {
    animateElements();
    animateCounters();
  });

  // Trigger initial check
  animateElements();
  animateCounters();
});


/* Our Stories Section-------------------------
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

storiesStartAutoSlide();*/



