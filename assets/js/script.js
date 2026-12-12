// Project visibility
const PROJECT_VISIBILITY = {
  "corporate-network": true,
  "home-lab-network": false,
  "pc-rebuild": false,
  "security-lab": false,
};

document.querySelectorAll(".project-card[data-project]").forEach((card) => {
  const id = card.dataset.project;
  if (PROJECT_VISIBILITY[id] === false) {
    card.style.display = "none";
  }
});

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  const isOpen = () => navMenu.classList.contains("is-open");
  const setOpen = (open) => {
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  };

  navToggle.addEventListener("click", () => setOpen(!isOpen()));

  // Close after a link is tapped (mobile)
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Close on Escape and return focus to the toggle
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      navToggle.focus();
    }
  });

  // Close on a tap/click outside the nav
  document.addEventListener("click", (event) => {
    if (isOpen() && !event.target.closest(".site-nav")) setOpen(false);
  });

  // Reset when the viewport grows to the desktop layout
  window
    .matchMedia("(min-width: 900px)")
    .addEventListener("change", (event) => {
      if (event.matches) setOpen(false);
    });
}

// Current-section highlight (index.html only): marks the nav link of the
// section in the middle of the screen with aria-current="location", which the
// CSS colors blue. Sub-pages have no "#..." links, so this does nothing there.
(function initSectionHighlight() {
  const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
  const pairs = links
    .map((link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    }))
    .filter((p) => p.section);
  if (!pairs.length || !("IntersectionObserver" in window)) return;

  const setCurrent = (id) => {
    pairs.forEach(({ link, section }) => {
      if (section.id === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  // A thin band across the middle of the screen: whichever section crosses it is "current".
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -54% 0px" },
  );
  pairs.forEach(({ section }) => observer.observe(section));

  // Above the first section (the hero), nothing is highlighted.
  const hero = document.getElementById("top");
  if (hero) {
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCurrent(null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    ).observe(hero);
  }
})();

// Skill bars: give screen readers the value the bar shows visually
document.querySelectorAll(".skill-bar").forEach((bar) => {
  const fill = bar.querySelector("span[style]");
  if (!fill || !fill.style.width) return;
  bar.setAttribute("role", "img");
  bar.setAttribute("aria-label", fill.style.width);
});

// Hero terminal: one orchestrated type-on moment.
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const terminalBody = document.getElementById("terminal-body");

if (terminalBody && !prefersReducedMotion) {
  const script = [
    { type: "prompt", text: "whoami" },
    { type: "output", text: "Yahir_Perez-Berrelleza, IT Portfolio" },
    { type: "prompt", text: "cat status.txt" },
    {
      type: "output",
      text: "Welcome to the portfolio of Yahir_Perez-Berrelleza\nA place to showcase my IT journey and skills",
    },
  ];

  const CHAR_DELAY = 22;
  const LINE_PAUSE = 380;

  terminalBody.innerHTML = "";
  terminalBody.setAttribute("aria-live", "off");

  let lineIndex = 0;

  function typeLine(entry, onDone) {
    const p = document.createElement("p");
    p.className = "line" + (entry.type === "output" ? " output" : "");

    let prefix = "";
    if (entry.type === "prompt") {
      const promptSpan = document.createElement("span");
      promptSpan.className = "prompt";
      promptSpan.textContent = "$";
      p.appendChild(promptSpan);
      p.appendChild(document.createTextNode(" "));
    }

    terminalBody.appendChild(p);

    const fullText = entry.text.replace(/&amp;/g, "&");
    let i = 0;

    const timer = setInterval(() => {
      i++;
      const shown = fullText.slice(0, i);
      p.innerHTML = "";
      if (entry.type === "prompt") {
        const promptSpan = document.createElement("span");
        promptSpan.className = "prompt";
        promptSpan.textContent = "$";
        p.appendChild(promptSpan);
        p.appendChild(document.createTextNode(" "));
      }
      p.appendChild(document.createTextNode(shown));

      if (i >= fullText.length) {
        clearInterval(timer);
        setTimeout(onDone, LINE_PAUSE);
      }
    }, CHAR_DELAY);
  }

  function typeNext() {
    if (lineIndex >= script.length) {
      // Final blinking prompt once the sequence finishes
      const finalLine = document.createElement("p");
      finalLine.className = "line";
      const promptSpan = document.createElement("span");
      promptSpan.className = "prompt";
      promptSpan.textContent = "$";
      const cursor = document.createElement("span");
      cursor.className = "type-cursor";
      cursor.textContent = "\u00A0";
      finalLine.appendChild(promptSpan);
      finalLine.appendChild(document.createTextNode(" "));
      finalLine.appendChild(cursor);
      terminalBody.appendChild(finalLine);
      return;
    }
    typeLine(script[lineIndex], () => {
      lineIndex++;
      typeNext();
    });
  }

  typeNext();
}

// Contact form: submit to Formspree via fetch so the page never
// reloads. Falls back to a normal form POST if fetch fails or if
// JS is disabled (the <form> already has the right action/method).
document.querySelectorAll("form.contact-form").forEach((contactForm) => {
  const formStatus = contactForm.querySelector(".form-status");
  if (!formStatus) return;

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = contactForm.querySelector(".form-submit");
    const formData = new FormData(contactForm);

    // Don't pretend to send if the Formspree ID hasn't been filled in yet
    if (contactForm.action.includes("YOUR_FORM_ID")) {
      formStatus.textContent =
        "The contact form isn't connected yet. Please reach out on LinkedIn or GitHub for now.";
      formStatus.className = "form-status is-error";
      return;
    }

    const submitLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        formStatus.textContent =
          "Thanks — your message is on its way. I'll get back to you soon.";
        formStatus.className = "form-status is-success";
        contactForm.reset();
      } else {
        formStatus.textContent =
          "Something went wrong sending that. Try again, or email me directly.";
        formStatus.className = "form-status is-error";
      }
    } catch (err) {
      formStatus.textContent =
        "Couldn't reach the server. Check your connection and try again.";
      formStatus.className = "form-status is-error";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    }
  });
});

