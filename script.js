(function () {
  'use strict';

  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');

  let progress = 0;
  const loaderTimer = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderTimer);
    }
    fill.style.width = progress + '%';

    if (progress >= 100) {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.querySelectorAll('.slide-up').forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 100);
        });
        initCounters();
        initShowcase();
      }, 380);
    }
  }, 55);

  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let fx = mx;
  let fy = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    if (cursor) {
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    }
  });

  (function animateFollower() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    if (follower) {
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
    }
    requestAnimationFrame(animateFollower);
  })();

  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });
  }

  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  const aboutPanel = document.querySelector('.about-panel');
  if (aboutPanel) {
    const panelObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.ap-fill').forEach(bar => {
            const w = bar.style.getPropertyValue('--w') || '80%';
            bar.style.width = w;
          });
        }
      });
    }, { threshold: 0.3 });

    panelObs.observe(aboutPanel);
  }

  function initCounters() {
    document.querySelectorAll('.counter').forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      let start = 0;
      const step = target / (1600 / 16);

      const timer = setInterval(() => {
        start += step;
        if (start >= target) {
          start = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(start);
      }, 16);
    });
  }

  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  const form = document.getElementById('kontaktForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btnText = form.querySelector('.btn-submit span');
      const original = btnText.textContent;
      btnText.textContent = '✓ Poruka poslana!';
      form.reset();
      setTimeout(() => {
        btnText.textContent = original;
      }, 3000);
    });
  }

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');

    if (orb1) orb1.style.transform = `translateY(${y * 0.12}px)`;
    if (orb2) orb2.style.transform = `translateY(${-y * 0.07}px)`;
  }, { passive: true });

  const heroCard = document.querySelector('.floating-card');
  if (heroCard) {
    heroCard.addEventListener('mousemove', e => {
      const r = heroCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroCard.style.transform =
        `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });

    heroCard.addEventListener('mouseleave', () => {
      heroCard.style.transform = '';
    });
  }

  function initShowcase() {
    const slides = Array.from(document.querySelectorAll('.showcase-slide'));
    const dotsWrap = document.getElementById('showcaseDots');
    const thumbsWrap = document.getElementById('thumbsStrip');
    const prevBtn = document.getElementById('showcasePrev');
    const nextBtn = document.getElementById('showcaseNext');
    const currentNum = document.getElementById('slideCurrentNum');
    const totalNum = document.getElementById('slideTotalNum');

    if (!slides.length || !dotsWrap || !thumbsWrap) return;

    let current = 0;

    totalNum.textContent = String(slides.length).padStart(2, '0');

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'showcase-dot' + (i === 0 ? ' active' : '');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.setAttribute('aria-label', `Slika ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const thumbUrls = [
      'https://images.unsplash.com/photo-1582121427592-0f2769b26d55?w=160&q=60&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=160&q=60&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566248078820-0b6cbadd7d6d?w=160&q=60&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=160&q=60&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=160&q=60&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601058272524-0611e132f3d9?w=160&q=60&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1635405074683-96d6921a2a68?w=160&q=60&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=160&q=60&auto=format&fit=crop'
    ];

    slides.forEach((_, i) => {
      const thumb = document.createElement('button');
      thumb.className = 'thumb' + (i === 0 ? ' active' : '');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', `Slika ${i + 1}`);

      const img = document.createElement('img');
      img.src = thumbUrls[i] || thumbUrls[0];
      img.alt = '';
      img.loading = 'lazy';

      thumb.appendChild(img);
      thumb.addEventListener('click', () => goTo(i));
      thumbsWrap.appendChild(thumb);
    });

    function goTo(index) {
      slides[current].classList.remove('active');
      dotsWrap.children[current].classList.remove('active');
      dotsWrap.children[current].setAttribute('aria-selected', 'false');
      thumbsWrap.children[current].classList.remove('active');

      current = (index + slides.length) % slides.length;

      slides[current].classList.add('active');
      dotsWrap.children[current].classList.add('active');
      dotsWrap.children[current].setAttribute('aria-selected', 'true');
      thumbsWrap.children[current].classList.add('active');

      currentNum.textContent = String(current + 1).padStart(2, '0');
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') goTo(current - 1);
      if (e.key === 'ArrowRight') goTo(current + 1);
    });

    let touchStartX = 0;
    const showcase = document.getElementById('showcase');
    if (showcase) {
      showcase.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });

      showcase.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
      }, { passive: true });
    }
  }
})();