const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const revealElements = document.querySelectorAll('.reveal');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    body.classList.toggle('menu-open');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('menu-open');
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

const interactiveCards = document.querySelectorAll(
  '.feature-card, .product-card, .info-card, .contact-card, .timeline-item, .trade-card, .stack-card'
);

interactiveCards.forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    card.style.backgroundImage = `
      radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,0.12), transparent 28%),
      linear-gradient(135deg, rgba(255,255,255,0.03), transparent 45%)
    `;
  });

  card.addEventListener('mouseleave', () => {
    card.style.backgroundImage = '';
  });
});

const routeLines = document.querySelectorAll('.route-line');
let routeAnimated = false;

const animateRouteLines = () => {
  if (routeAnimated) {
    return;
  }

  routeLines.forEach((line, index) => {
    line.animate(
      [
        { opacity: 0, transform: `${line.style.transform || getComputedStyle(line).transform}` },
        { opacity: 1, offset: 0.4 },
        { opacity: 0.5 }
      ],
      {
        duration: 1800 + index * 400,
        iterations: 1,
        fill: 'forwards',
        easing: 'ease-out',
      }
    );
  });

  routeAnimated = true;
};

const routeMap = document.querySelector('.route-map');

if (routeMap) {
  const routeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateRouteLines();
          routeObserver.disconnect();
        }
      });
    },
    { threshold: 0.35 }
  );

  routeObserver.observe(routeMap);
}

const inquiryForm = document.querySelector('[data-inquiry-form]');
const inquiryStatus = document.querySelector('[data-form-status]');

if (inquiryForm && inquiryStatus) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    inquiryStatus.textContent =
      'Inquiry draft captured. Connect this form to your email, CRM, or backend service when ready.';
    inquiryStatus.classList.add('is-visible');
    inquiryForm.reset();
  });
}

// Made with Bob