// Mesh network background: a field of glowing nodes connected by
// thin lines when close together, drifting slowly — a nod to
// network topology diagrams. Runs full-page, behind all content.
//
// Colors are pulled from the site's own CSS variables (dark blue / cyan) to stay consistent with the rest
// of the design system.
//
// Respects prefers-reduced-motion: draws one static frame instead
// of animating.
(function initMeshBackground() {
  const canvas = document.getElementById("mesh-bg");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const rootStyles = getComputedStyle(document.documentElement);
  const accentColor =
    rootStyles.getPropertyValue("--accent").trim() || "#87CEEB";
  const lineColor =
    rootStyles.getPropertyValue("--accent-dim").trim() || "#ADD8E6";

  // Convert a hex color to "r, g, b" for use in rgba() strings
  function hexToRgb(hex) {
    const parsed = hex.replace("#", "");
    const bigint = parseInt(parsed, 16);
    return `${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}`;
  }
  const accentRgb = hexToRgb(accentColor);
  const lineRgb = hexToRgb(lineColor);

  let width, height, dpr;
  let nodes = [];

  const MAX_LINK_DIST = 150;
  const NODE_DENSITY = 16000; // px^2 per node — lower = more nodes
  const MIN_NODES = 35;
  const MAX_NODES = 110;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeNodes() {
    const count = Math.max(
      MIN_NODES,
      Math.min(MAX_NODES, Math.floor((width * height) / NODE_DENSITY)),
    );
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: 1.2 + Math.random() * 1.6,
    }));
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    // Links first (so nodes glow on top)
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_LINK_DIST) {
          const opacity = (1 - dist / MAX_LINK_DIST) * 0.35;
          ctx.strokeStyle = `rgba(${lineRgb}, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Nodes with a soft glow
    nodes.forEach((n) => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${accentRgb}, 0.85)`;
      ctx.shadowColor = `rgba(${accentRgb}, 0.9)`;
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  // Speeds are "pixels per 60Hz frame". Scaling by real elapsed time keeps the
  // drift the same on 60Hz, 120Hz and 144Hz screens.
  let lastTime = null;

  function step(now) {
    const dt = lastTime === null ? 16.67 : Math.min(now - lastTime, 50);
    lastTime = now;
    const k = dt / 16.67;

    nodes.forEach((n) => {
      n.x += n.vx * k;
      n.y += n.vy * k;
      // wrap around edges
      if (n.x < -10) n.x = width + 10;
      if (n.x > width + 10) n.x = -10;
      if (n.y < -10) n.y = height + 10;
      if (n.y > height + 10) n.y = -10;
    });
    drawFrame();
    animationId = requestAnimationFrame(step);
  }

  let animationId = null;

  function start() {
    resize();
    makeNodes();
    drawFrame();

    if (prefersReducedMotion) return; // static frame only

    if (animationId) cancelAnimationFrame(animationId);
    lastTime = null;
    animationId = requestAnimationFrame(step);
  }

  // Pause the loop when the tab isn't visible, resume when it is
  document.addEventListener("visibilitychange", () => {
    if (prefersReducedMotion) return;
    if (document.hidden) {
      if (animationId) cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!animationId) {
      lastTime = null;
      animationId = requestAnimationFrame(step);
    }
  });

  // Only re-seed the nodes when the WIDTH changes (rotating a phone, resizing
  // a desktop window). On phones the address bar hiding/showing while
  // scrolling changes only the height. Then we just resize the canvas and
  // keep the same nodes, so the network doesn't jump to a new layout mid-scroll.
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth !== width) {
        start();
      } else if (window.innerHeight !== height) {
        resize();
        drawFrame();
      }
    }, 200);
  });

  start();
})();

