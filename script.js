document.getElementById('year').textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 40);
});

document.querySelectorAll('.cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.service-group').forEach(g => g.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});

function handleSubmit(e){
  e.preventDefault();
  const name = document.getElementById('cf-name').value;
  const service = document.getElementById('cf-service').value;
  const phone = document.getElementById('cf-phone').value;
  const msg = document.getElementById('cf-msg').value;
  const subject = encodeURIComponent('Consultation Request: ' + service);
  const body = encodeURIComponent(
    'Name: ' + name + '\nPhone: ' + phone + '\nTreatment: ' + service + '\nMessage: ' + msg
  );
  window.location.href = 'mailto:sohail.ahmad.7013@gmail.com?subject=' + subject + '&body=' + body;
}

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));

const heroArt = document.getElementById('heroArt');
if (heroArt) {
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    heroArt.style.transform = `translate(${x}px, ${y}px)`;
  });
}

const mobileToggle = document.getElementById('mobileToggle');
const mobileNav = document.getElementById('mobileNav');
if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', open);
    mobileNav.setAttribute('aria-hidden', !open);
  });

  document.querySelectorAll('.mobile-nav a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  }));

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) {
      mobileNav.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    }
  });

  document.addEventListener('keyup', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    }
  });
}
