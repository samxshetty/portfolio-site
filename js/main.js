// Custom cursor
const ring = document.getElementById('cursorRing');
const dot = document.getElementById('cursorDot');
let rx = 0, ry = 0, mx = 0, my = 0;

window.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (dot) { dot.style.left = mx + 'px'; dot.style.top = my + 'px'; }
});

function loop() {
  rx += (mx - rx) * 0.18;
  ry += (my - ry) * 0.18;
  if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
  requestAnimationFrame(loop);
}
loop();

document.querySelectorAll('a, button, .skill-card, .proj-card, .field input, .field textarea').forEach(el => {
  el.addEventListener('mouseenter', () => ring && ring.classList.add('active'));
  el.addEventListener('mouseleave', () => ring && ring.classList.remove('active'));
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Skill meters
const meters = document.querySelectorAll('.meter i');
const mio = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const w = entry.target.getAttribute('data-w');
      entry.target.style.transform = `scaleX(${w / 100})`;
      mio.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
meters.forEach(m => mio.observe(m));

// Contact form 
const form = document.getElementById('collabForm');
const YOUR_EMAIL = 'samridhshetty2007@gmail.com';

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const message = document.getElementById('c-message').value.trim();

    const subject = `Portfolio message from ${name}`;
    const body = `From: ${name} (${email})\n\n${message}`;

    const mailtoLink =
      `mailto:${YOUR_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  });
}