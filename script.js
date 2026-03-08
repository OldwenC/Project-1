// Reveal animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// Contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent =
      "Thanks for reaching out. This portfolio form is currently for demonstration purposes.";
    contactForm.reset();
  });
}

// Project filters
const filterButtons = document.querySelectorAll(".filter-btn");
const filterTargets = document.querySelectorAll("[data-category]");

if (filterButtons.length > 0 && filterTargets.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      filterTargets.forEach((item) => {
        const category = item.getAttribute("data-category");

        if (selectedFilter === "all" || selectedFilter === category) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
}

// Active nav highlighting
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = document.querySelectorAll("section[id]");

const setActiveLink = () => {
  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active-link");
    const target = link.getAttribute("href").replace("#", "");
    if (target === currentSectionId) {
      link.classList.add("active-link");
    }
  });
};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");

const applyTheme = (theme) => {
  if (theme === "light") {
    document.body.classList.add("light-mode");
    if (themeIcon) themeIcon.textContent = "☾";
  } else {
    document.body.classList.remove("light-mode");
    if (themeIcon) themeIcon.textContent = "☀";
  }
};

const savedTheme = localStorage.getItem("owen-theme") || "dark";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
    localStorage.setItem("owen-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

// Background engineering network with cursor deformation
const canvas = document.getElementById("bg-canvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  const particleCount = 68;
  const mouse = {
    x: -9999,
    y: -9999,
    radius: 180,
    active: false,
  };

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createParticles();
  };

  const getThemeColours = () => {
    const isLight = document.body.classList.contains("light-mode");
    return {
      dot: isLight ? "rgba(72, 103, 138, 0.52)" : "rgba(214, 226, 240, 0.72)",
      line: isLight ? "rgba(91, 127, 167, 0.22)" : "rgba(143, 169, 201, 0.28)",
      glow: isLight ? "rgba(91, 127, 167, 0.16)" : "rgba(143, 169, 201, 0.34)",
      nearDot: isLight ? "rgba(58, 90, 128, 0.8)" : "rgba(235, 242, 250, 0.95)",
      nearLine: isLight ? "rgba(91, 127, 167, 0.36)" : "rgba(176, 198, 222, 0.48)",
    };
  };

  const createParticles = () => {
    particles = [];
    for (let i = 0; i < particleCount; i += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseX: 0,
        baseY: 0,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 2.2 + 1.1,
      });
    }
    particles.forEach((p) => {
      p.baseX = p.x;
      p.baseY = p.y;
    });
  };

  const handlePointerMove = (x, y) => {
    mouse.x = x;
    mouse.y = y;
    mouse.active = true;
  };

  window.addEventListener("mousemove", (event) => {
    handlePointerMove(event.clientX, event.clientY);
  });

  window.addEventListener(
    "touchmove",
    (event) => {
      if (event.touches.length > 0) {
        handlePointerMove(event.touches[0].clientX, event.touches[0].clientY);
      }
    },
    { passive: true }
  );

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
    mouse.x = -9999;
    mouse.y = -9999;
  });

  const draw = () => {
    const colours = getThemeColours();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      p.baseX += p.vx;
      p.baseY += p.vy;

      if (p.baseX < 0 || p.baseX > canvas.width) p.vx *= -1;
      if (p.baseY < 0 || p.baseY > canvas.height) p.vy *= -1;

      let targetX = p.baseX;
      let targetY = p.baseY;
      let isNearMouse = false;

      const dxMouse = targetX - mouse.x;
      const dyMouse = targetY - mouse.y;
      const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

      if (mouse.active && distMouse < mouse.radius) {
        isNearMouse = true;
        const force = (mouse.radius - distMouse) / mouse.radius;
        const angle = Math.atan2(dyMouse, dxMouse);
        const repel = force * 26;
        const swirl = force * 10;

        targetX += Math.cos(angle) * repel - Math.sin(angle) * swirl;
        targetY += Math.sin(angle) * repel + Math.cos(angle) * swirl;
      }

      p.x += (targetX - p.x) * 0.12;
      p.y += (targetY - p.y) * 0.12;

      ctx.beginPath();
      ctx.arc(p.x, p.y, isNearMouse ? p.r * 1.45 : p.r, 0, Math.PI * 2);
      ctx.fillStyle = isNearMouse ? colours.nearDot : colours.dot;
      ctx.shadowColor = isNearMouse ? colours.nearDot : colours.glow;
      ctx.shadowBlur = isNearMouse ? 14 : 9;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const p = particles[i];
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          const midX = (p.x + q.x) / 2;
          const midY = (p.y + q.y) / 2;
          const mdx = midX - mouse.x;
          const mdy = midY - mouse.y;
          const mouseDist = Math.sqrt(mdx * mdx + mdy * mdy);
          const nearMouse = mouse.active && mouseDist < mouse.radius;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);

          if (nearMouse) {
            const curveStrength = (mouse.radius - mouseDist) / mouse.radius;
            const controlX = midX + (mouse.x - midX) * 0.18 * curveStrength;
            const controlY = midY + (mouse.y - midY) * 0.18 * curveStrength;
            ctx.quadraticCurveTo(controlX, controlY, q.x, q.y);
          } else {
            ctx.lineTo(q.x, q.y);
          }

          ctx.strokeStyle = nearMouse ? colours.nearLine : colours.line;
          ctx.lineWidth = nearMouse ? 1.3 : 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  };

  resizeCanvas();
  draw();
  window.addEventListener("resize", resizeCanvas);
}