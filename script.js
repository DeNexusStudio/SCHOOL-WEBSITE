document.addEventListener('DOMContentLoaded', () => {
  /* NAVBAR TOGGLE (mobile) */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
    });

    // close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* HERO SLIDESHOW (uses Unsplash seed images so you don't need local files) */
  const hero = document.querySelector('.hero');
  const images = [
    "SH2.jpg",
    "STUDEN3.jpg",
    "STUDENT1.jpg"
  ];
  let idx = 0;
  if (hero && images.length) {
    hero.style.backgroundImage = `url(${images[0]})`;
    setInterval(() => {
      idx = (idx + 1) % images.length;
      hero.style.backgroundImage = `url(${images[idx]})`;
    }, 4500);
  }

  /* FADE-IN ON SCROLL */
  const faders = document.querySelectorAll('.fade-in');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.18 });
  faders.forEach(f => io.observe(f));

  /* ACTIVE NAV HIGHLIGHT */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('#navLinks a');
  if (sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { root:null, rootMargin: '-40% 0px -40% 0px', threshold: 0 });

    sections.forEach(s => sectionObserver.observe(s));
  }

  /* BACK TO TOP */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Footer year */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