// Certificate popup: one shared <dialog>, filled from the clicked card.
// Native <dialog> handles focus trapping, Escape, and returning focus.
(function initCertificateDialog() {
  const dialog = document.getElementById("cert-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const title = dialog.querySelector(".cert-dialog__title");
  const course = dialog.querySelector(".cert-dialog__course");
  const eyebrow = dialog.querySelector(".cert-dialog__eyebrow");
  const frame = dialog.querySelector("iframe");
  const empty = dialog.querySelector(".cert-dialog__empty");
  const links = {
    pdf: dialog.querySelector('[data-link="pdf"]'),
    credly: dialog.querySelector('[data-link="credly"]'),
    linkedin: dialog.querySelector('[data-link="linkedin"]'),
  };
  let openToken = 0;

  function setLink(el, url) {
    if (url) {
      el.href = url;
      el.hidden = false;
    } else {
      el.removeAttribute("href");
      el.hidden = true;
    }
  }

  // Check the PDF exists so a missing file shows a clear message
  // instead of a broken frame. (Skipped when opened as a local file.)
  async function pdfExists(url) {
    if (!location.protocol.startsWith("http")) return true;
    try {
      const res = await fetch(url, { method: "HEAD" });
      return res.ok;
    } catch {
      return false;
    }
  }

  async function open(card) {
    const token = ++openToken;
    const pdf = card.dataset.certPdf || "";

    const isRow = card.classList.contains("cert-row");
    eyebrow.textContent = isRow ? "Certification" : "Certificate";
    if (isRow) {
      // Certification rows: "Name — Issuer"
      const nameEl = card.querySelector(".cert-name");
      const issuer = nameEl?.querySelector(".cert-issuer")?.textContent || "";
      const full = nameEl?.textContent || "";
      title.textContent = full.slice(0, full.length - issuer.length).trim();
      course.textContent = issuer
        .replace(/^\s*[—-]\s*/, "")
        .replace(/\s+/g, " ")
        .trim();
    } else {
      title.textContent =
        card.querySelector(".certificate-name")?.textContent.trim() || "";
      course.textContent =
        card.querySelector(".certificate-course")?.textContent.trim() || "";
    }
    setLink(links.credly, card.dataset.certCredly);
    setLink(links.linkedin, card.dataset.certLinkedin);
    setLink(links.pdf, "");
    frame.hidden = true;
    empty.hidden = true;

    dialog.showModal();

    const ok = pdf && (await pdfExists(pdf));
    if (token !== openToken || !dialog.open) return; // closed or reopened meanwhile

    if (ok) {
      frame.src = pdf + "#view=FitH";
      frame.hidden = false;
      setLink(links.pdf, pdf);
    } else {
      empty.hidden = false;
    }
  }

  document.querySelectorAll(".certificate-card, .cert-row").forEach((card) => {
    card.addEventListener("click", () => open(card));
  });

  // Close button, or a click on the backdrop (the dialog element itself)
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close]")) {
      dialog.close();
    }
  });

  // Unload the PDF after the exit animation finishes
  dialog.addEventListener("close", () => {
    openToken++;
    setTimeout(() => {
      if (!dialog.open) frame.removeAttribute("src");
    }, 200);
  });
})();
