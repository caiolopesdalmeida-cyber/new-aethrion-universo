(() => {
  const data = window.AETHRION_DATA;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const reveal = (root = document) => {
    const nodes = root.querySelectorAll(".revelar");
    if (reduced || !("IntersectionObserver" in window)) {
      nodes.forEach(node => node.classList.add("visivel"));
      return;
    }
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visivel");
        io.unobserve(entry.target);
      }
    }), { threshold: 0.08 });
    nodes.forEach(node => io.observe(node));
  };

  const renderCards = (selector, items, type) => {
    const host = document.querySelector(selector);
    if (!host) return;
    host.innerHTML = items.map(item => {
      const body = item.text || item.quote || item.pending || "Registro canônico aguardando conferência no manuscrito.";
      const subtitle = item.epithet ? `<small>${item.epithet}</small>` : "";
      return `<article class="${type}__card revelar"><h3>${item.title || item.name}</h3>${subtitle}<p>${body}</p></article>`;
    }).join("");
    reveal(host);
  };

  renderCards("[data-lore]", data.lore, "lore");
  renderCards("[data-characters]", data.characters, "personagem");

  const songHost = document.querySelector("[data-songs]");
  if (songHost) {
    songHost.innerHTML = data.songs.map((song, index) => `
      <details class="canto revelar" ${index === 0 ? "open" : ""}>
        <summary>${song.title}</summary>
        <blockquote><p>${song.excerpt.replace(/\n/g, "<br>")}</p></blockquote>
        <cite>— ${song.source}</cite>
      </details>`).join("");
    reveal(songHost);
  }

  // Menu móvel acessível, sem dependências.
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".topo__nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("aberto", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("aberto");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const btnSom = document.getElementById("btnSom");
  if (btnSom && window.Coracao) {
    btnSom.addEventListener("click", async () => {
      const active = await Coracao.alternar();
      btnSom.classList.toggle("ativo", active);
      btnSom.setAttribute("aria-pressed", String(active));
      btnSom.setAttribute("aria-label", active ? "Desativar som ambiente" : "Ativar som ambiente");
    });
  }

  const form = document.getElementById("form-corvos");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("email-corvo").value.trim();
    const msg = document.getElementById("corvos-msg");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      msg.textContent = "Um despacho precisa de um endereço que os Corvos reconheçam.";
      msg.classList.remove("ok");
      return;
    }
    msg.textContent = "O endereço foi validado neste navegador, mas o endpoint dos Corvos ainda não está conectado. Nenhum despacho foi enviado.";
    msg.classList.remove("ok");
  });

  document.querySelectorAll("[data-ano]").forEach(node => node.textContent = new Date().getFullYear());
  const revisit = document.querySelector("[data-revisitar]");
  if (revisit) revisit.addEventListener("click", event => {
    event.preventDefault();
    sessionStorage.removeItem("aethrion-cruzou");
    location.href = "index.html?limiar=1";
  });

  reveal();
})();