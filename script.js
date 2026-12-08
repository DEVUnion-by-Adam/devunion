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
})();