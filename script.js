(()=> {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    const isMobile = () => window.matchMedia("(max-width: 900px)").matches;
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      document.documentElement.classList.toggle("menu-is-open", open && isMobile());
    };

    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", (event) => {
      if (toggle.getAttribute("aria-expanded") === "true" &&
          !nav.contains(event.target) && !toggle.contains(event.target)) {
        setMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (!isMobile()) setMenu(false);
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(
    ".hero-copy,.hero-visual,.intro-grid,.feature-card,.dark-grid,.detail-row,.community-content>div,.about-story>div,.contact-aside,.contact-form,.closing"
  );
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    targets.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    targets.forEach((element) => element.classList.add("visible"));
  }

  const type = document.querySelector("#request-type");
  const dynamic = document.querySelector("#dynamic-fields");
  if (type && dynamic) {
    const templates = {
      "Bewerbung": '<div class="dynamic-field"><label for="area">Dein Bereich</label><select id="area" name="Bereich"><option>Frontend / Webentwicklung</option><option>Design / UX</option><option>Backend / Technik</option><option>Projektmanagement</option><option>Anderer Bereich</option></select><label for="portfolio">Portfolio oder GitHub (optional)</label><input id="portfolio" name="Portfolio" placeholder="https://"></div>',
      "Projekt einreichen": '<div class="dynamic-field"><label for="project">Projektname</label><input id="project" name="Projektname" placeholder="Wie heißt dein Projekt?"><label for="project-url">Projektlink (optional)</label><input id="project-url" name="Projektlink" placeholder="https://"></div>',
      "Dienstleistung anfragen": '<div class="dynamic-field"><label for="service">Wobei brauchst du Unterstützung?</label><select id="service" name="Gewünschte Leistung"><option>Website / Webdesign</option><option>Frontend-Entwicklung</option><option>Überarbeitung einer Website</option><option>Individuelle digitale Lösung</option><option>Beratung / Konzept</option><option>Noch nicht sicher</option></select><label for="budget">Budgetrahmen (optional)</label><select id="budget" name="Budget"><option>Noch offen</option><option>Unter 500 €</option><option>500–1.500 €</option><option>1.500–5.000 €</option><option>Über 5.000 €</option></select></div>'
    };
    const requested = new URLSearchParams(window.location.search).get("typ");
    const labels = { apply:"Bewerbung", project:"Projekt einreichen", service:"Dienstleistung anfragen", question:"Allgemeine Frage" };
    if (labels[requested]) type.value = labels[requested];
    const renderFields = () => { dynamic.innerHTML = templates[type.value] || ""; };
    renderFields();
    type.addEventListener("change", renderFields);
  }

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = document.querySelector("#form-status");
      if (status) status.textContent = "Das Formular ist noch nicht mit einem Versanddienst verbunden. Bitte kontaktiere uns vorerst direkt per E-Mail.";
    });
  }

  // Living network watermark: lightweight, responsive canvas with gentle pointer response.
  const mesh = document.querySelector(".ambient-mesh");
  if (mesh && !reduceMotion) {
    const canvas = document.createElement("canvas");
    canvas.className = "network-canvas";
    canvas.setAttribute("aria-hidden", "true");
    mesh.prepend(canvas);
    const ctx = canvas.getContext("2d", { alpha: true });
    if (ctx) {
      let width = 0, height = 0, points = [], frame = 0;
      const pointer = { x: -1000, y: -1000 };
      const dpr = () => Math.min(window.devicePixelRatio || 1, 1.6);
      const resize = () => {
        width = window.innerWidth; height = window.innerHeight;
        canvas.width = Math.round(width * dpr());
        canvas.height = Math.round(height * dpr());
        canvas.style.width = width + "px"; canvas.style.height = height + "px";
        ctx.setTransform(dpr(), 0, 0, dpr(), 0, 0);
        const count = Math.max(26, Math.min(72, Math.round(width * height / 18500)));
        points = Array.from({ length: count }, (_, n) => ({
          x: Math.random() * width, y: Math.random() * height,
          vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
          phase: Math.random() * Math.PI * 2, size: 1.2 + Math.random() * 1.7
        }));
      };
      const draw = () => {
        frame++;
        ctx.clearRect(0, 0, width, height);
        const maxDist = width < 700 ? 112 : 158;
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          p.x += p.vx; p.y += p.vy; p.phase += .012;
          if (p.x < -15 || p.x > width + 15) p.vx *= -1;
          if (p.y < -15 || p.y > height + 15) p.vy *= -1;
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < 150 && d > 0) {
            p.x += dx / d * .12;
            p.y += dy / d * .12;
          }
          for (let j = i + 1; j < points.length; j++) {
            const q = points[j], dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * .24;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = "rgba(91,151,226," + alpha + ")";
              ctx.lineWidth = .7; ctx.stroke();
            }
          }
          const pulse = .65 + Math.sin(p.phase) * .28;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * pulse, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(82,145,226," + (.24 + pulse * .32) + ")";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(116,174,239,.035)"; ctx.fill();
        }
        if (frame % 2 === 0) requestAnimationFrame(draw);
        else requestAnimationFrame(draw);
      };
      resize();
      requestAnimationFrame(draw);
      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("pointermove", e => {
        pointer.x = e.clientX; pointer.y = e.clientY;
      }, { passive: true });
      window.addEventListener("pointerleave", () => {
        pointer.x = -1000; pointer.y = -1000;
      }, { passive: true });
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) requestAnimationFrame(draw);
      });
    }
  }

  // Subtle depth on visual cards; no forced movement on touch screens.
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".feature-card,.detail-visual,.community-visual,.visual-window").forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.setProperty("--pointer-x", (x * 9) + "px");
        card.style.setProperty("--pointer-y", (y * 7) + "px");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--pointer-x", "0px");
        card.style.setProperty("--pointer-y", "0px");
      });
    });
  }

  // Thin reading progress indicator, useful on longer subpages.
  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);
  let progressTick = false;
  window.addEventListener("scroll", () => {
    if (progressTick) return;
    progressTick = true;
    requestAnimationFrame(() => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (total > 0 ? window.scrollY / total : 0) + ")";
      progressTick = false;
    });
  }, { passive: true });
})();