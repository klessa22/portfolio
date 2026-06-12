(function () {
  const overlay = document.getElementById('intro-overlay');
  const staggerWelcome = document.querySelector('.stagger-welcome');
  const cursiveName = document.querySelector('.cursive-name');
  const staggerPortfolio = document.querySelector('.stagger-portfolio');
  const staggerScholarship = document.querySelector('.stagger-scholarship');
  const staggerUrl = document.getElementById('loading-url-display');
  const parallaxContainer = document.getElementById('parallax-container');
  const parallaxGlow = document.getElementById('parallax-glow');
  const startBtn = document.getElementById('js-page-loading_start');

  if (!overlay) return;

  // Resolve dynamic URL on loading screen
  if (staggerUrl) {
    staggerUrl.textContent = 'sahildehadray.netlify.app';
  }

  // 1. Entrance Sequence
  setTimeout(() => {
    if (staggerWelcome) staggerWelcome.classList.add('visible');
    
    setTimeout(() => {
      if (cursiveName) cursiveName.classList.add('visible');
    }, 800);

    setTimeout(() => {
      if (staggerPortfolio) staggerPortfolio.classList.add('visible');
      if (staggerScholarship) staggerScholarship.classList.add('visible');
      if (staggerUrl) staggerUrl.classList.add('visible');
    }, 1400);
  }, 600);

  // 2. Mouse Parallax Effect
  window.addEventListener('mousemove', (e) => {
    if (overlay.style.display !== 'none') {
      const moveX = (e.clientX - window.innerWidth / 2) / 40;
      const moveY = (e.clientY - window.innerHeight / 2) / 40;
      
      if (parallaxContainer) {
        parallaxContainer.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
      if (parallaxGlow) {
        parallaxGlow.style.transform = `translate(${-moveX * 1.5}px, ${-moveY * 1.5}px)`;
      }
    }
  });

  // 3. Transition to Content
  setTimeout(() => {
    // Fade out overlay
    overlay.style.opacity = '0';
    
    // Programmatically click the start button to trigger app.bundle.js transitions
    if (startBtn) {
      startBtn.click();
    }

    setTimeout(() => {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    }, 1200); // Wait for the transition to finish
  }, 4500); // 4.5 seconds timing
})();
