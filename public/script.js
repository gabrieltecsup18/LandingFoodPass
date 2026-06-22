// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Intersection observer for step reveals
const steps = document.querySelectorAll('.step');
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.2 });
steps.forEach(s => stepObserver.observe(s));

// Mobile burger
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');
if (burger) {
  burger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    Object.assign(navLinks.style, open
      ? { display: '' }
      : {
          display: 'flex', flexDirection: 'column',
          position: 'absolute', top: '68px', left: '0', right: '0',
          background: 'white', padding: '20px 28px', gap: '20px',
          borderBottom: '1px solid #e5e7eb',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
        }
    );
  });
}

// Smooth close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => { navLinks.style.display = ''; });
});