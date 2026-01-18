const slider = document.getElementById('autoSlider');
let timer;

function autoScroll() {
  // Calculate the total scrollable width minus the visible width
  const maxScrollLeft = slider.scrollWidth - slider.clientWidth;
  
  // If we are at the end (or within a 1px margin of error), reset to 0
  if (Math.ceil(slider.scrollLeft) >= maxScrollLeft) {
    slider.scrollTo({ left: 0, behavior: 'smooth' });
  } else {
    // Scroll by the width of one card (85vw)
    const scrollStep = slider.clientWidth * 0.85;
    slider.scrollBy({ left: scrollStep, behavior: 'smooth' });
  }
}

// Start the timer
const startTimer = () => {
  timer = setInterval(autoScroll, 3000);
};

// Initialize
startTimer();

// Pause on hover or touch to allow manual interaction
slider.addEventListener('mouseenter', () => clearInterval(timer));
slider.addEventListener('touchstart', () => clearInterval(timer));

// Resume when user stops interacting
slider.addEventListener('mouseleave', startTimer);
slider.addEventListener('touchend', startTimer);