// Reveal animation
// Selects all elements with the class "reveal"
const revealElements = document.querySelectorAll(".reveal");

// Creates an IntersectionObserver to watch when elements enter the screen
const revealObserver = new IntersectionObserver(
  (entries) => {
    // Loops through each observed entry
    entries.forEach((entry) => {
      // Checks if the element is visible in the viewport
      if (entry.isIntersecting) {
        // Adds the class "visible" when the element appears on screen
        entry.target.classList.add("visible");

        // Stops observing this element after it becomes visible once
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
  // threshold 0.12 means about 12% of the element must appear before triggering
);

// Starts observing each element with the "reveal" class
revealElements.forEach((element) => revealObserver.observe(element));


// Contact form
// Gets the contact form element by its ID
const contactForm = document.getElementById("contactForm");

// Gets the paragraph where form feedback message will appear
const formMessage = document.getElementById("formMessage");

// Checks that both elements exist before adding form logic
if (contactForm && formMessage) {
  // Adds an event listener for form submission
  contactForm.addEventListener("submit", (event) => {
    // Prevents the page from refreshing when the form is submitted
    event.preventDefault();

    // Displays a message to the user
    formMessage.textContent =
      "Thanks for reaching out. This portfolio form is currently for demonstration purposes.";

    // Clears all input fields in the form
    contactForm.reset();
  });
}


// Project filters
// Selects all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Selects all elements that have a data-category attribute
const filterTargets = document.querySelectorAll("[data-category]");

// Only runs the filter code if buttons and targets exist
if (filterButtons.length > 0 && filterTargets.length > 0) {
  // Loops through each filter button
  filterButtons.forEach((button) => {
    // Adds a click event to each button
    button.addEventListener("click", () => {
      // Gets the filter category from the clicked button
      const selectedFilter = button.getAttribute("data-filter");

      // Removes the "active" class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Adds the "active" class to the clicked button
      button.classList.add("active");

      // Loops through each filter target
      filterTargets.forEach((item) => {
        // Gets the category of the current item
        const category = item.getAttribute("data-category");

        // Shows the item if "all" is selected or category matches
        if (selectedFilter === "all" || selectedFilter === category) {
          item.style.display = "";
        } else {
          // Hides the item if it does not match the selected category
          item.style.display = "none";
        }
      });
    });
  });
}


// Active nav highlighting
// Selects navigation links that point to section IDs
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

// Selects all sections that have an ID
const sections = document.querySelectorAll("section[id]");

// Function to update which nav link is currently active
const setActiveLink = () => {
  // Stores the currently visible section ID
  let currentSectionId = "";

  // Loops through each section
  sections.forEach((section) => {
    // Gets the section's top position, adjusted upward by 130px
    const sectionTop = section.offsetTop - 130;

    // Gets the height of the section
    const sectionHeight = section.offsetHeight;

    // Checks if the page scroll position is inside this section
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      // Saves this section's ID as the active one
      currentSectionId = section.getAttribute("id");
    }
  });

  // Loops through all nav links
  navLinks.forEach((link) => {
    // Removes the active class from every link first
    link.classList.remove("active-link");

    // Removes the # symbol from the href value
    const target = link.getAttribute("href").replace("#", "");

    // If the link matches the current section, make it active
    if (target === currentSectionId) {
      link.classList.add("active-link");
    }
  });
};

// Runs the active link function whenever the user scrolls
window.addEventListener("scroll", setActiveLink);

// Runs the active link function when the page first loads
window.addEventListener("load", setActiveLink);


// Theme toggle
// Selects the theme toggle button
const themeToggle = document.getElementById("themeToggle");

// Selects the icon inside the theme toggle button
const themeIcon = document.querySelector(".theme-icon");

// Function to apply either light or dark theme
const applyTheme = (theme) => {
  // If theme is light mode
  if (theme === "light") {
    // Adds the light-mode class to the body
    document.body.classList.add("light-mode");

    // Changes the icon to a moon symbol
    if (themeIcon) themeIcon.textContent = "☾";
  } else {
    // Removes the light-mode class for dark mode
    document.body.classList.remove("light-mode");

    // Changes the icon back to a sun symbol
    if (themeIcon) themeIcon.textContent = "☀";
  }
};

// Gets saved theme from localStorage, or defaults to dark mode
const savedTheme = localStorage.getItem("owen-theme") || "dark";

// Applies the saved theme immediately when the page loads
applyTheme(savedTheme);

// Checks if the theme toggle button exists
if (themeToggle) {
  // Adds click event to switch theme
  themeToggle.addEventListener("click", () => {
    // Decides the next theme based on current body class
    const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";

    // Saves the new theme in localStorage
    localStorage.setItem("owen-theme", nextTheme);

    // Applies the new theme
    applyTheme(nextTheme);
  });
}


// Background engineering network with cursor deformation
// Selects the canvas element used for the animated background
const canvas = document.getElementById("bg-canvas");

// Runs this animation code only if the canvas exists
if (canvas) {
  // Gets the 2D drawing context for the canvas
  const ctx = canvas.getContext("2d");

  // Stores all moving particles
  let particles = [];

  // Sets the total number of particles
  const particleCount = 68;

  // Stores mouse position and interaction settings
  const mouse = {
    x: -9999, // default far-away x position
    y: -9999, // default far-away y position
    radius: 180, // area around cursor that affects particles
    active: false, // whether the cursor is currently interacting
  };

  // Resizes the canvas to match the browser window size
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Recreates particles after resizing
    createParticles();
  };

  // Chooses different colours depending on light or dark theme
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

  // Creates the particle objects
  const createParticles = () => {
    // Clears old particles
    particles = [];

    // Creates new particles based on particleCount
    for (let i = 0; i < particleCount; i += 1) {
      particles.push({
        x: Math.random() * canvas.width, // random starting x
        y: Math.random() * canvas.height, // random starting y
        baseX: 0, // base x position for motion
        baseY: 0, // base y position for motion
        vx: (Math.random() - 0.5) * 0.28, // x movement speed
        vy: (Math.random() - 0.5) * 0.28, // y movement speed
        r: Math.random() * 2.2 + 1.1, // particle radius
      });
    }

    // Sets base position equal to current position after creation
    particles.forEach((p) => {
      p.baseX = p.x;
      p.baseY = p.y;
    });
  };

  // Updates mouse position and marks interaction as active
  const handlePointerMove = (x, y) => {
    mouse.x = x;
    mouse.y = y;
    mouse.active = true;
  };

  // Tracks mouse movement on desktop
  window.addEventListener("mousemove", (event) => {
    handlePointerMove(event.clientX, event.clientY);
  });

  // Tracks finger movement on touch devices
  window.addEventListener(
    "touchmove",
    (event) => {
      // Checks if at least one touch point exists
      if (event.touches.length > 0) {
        handlePointerMove(event.touches[0].clientX, event.touches[0].clientY);
      }
    },
    { passive: true }
  );

  // Detects when the mouse leaves the browser window
  window.addEventListener("mouseleave", () => {
    mouse.active = false;
    mouse.x = -9999;
    mouse.y = -9999;
  });

  // Main drawing loop for the animated background
  const draw = () => {
    // Gets colours based on current theme
    const colours = getThemeColours();

    // Clears the whole canvas before redrawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // First loop: update and draw each particle
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      // Moves the particle's base position
      p.baseX += p.vx;
      p.baseY += p.vy;

      // Reverses direction if particle reaches canvas edge
      if (p.baseX < 0 || p.baseX > canvas.width) p.vx *= -1;
      if (p.baseY < 0 || p.baseY > canvas.height) p.vy *= -1;

      // Target position starts as normal base position
      let targetX = p.baseX;
      let targetY = p.baseY;

      // Tracks whether this particle is near the mouse
      let isNearMouse = false;

      // Calculates distance from particle to mouse
      const dxMouse = targetX - mouse.x;
      const dyMouse = targetY - mouse.y;
      const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

      // If mouse is active and particle is inside interaction radius
      if (mouse.active && distMouse < mouse.radius) {
        isNearMouse = true;

        // Stronger force when particle is closer to mouse
        const force = (mouse.radius - distMouse) / mouse.radius;

        // Gets angle from mouse to particle
        const angle = Math.atan2(dyMouse, dxMouse);

        // Repel pushes particle away
        const repel = force * 26;

        // Swirl adds slight curved motion
        const swirl = force * 10;

        // Applies repel and swirl to target position
        targetX += Math.cos(angle) * repel - Math.sin(angle) * swirl;
        targetY += Math.sin(angle) * repel + Math.cos(angle) * swirl;
      }

      // Smoothly moves particle toward target position
      p.x += (targetX - p.x) * 0.12;
      p.y += (targetY - p.y) * 0.12;

      // Draws the particle as a circle
      ctx.beginPath();
      ctx.arc(p.x, p.y, isNearMouse ? p.r * 1.45 : p.r, 0, Math.PI * 2);

      // Sets fill colour depending on whether particle is near mouse
      ctx.fillStyle = isNearMouse ? colours.nearDot : colours.dot;

      // Adds glow effect
      ctx.shadowColor = isNearMouse ? colours.nearDot : colours.glow;
      ctx.shadowBlur = isNearMouse ? 14 : 9;

      // Fills the particle circle
      ctx.fill();

      // Resets shadow blur after drawing
      ctx.shadowBlur = 0;
    }

    // Second loop: draw lines between nearby particles
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const p = particles[i];
        const q = particles[j];

        // Finds distance between two particles
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Only connect particles if they are close enough
        if (dist < 150) {
          // Finds midpoint between the two particles
          const midX = (p.x + q.x) / 2;
          const midY = (p.y + q.y) / 2;

          // Finds midpoint distance from mouse
          const mdx = midX - mouse.x;
          const mdy = midY - mouse.y;
          const mouseDist = Math.sqrt(mdx * mdx + mdy * mdy);

          // Checks whether the midpoint is near the mouse
          const nearMouse = mouse.active && mouseDist < mouse.radius;

          // Starts drawing a line
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);

          // If near mouse, bend the line slightly toward the cursor
          if (nearMouse) {
            const curveStrength = (mouse.radius - mouseDist) / mouse.radius;
            const controlX = midX + (mouse.x - midX) * 0.18 * curveStrength;
            const controlY = midY + (mouse.y - midY) * 0.18 * curveStrength;
            ctx.quadraticCurveTo(controlX, controlY, q.x, q.y);
          } else {
            // Otherwise draw a straight line
            ctx.lineTo(q.x, q.y);
          }

          // Sets line colour depending on whether near the mouse
          ctx.strokeStyle = nearMouse ? colours.nearLine : colours.line;

          // Makes near-mouse lines slightly thicker
          ctx.lineWidth = nearMouse ? 1.3 : 1;

          // Draws the line
          ctx.stroke();
        }
      }
    }

    // Repeats the draw function every animation frame
    requestAnimationFrame(draw);
  };

  // Sets the canvas size and generates particles at the start
  resizeCanvas();

  // Starts the animation loop
  draw();

  // Resizes the canvas again if the browser window changes size
  window.addEventListener("resize", resizeCanvas);
}