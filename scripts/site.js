(() => {
  const menuButton = document.querySelector(".nav-toggle");
  const navigation = document.querySelector(".site-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.querySelector(".nav-toggle-label").textContent = "Abrir menu";
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(willOpen));
      menuButton.querySelector(".nav-toggle-label").textContent = willOpen
        ? "Fechar menu"
        : "Abrir menu";
      navigation.classList.toggle("is-open", willOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const intro = document.querySelector("#threshold");
  if (intro) {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let alreadyEntered = false;
    try {
      alreadyEntered = sessionStorage.getItem("aethrion-threshold") === "crossed";
    } catch {
      // The entrance remains available when browser storage is disabled.
    }

    const replayRequested = new URLSearchParams(window.location.search).has("entrada");
    if ((!alreadyEntered || replayRequested) && !reducedMotion) {
      const start = intro.querySelector("#threshold-enter");
      const skip = intro.querySelector("#threshold-skip");
      intro.hidden = false;
      intro.setAttribute("aria-hidden", "false");
      intro.setAttribute("role", "dialog");
      intro.setAttribute("aria-modal", "true");
      document.body.classList.add("has-intro");
      if (replayRequested) history.replaceState({}, "", "index.html");
      start.focus({ preventScroll: true });

      let transitionTimer;
      const finish = (animate = false) => {
        window.clearTimeout(transitionTimer);
        document.body.classList.remove("has-intro");
        intro.classList.toggle("is-leaving", animate);
        intro.setAttribute("aria-hidden", "true");
        try {
          sessionStorage.setItem("aethrion-threshold", "crossed");
        } catch {
          // Do not block entry when browser storage is disabled.
        }
        if (animate) {
          transitionTimer = window.setTimeout(() => {
            intro.hidden = true;
            document.querySelector("#hero-title")?.focus({ preventScroll: true });
          }, 720);
        } else {
          intro.hidden = true;
          document.querySelector("#hero-title")?.focus({ preventScroll: true });
        }
      };

      start.addEventListener(
        "click",
        () => {
          start.disabled = true;
          intro.classList.add("is-crossing");
          transitionTimer = window.setTimeout(() => finish(true), 2300);
        },
        { once: true },
      );
      skip.addEventListener("click", () => finish(false), { once: true });
      intro.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          finish(false);
          return;
        }
        if (event.key !== "Tab") return;
        const controls = [start, skip].filter((control) => !control.disabled);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });
    } else {
      intro.remove();
    }
  }

  const revealTargets = document.querySelectorAll(
    ".fall-copy, .fall-detail, .draemor-image, .draemor-copy, .door, .atlas-entry, .cast-card, .cast-lead, .song-score, .song-context, .author-copy",
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    revealTargets.forEach((element) => {
      element.setAttribute("data-reveal", "");
      observer.observe(element);
    });
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }

  const chapterSearch = document.querySelector("#chapter-search");
  const chapterList = document.querySelector("#chapter-list");
  const emptyState = document.querySelector("#filter-empty");
  if (chapterSearch && chapterList && emptyState) {
    const rows = [...chapterList.querySelectorAll(".chapter-row")];
    chapterSearch.addEventListener("input", () => {
      const query = chapterSearch.value.trim().toLocaleLowerCase("pt-BR");
      let visibleRows = 0;
      rows.forEach((row) => {
        const matches = row.textContent.toLocaleLowerCase("pt-BR").includes(query);
        row.hidden = !matches;
        if (matches) visibleRows += 1;
      });
      emptyState.hidden = visibleRows !== 0;
    });
  }
})();
