/* ============================================
   animations.js — IntersectionObserver scroll
   reveals, counter animation, hero particles
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Scroll Reveal ----------
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach(el => revealObserver.observe(el));

  // ---------- Text Wipe Reveal ----------
  const wipeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('wipe-active');
        wipeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal-wipe-lr, .reveal-wipe-tb')
    .forEach(el => wipeObserver.observe(el));

  // ---------- Count-Up Animation ----------
  const countEls = document.querySelectorAll('.count-up');
  let countAnimated = false;

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countAnimated) {
          countAnimated = true;
          animateCounters();
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsRow = document.querySelector('#about-counters');
  if (statsRow) countObserver.observe(statsRow);

  function animateCounters() {
    countEls.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1800;
      const start = performance.now();

      function step(timestamp) {
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.floor(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }

      requestAnimationFrame(step);
    });
  }

  // ---------- Skill Progress Bars ----------
  const skillCards = document.querySelectorAll('.skill-card');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target.querySelector('.skill-progress-fill');
          if (bar && !bar.classList.contains('animated')) {
            const target = bar.getAttribute('data-progress');
           bar.classList.add('animated');
          // Set width immediately — CSS hover handles the reveal animation
           bar.style.width = target + '%';
          }
        }
      });
    },
    { threshold: 0.3 }
  );

  skillCards.forEach(card => skillObserver.observe(card));

  // ---------- Hero Particle Canvas ----------
});

// ==========================================
// Hero Particles — Local Canvas per Section
// ==========================================
window.addEventListener('load', function () {

  const containers = document.querySelectorAll('.particles-section');
  if (!containers.length) return;
  containers.forEach(function(container) { initParticles(container); });

  function initParticles(container) {

    const canvas = document.createElement('canvas');
    canvas.className = 'particle-canvas-local';
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const CONFIG = {
      revealRadius:  250,
      connectDist:   110,
      dotRadius:     5,
      speed:         0.4,
      attractRadius: 120,
      attractForce:  0.005,
    };

    let W, H, DPR;
    let particles = [];
    let mouse     = { x: -99999, y: -99999 };
    let cursorOn  = false;

    function isMobile() { return window.innerWidth <= 768; }

    function getCount() {
      return isMobile()
        ? Math.max(30, Math.round((W * H) / 7500))
        : Math.max(60, Math.round((W * H) / 5000));
    }

    function resize() {
      const rect = container.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      DPR = window.devicePixelRatio || 1;
      canvas.width  = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.imageSmoothingEnabled = false;
    }

    function createParticle() {
      const angle = Math.random() * Math.PI * 2;
      const spd   = CONFIG.speed * (0.4 + Math.random() * 0.9);
      return {
        x:  Math.random() * W,
        y:  Math.random() * H,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        r:  CONFIG.dotRadius * (0.8 + Math.random() * 0.5),
        turnSpeed: (Math.random() - 0.5) * 0.006,
      };
    }

    function init() {
      resize();
      particles = Array.from({ length: getCount() }, createParticle);
    }

    function getVis(x, y) {
      if (!cursorOn) return 0;
      const dx = x - mouse.x;
      const dy = y - mouse.y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d >= CONFIG.revealRadius) return 0;
      const t = 1 - d / CONFIG.revealRadius;
      return t * t;
    }

    function animate() {
      ctx.clearRect(0, 0, W, H);

    /*
      // Cursor glow
      if (cursorOn) {
        const glow = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, 80
        );
        glow.addColorStop(0,   'rgba(255, 255, 255, 0.12)');
        glow.addColorStop(0.2, 'rgba(255, 255, 255, 0.05)');
        glow.addColorStop(1,   'rgba(255, 255, 255, 0)');
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 130, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      }
    */

      particles.forEach(p => {
        const angle = Math.atan2(p.vy, p.vx) + p.turnSpeed;
        const spd   = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        p.vx = Math.cos(angle) * spd;
        p.vy = Math.sin(angle) * spd;

        if (cursorOn) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < CONFIG.attractRadius && d > 0) {
            const force = (1 - d / CONFIG.attractRadius) * CONFIG.attractForce;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }

        const spd2   = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const maxSpd = CONFIG.speed * 2.5;
        if (spd2 > maxSpd) {
          p.vx = (p.vx / spd2) * maxSpd;
          p.vy = (p.vy / spd2) * maxSpd;
        }

        p.x += p.vx; p.y += p.vy;
        if (p.x < -20)    p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20)    p.y = H + 20;
        if (p.y > H + 20) p.y = -20;
      });

      if (!cursorOn) { requestAnimationFrame(animate); return; }

      const vis = particles.map(p => getVis(p.x, p.y));

      ctx.lineCap  = 'butt';
      ctx.lineJoin = 'miter';
      ctx.lineWidth = 1.0;

      for (let i = 0; i < particles.length; i++) {
        if (vis[i] <= 0) continue;
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          if (vis[j] <= 0) continue;
          const b = particles[j];
          const dx   = b.x - a.x;
          const dy   = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > CONFIG.connectDist) continue;
          const alpha = Math.min(vis[i], vis[j]) * (1 - dist / CONFIG.connectDist);
          if (alpha < 0.02) continue;
          ctx.beginPath();
          ctx.moveTo(Math.round(a.x) + 0.5, Math.round(a.y) + 0.5);
          ctx.lineTo(Math.round(b.x) + 0.5, Math.round(b.y) + 0.5);
          ctx.strokeStyle = `rgba(255,255,255,${Math.min(alpha * 1.8, 1)})`;
          ctx.stroke();
        }
      }

      particles.forEach((p, i) => {
        if (vis[i] <= 0) return;
        ctx.beginPath();
        ctx.arc(Math.round(p.x), Math.round(p.y), p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.min(vis[i] * 1.5, 1)})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
      resize();
      particles = Array.from({ length: getCount() }, createParticle);
    });
    window.addEventListener('mousemove', e => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx >= 0 && lx <= W && ly >= 0 && ly <= H) {
        mouse.x = lx; mouse.y = ly; cursorOn = true;
      } else {
        cursorOn = false; mouse.x = -99999; mouse.y = -99999;
      }
    });
    container.addEventListener('mouseleave', () => {
      cursorOn = false; mouse.x = -99999; mouse.y = -99999;
    });
    container.addEventListener('touchmove', e => {
      const touch = e.touches[0];
      const rect  = container.getBoundingClientRect();
      const lx = touch.clientX - rect.left;
      const ly = touch.clientY - rect.top;
      if (lx >= 0 && lx <= W && ly >= 0 && ly <= H) {
        mouse.x = lx; mouse.y = ly; cursorOn = true;
      }
    }, { passive: true });
    container.addEventListener('touchend',    () => { cursorOn = false; mouse.x = -99999; mouse.y = -99999; });
    container.addEventListener('touchcancel', () => { cursorOn = false; mouse.x = -99999; mouse.y = -99999; });

    init();
    animate();
  }
});
