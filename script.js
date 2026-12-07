
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

const links = document.querySelectorAll('.nav-link');
links.forEach(link => link.addEventListener('click', () => {
  const menu = document.getElementById('menu');
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));


const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('header[id], section[id]').forEach(s => spy.observe(s));


const typed = document.getElementById('typed');
const words = ['responsive websites', 'clean layouts', 'interactive pages'];
let w = 0, c = 0, deleting = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(type, 90); }
  else if (!deleting) { deleting = true; setTimeout(type, 1400); }
  else if (c > 0) { c--; setTimeout(type, 45); }
  else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
}
if (matchMedia('(prefers-reduced-motion: reduce)').matches) typed.textContent = words[0];
else type();


const reveal = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('show'), e.target.dataset.delay || 0);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

const rings = document.querySelectorAll('.ring');
const ringObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.setProperty('--p', e.target.dataset.p); obs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
rings.forEach(r => ringObs.observe(r));


document.querySelectorAll('.glass').forEach(card => {
  card.addEventListener('mousemove', e => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', e.clientX - box.left + 'px');
    card.style.setProperty('--y', e.clientY - box.top + 'px');
  });
});

 
const form = document.getElementById('form');
const sent = document.getElementById('sent');
const failed = document.getElementById('failed');
const sendBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async e => {
  e.preventDefault();
  sent.classList.add('d-none');
  failed.classList.add('d-none');

 
  let allGood = true;
  form.querySelectorAll('.form-control').forEach(f => {
    const good = f.value.trim() !== '' && f.checkValidity();
    f.classList.toggle('is-invalid', !good);
    f.classList.toggle('is-valid', good);
    if (!good) allGood = false;
  });
  if (!allGood) return;

  sendBtn.disabled = true;
  sendBtn.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }   // asks Formspree to answer with JSON instead of redirecting
    });
    if (!res.ok) throw new Error('Request failed');
    sent.classList.remove('d-none');
    form.reset();
    form.querySelectorAll('.is-valid').forEach(f => f.classList.remove('is-valid'));
  } catch (err) {
    failed.classList.remove('d-none');
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send message';
  }
});

// ===== 8. Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
