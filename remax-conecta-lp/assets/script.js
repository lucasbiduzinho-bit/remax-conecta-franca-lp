const WHATSAPP_NUMBER = "5516999999999";
const WHATSAPP_MESSAGE = "Olá! Gostaria de falar com um consultor RE/MAX Conecta sobre imóveis em Franca SP.";

function whatsappLink() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}

function initWhatsapp() {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = whatsappLink();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function initBeamsCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = 0;
  let beams = [];

  function createBeam(index = 0) {
    return {
      x: Math.random() * width * 1.4 - width * 0.2,
      y: Math.random() * height * 1.4 - height * 0.2,
      width: 44 + Math.random() * 76,
      length: height * (1.5 + Math.random() * 1.2),
      angle: -38 + Math.random() * 14,
      speed: 0.32 + Math.random() * 0.42,
      opacity: 0.08 + Math.random() * 0.16,
      hue: index % 3 === 0 ? 355 : 205 + Math.random() * 35,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.012 + Math.random() * 0.018,
    };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = canvas.classList.contains("subtle") ? 12 : 22;
    beams = Array.from({ length: count }, (_, index) => createBeam(index));
  }

  function resetBeam(beam, index) {
    beam.y = height + 160;
    beam.x = (index % 4) * (width / 4) + Math.random() * width * 0.22;
    beam.width = 70 + Math.random() * 110;
    beam.length = height * (1.65 + Math.random() * .8);
    beam.speed = 0.32 + Math.random() * 0.38;
    beam.hue = index % 3 === 0 ? 355 : 205 + Math.random() * 35;
    beam.opacity = 0.08 + Math.random() * 0.16;
  }

  function drawBeam(beam) {
    ctx.save();
    ctx.translate(beam.x, beam.y);
    ctx.rotate((beam.angle * Math.PI) / 180);
    const pulseOpacity = beam.opacity * (0.82 + Math.sin(beam.pulse) * 0.18);
    const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);
    gradient.addColorStop(0, `hsla(${beam.hue}, 88%, 66%, 0)`);
    gradient.addColorStop(.18, `hsla(${beam.hue}, 88%, 66%, ${pulseOpacity * .52})`);
    gradient.addColorStop(.48, `hsla(${beam.hue}, 88%, 66%, ${pulseOpacity})`);
    gradient.addColorStop(.72, `hsla(${beam.hue}, 88%, 66%, ${pulseOpacity * .72})`);
    gradient.addColorStop(1, `hsla(${beam.hue}, 88%, 66%, 0)`);
    ctx.fillStyle = gradient;
    ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.filter = "blur(28px)";
    beams.forEach((beam, index) => {
      beam.y -= beam.speed;
      beam.pulse += beam.pulseSpeed;
      if (beam.y + beam.length < -160) resetBeam(beam, index);
      drawBeam(beam);
    });
    ctx.restore();
    rafId = requestAnimationFrame(animate);
  }

  resize();
  animate();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  return () => {
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
  };
}

function initAsmrCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = 0;
  let particles = [];
  const mouse = { x: -1000, y: -1000 };

  function particleCount() {
    return Math.min(620, Math.max(180, Math.floor((width * height) / 3600)));
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - .5) * .16;
      this.vy = (Math.random() - .5) * .16;
      this.size = Math.random() * 1.3 + .45;
      this.alpha = Math.random() * .28 + .08;
      this.color = Math.random() > .68 ? "240,245,255" : "86,92,108";
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - .5) * .035;
      this.glow = 0;
    }

    update() {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      const radius = Math.min(260, Math.max(170, width * .14));

      if (dist < radius) {
        const force = (radius - dist) / radius;
        this.vx += (dx / dist) * force * .06;
        this.vy += (dy / dist) * force * .06;
        this.vx += (dy / dist) * force * .34;
        this.vy -= (dx / dist) * force * .34;
        this.glow = force * .52;
      } else {
        this.glow *= .9;
      }

      this.x += this.vx;
      this.y += this.vy;
      this.vx *= .94;
      this.vy *= .94;
      this.vx += (Math.random() - .5) * .025;
      this.vy += (Math.random() - .5) * .025;
      this.rotation += this.rotationSpeed + (Math.abs(this.vx) + Math.abs(this.vy)) * .035;

      if (this.x < -24) this.x = width + 24;
      if (this.x > width + 24) this.x = -24;
      if (this.y < -24) this.y = height + 24;
      if (this.y > height + 24) this.y = -24;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      const alpha = Math.min(this.alpha + this.glow, .72);
      ctx.fillStyle = `rgba(${this.color}, ${alpha})`;
      if (this.glow > .22) {
        ctx.shadowBlur = 9 * this.glow;
        ctx.shadowColor = `rgba(170,210,255, ${this.glow})`;
      }
      ctx.beginPath();
      ctx.moveTo(0, -this.size * 2.6);
      ctx.lineTo(this.size, 0);
      ctx.lineTo(0, this.size * 2.6);
      ctx.lineTo(-this.size, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: particleCount() }, () => new Particle());
  }

  function animate() {
    ctx.fillStyle = "rgba(3, 7, 19, .18)";
    ctx.fillRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.update();
      particle.draw();
    });
    rafId = requestAnimationFrame(animate);
  }

  function handlePointerMove(event) {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  }

  function handlePointerLeave() {
    mouse.x = -1000;
    mouse.y = -1000;
  }

  resize();
  animate();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  window.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("pointerleave", handlePointerLeave);

  return () => {
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerleave", handlePointerLeave);
  };
}

