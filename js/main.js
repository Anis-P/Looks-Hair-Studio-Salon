// Looks Hair Studio - main JS
document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll
  const nav = document.querySelector('.navbar');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll); onScroll();

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open'); links.classList.remove('open');
    }));
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }});
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Counter animation
  const counters = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; const target = +el.dataset.count; const suffix = el.dataset.suffix || '';
      let cur = 0; const step = Math.max(1, Math.ceil(target / 60));
      const t = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(t); }
        el.textContent = cur.toLocaleString() + suffix;
      }, 24);
      cio.unobserve(el);
    });
  }, { threshold: 0.3 });
  counters.forEach(c => cio.observe(c));

  // Forms - friendly handler (works offline; replace action with Formspree URL when ready)
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const orig = btn.textContent;
      btn.textContent = 'Sending...'; btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Thank you! We\'ll call you shortly';
        form.reset();
        setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 3000);
      }, 800);
    });
  });
});
