document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Carousel ---------- */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const slidesContainer = document.querySelector('.slides');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const dotsWrap = document.querySelector('.dots');
  let current = 0;
  let autoTimer = null;

  // build dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    if (i === 0) b.classList.add('active');
    dotsWrap.appendChild(b);
    b.addEventListener('click', () => goto(i));
  });
  const dots = Array.from(dotsWrap.children);

  function goto(index){
    current = (index + slides.length) % slides.length;
    const translate = -current * 100;
    slidesContainer.style.transform = `translateX(${translate}%)`;
    slides.forEach(s=> s.classList.remove('active'));
    slides[current].classList.add('active');
    dots.forEach(d=>d.classList.remove('active'));
    dots[current].classList.add('active');
    resetAuto();
  }

  function prev(){ goto(current-1) }
  function next(){ goto(current+1) }

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  function startAuto(){
    autoTimer = setInterval(()=> goto(current+1), 5000);
  }
  function resetAuto(){
    if(autoTimer) clearInterval(autoTimer);
    startAuto();
  }
  startAuto();

  /* ---------- Smooth scroll for nav links ---------- */
  function smoothScrollTo(hash){
    const el = document.querySelector(hash);
    if(!el) return;
    el.scrollIntoView({behavior:'smooth', block:'start'});
  }

  document.querySelectorAll('.nav a, .mobile-menu a, .slide-caption .btn').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const href = a.getAttribute('href');
      if(href && href.startsWith('#')) smoothScrollTo(href);
      document.getElementById('mobileMenu').style.display = 'none';
      document.getElementById('mobileMenu').setAttribute('aria-hidden','true');
    });
  });

  /* ---------- Lazy load images ---------- */
  const lazyImgs = Array.from(document.querySelectorAll('img.lazy'));
  const imgObserver = new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        obs.unobserve(img);
      }
    });
  }, {rootMargin:'120px 0px', threshold: 0.01});
  lazyImgs.forEach(img => imgObserver.observe(img));

  /* ---------- Fade in on scroll ---------- */
  const fades = Array.from(document.querySelectorAll('.fade'));
  const fadeObserver = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('visible');
    });
  }, {threshold:0.18});
  fades.forEach(f => fadeObserver.observe(f));

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImage');
  const lbClose = document.getElementById('lbClose');

  const lbTargets = Array.from(document.querySelectorAll('.panel-media img, .card-spot img'));
  lbTargets.forEach(img=>{
    img.addEventListener('click', ()=>{
      lbImg.src = img.src || img.dataset.src;
      lightbox.style.display = 'flex';
      lightbox.setAttribute('aria-hidden','false');
    });
  });
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e)=>{
    if(e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e)=> { if(e.key === 'Escape') closeLightbox();});
  function closeLightbox(){
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden','true');
    lbImg.src = '';
  }

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('site-theme') || 'light';
  document.body.setAttribute('data-theme', savedTheme);
  themeToggle.addEventListener('click', ()=>{
    const cur = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', cur);
    localStorage.setItem('site-theme', cur);
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', ()=>{
    const shown = mobileMenu.style.display === 'block';
    mobileMenu.style.display = shown ? 'none' : 'block';
    mobileMenu.setAttribute('aria-hidden', shown ? 'true' : 'false');
  });

  /* ---------- Back to top ---------- */
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 480) toTop.style.display = 'block';
    else toTop.style.display = 'none';
  });
  toTop.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

  /* ---------- Prefetch images ---------- */
  const prefetch = Array.from(document.querySelectorAll('img')).map(img => img.dataset.src || img.src);
  prefetch.forEach(src => {
    const i = new Image(); i.src = src;
  });

});