function initCarousel(root) {
  const track = root.querySelector(".carousel-track");
  const slides = Array.from(root.querySelectorAll(".property-slide"));
  const prev = root.querySelector("[data-carousel-prev]");
  const next = root.querySelector("[data-carousel-next]");
  const dotsRoot = root.querySelector("[data-carousel-dots]");
  if (!track || slides.length === 0 || !dotsRoot) return;

  let index = 0;
  let timer = 0;
  let visible = 3;

  function getVisibleCount() {
    if (window.matchMedia("(max-width: 720px)").matches) return 1;
    if (window.matchMedia("(max-width: 1080px)").matches) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, slides.length - visible);
  }

  function buildDots() {
    dotsRoot.innerHTML = "";
    for (let i = 0; i <= maxIndex(); i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Ir para foto ${i + 1}`);
      dot.addEventListener("click", () => {
        index = i;
        update();
        restart();
      });
      dotsRoot.appendChild(dot);
    }
  }

  function update() {
    visible = getVisibleCount();
    index = Math.min(index, maxIndex());
    const gap = parseFloat(getComputedStyle(track).gap || "0");
    const step = slides[0].getBoundingClientRect().width + gap;
    track.style.transform = `translateX(${-index * step}px)`;
    Array.from(dotsRoot.children).forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
    });
  }

  function go(direction) {
    index += direction;
    if (index > maxIndex()) index = 0;
    if (index < 0) index = maxIndex();
    update();
  }

  function start() {
    timer = window.setInterval(() => go(1), 4200);
  }

  function stop() {
    window.clearInterval(timer);
  }

  function restart() {
    stop();
    start();
  }

  prev?.addEventListener("click", () => {
    go(-1);
    restart();
  });
  next?.addEventListener("click", () => {
    go(1);
    restart();
  });
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  window.addEventListener("resize", () => {
    visible = getVisibleCount();
    buildDots();
    update();
  });

  visible = getVisibleCount();
  buildDots();
  update();
  start();
}

function initScrolledHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("scrolled", window.scrollY > 60);
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initSpotlight() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty("--spot-x", `${x}%`);
    hero.style.setProperty("--spot-y", `${y}%`);
  });
}

function initBlurFade() {
  const els = document.querySelectorAll(".blur-fade");
  if (!els.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.07 }
  );
  els.forEach((el) => obs.observe(el));
}

function initTickers() {
  const tickers = document.querySelectorAll(".ticker-num[data-ticker]");
  if (!tickers.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.ticker, 10);
        const duration = 1400;
        const start = performance.now();
        const update = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target).toLocaleString("pt-BR");
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = target.toLocaleString("pt-BR");
        };
        requestAnimationFrame(update);
        obs.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  tickers.forEach((el) => obs.observe(el));
}

function initBrandBgCarousel(root, opts = {}) {
  const interval = opts.interval || 5000;
  const fade = opts.fade || 1800;
  const slides = Array.from(root.querySelectorAll("img"));
  if (slides.length < 2) {
    if (slides[0]) slides[0].classList.add("is-active");
    return;
  }
  let index = 0;
  // Garante 1 imagem ativa de início
  slides.forEach((s, i) => s.classList.toggle("is-active", i === 0));

  // Pausa quando seção sai do viewport
  let visible = true;
  const visObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        visible = e.isIntersecting;
      });
    },
    { threshold: 0.05 }
  );
  visObs.observe(root);

  setInterval(() => {
    if (!visible) return;
    const current = slides[index];
    index = (index + 1) % slides.length;
    const next = slides[index];
    next.classList.add("is-active");
    // remove anim do anterior depois do crossfade
    setTimeout(() => current.classList.remove("is-active"), fade);
  }, interval);
}

document.addEventListener("DOMContentLoaded", () => {
  initWhatsapp();
  initScrolledHeader();
  initSpotlight();
  initBlurFade();
  initTickers();
  document.querySelectorAll("[data-beams]").forEach(initBeamsCanvas);
  document.querySelectorAll("[data-asmr]").forEach(initAsmrCanvas);
  document.querySelectorAll("[data-carousel]").forEach(initCarousel);
  document.querySelectorAll("[data-brand-carousel]").forEach((el) =>
    initBrandBgCarousel(el, { interval: 5000, fade: 1800 })
  );
  document.querySelectorAll("[data-brand-featured]").forEach((el) =>
    initBrandBgCarousel(el, { interval: 5000, fade: 1800 })
  );
});
