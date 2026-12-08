(() => {
  const CONFIG = window.NAVIDAD_CONFIG;
  const TARJETAS = window.NAVIDAD_TARJETAS;
  const CANCIONES = window.NAVIDAD_CANCIONES;
  const ReproductorNavideno = window.ReproductorNavideno;

  const $ = (sel) => document.querySelector(sel);

  const codeView = $("#code-view");
  const codeCard = $(".code-card");
  const codeForm = $("#code-form");
  const codeInput = $("#code-input");
  const codeError = $("#code-error");

  const cardView = $("#card-view");
  const backBtn = $("#back-btn");
  const galleryView = $("#gallery-view");
  const galleryGrid = $("#gallery-grid");
  const exitAdminBtn = $("#exit-admin-btn");

  const envelopeStage = $("#envelope-stage");
  const envelopeBtn = $("#envelope-btn");
  const envelopeName = $("#envelope-name");
  const waxSealIcon = $("#wax-seal-icon");
  const openedCardLayout = $("#opened-card-layout");
  const letterCard = $("#letter-card");
  const cardEmblem = $("#card-emblem");
  const cardBadge = $("#card-badge");
  const cardGreeting = $("#card-greeting");
  const cardCintillo = $("#card-cintillo");
  const cardDividerIcon = $(".card-divider i");
  const cardMessage = $("#card-message");
  const cardPosdata = $("#card-posdata");
  const giftSection = $("#gift-section");
  const giftBtn = $("#gift-btn");
  const giftReveal = $("#gift-reveal");
  const giftTag = $("#gift-tag");
  const giftTitle = $("#gift-title");
  const giftText = $("#gift-text");
  const cardSender = $("#card-sender");
  const sparkleBtn = $("#sparkle-btn");
  const closeEnvelopeBtn = $("#close-envelope-btn");

  const audioToggle = $("#audio-toggle");
  const audioIcon = $("#audio-icon");
  const volumeSlider = $("#volume-slider");
  const volumeLabel = $("#volume-label");
  const songMenuBtn = $("#song-menu-btn");
  const songMenu = $("#song-menu");
  const songList = $("#song-list");
  const currentSongName = $("#current-song-name");
  const audioHint = $("#audio-hint");
  const toastEl = $("#toast");

  // Actualizar año y firma global
  document.querySelectorAll(".js-year").forEach((el) => {
    el.textContent = String(CONFIG.anio);
  });
  document.querySelectorAll(".js-sender").forEach((el) => {
    el.textContent = CONFIG.remitente;
  });

  // =========================================================
  // 1. MÚSICA NAVIDEÑA CON AUTOPLAY SUAVE Y VOLUMEN REGULADO
  // =========================================================
  const savedSong = localStorage.getItem("navidad_cancion") || CONFIG.cancionPredeterminada;
  const savedVolRaw = localStorage.getItem("navidad_volumen");
  const savedVol = savedVolRaw !== null ? Number(savedVolRaw) : NaN;
  const initialVol = Number.isFinite(savedVol) && savedVol >= 0 && savedVol <= 1
    ? savedVol
    : CONFIG.volumenPredeterminado;

  const player = new ReproductorNavideno({
    cancionId: savedSong,
    volumen: initialVol,
  });

  volumeSlider.value = String(Math.round(initialVol * 100));
  volumeLabel.textContent = `${Math.round(initialVol * 100)}%`;

  function actualizarUIAudio({ reproduciendo, cancion }) {
    audioIcon.textContent = reproduciendo ? "🔊" : "🔇";
    audioToggle.setAttribute("aria-pressed", String(reproduciendo));
    currentSongName.textContent = cancion.titulo;
    if (reproduciendo) {
      audioHint.hidden = true;
    }
    songList.querySelectorAll(".song-option").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.songId === cancion.id);
    });
  }

  player.onStateChange = actualizarUIAudio;

  CANCIONES.forEach((cancion) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "song-option";
    btn.dataset.songId = cancion.id;
    btn.setAttribute("role", "menuitem");
    btn.innerHTML = `
      <span class="song-option-title">${cancion.titulo}</span>
      <span class="song-option-desc">${cancion.descripcion}</span>
    `;
    btn.addEventListener("click", () => {
      localStorage.setItem("navidad_cancion", cancion.id);
      player.cambiarCancion(cancion.id, true);
      songMenu.hidden = true;
      songMenuBtn.setAttribute("aria-expanded", "false");
      mostrarToast(`🎵 Sonando: ${cancion.titulo}`);
    });
    li.appendChild(btn);
    songList.appendChild(li);
  });

  actualizarUIAudio({ reproduciendo: false, cancion: player.cancionActual });

  audioToggle.addEventListener("click", async () => {
    await player.alternar();
  });

  volumeSlider.addEventListener("input", () => {
    const pct = Number(volumeSlider.value);
    const v = pct / 100;
    volumeLabel.textContent = `${pct}%`;
    player.setVolumen(v);
    localStorage.setItem("navidad_volumen", String(v));
  });

  songMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const abrir = songMenu.hidden;
    songMenu.hidden = !abrir;
    songMenuBtn.setAttribute("aria-expanded", String(abrir));
  });

  document.addEventListener("click", (e) => {
    if (!songMenu.hidden && !songMenu.contains(e.target) && e.target !== songMenuBtn) {
      songMenu.hidden = true;
      songMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  async function intentarAutoplay() {
    const ok = await player.iniciar();
    if (!ok) {
      audioHint.hidden = false;
      const desbloquear = async () => {
        const iniciado = await player.iniciar();
        if (iniciado) {
          audioHint.hidden = true;
          window.removeEventListener("click", desbloquear);
          window.removeEventListener("touchend", desbloquear);
          window.removeEventListener("keydown", desbloquear);
        }
      };
      window.addEventListener("click", desbloquear);
      window.addEventListener("touchend", desbloquear, { passive: true });
      window.addEventListener("keydown", desbloquear);
    }
  }

  intentarAutoplay();

  // =========================================================
  // 2. SISTEMA DE UN SOLO ENLACE CON CÓDIGO SECRETO
  // =========================================================
  let origenAdmin = false;
  let abriendoSobre = false;
  let modoCorazones = false;

  function normalizarCodigo(texto) {
    return String(texto || "")
      .trim()
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "");
  }

  function mostrarVistaCodigo() {
    origenAdmin = false;
    modoCorazones = false;
    ambientHearts = [];
    codeView.hidden = false;
    cardView.hidden = true;
    galleryView.hidden = true;
    codeError.hidden = true;
    codeInput.value = "";
    document.title = "Tarjeta Navideña Personalizada ✨";
    setTimeout(() => codeInput.focus(), 60);
  }

  function mostrarVistaTarjeta(tarjeta, desdeAdmin = false) {
    origenAdmin = desdeAdmin;
    modoCorazones = Boolean(tarjeta.corazones);
    ambientHearts = modoCorazones ? crearCorazonesFlotantes() : [];
    codeView.hidden = true;
    galleryView.hidden = true;
    cardView.hidden = false;

    backBtn.textContent = desdeAdmin ? "← Volver a las 9 tarjetas" : "← Ingresar otro código";
    document.title = `Feliz Navidad, ${tarjeta.nombre} ✨`;

    // Reiniciar estado del sobre
    abriendoSobre = false;
    envelopeBtn.classList.remove("opening");
    envelopeStage.hidden = false;
    openedCardLayout.hidden = true;

    letterCard.classList.toggle("card-romance", modoCorazones);
    cardDividerIcon.textContent = modoCorazones ? "❤️" : "❄";
    sparkleBtn.textContent = modoCorazones ? "💖 Más corazones" : "✨ Más brillos";

    envelopeName.textContent = tarjeta.nombre;
    waxSealIcon.textContent = tarjeta.sello || "❄";
    cardEmblem.textContent = tarjeta.emblema || "✦ ★ ✦";
    cardBadge.textContent =
      tarjeta.badge ||
      (tarjeta.tipo === "pareja" ? "Para dos personas muy especiales" : "Para alguien muy especial");
    cardGreeting.textContent = tarjeta.saludo;
    if (tarjeta.cintillo) {
      cardCintillo.textContent = tarjeta.cintillo;
      cardCintillo.hidden = false;
    } else {
      cardCintillo.hidden = true;
    }
    cardMessage.textContent = tarjeta.mensaje;
    cardPosdata.textContent = tarjeta.posdata || "";
    cardSender.textContent = tarjeta.remitente || CONFIG.remitente;

    if (tarjeta.regalo) {
      giftSection.hidden = false;
      giftBtn.hidden = false;
      giftReveal.hidden = true;
      giftTag.textContent = tarjeta.regalo.etiqueta || "🎁 Sorpresa navideña";
      giftTitle.textContent = tarjeta.regalo.titulo || "";
      giftText.textContent = tarjeta.regalo.detalle || "";
    } else {
      giftSection.hidden = true;
    }
  }

  function mostrarVistaGaleria() {
    modoCorazones = false;
    ambientHearts = [];
    codeView.hidden = true;
    cardView.hidden = true;
    galleryView.hidden = false;
    document.title = "Panel de Camilo · 9 Tarjetas Navideñas ✨";
    galleryGrid.innerHTML = "";

    TARJETAS.forEach((tarjeta, idx) => {
      const card = document.createElement("article");
      card.className = `mini-card ${tarjeta.tipo === "pareja" ? "pareja" : ""}`;

      card.innerHTML = `
        <div>
          <div class="mini-card-top">
            <span class="mini-tag">${tarjeta.tipo === "pareja" ? "Para 2 personas" : "Individual"}</span>
            <span class="mini-num">#${idx + 1} de ${TARJETAS.length}</span>
          </div>
          <h2 class="mini-name">${tarjeta.nombre}</h2>
          <p class="mini-rel">${tarjeta.relacion || ""}</p>
          <p class="mini-preview">${tarjeta.mensaje}</p>
          <div class="mini-code-row">
            <span>Código:</span>
            <strong>${tarjeta.codigo}</strong>
          </div>
        </div>
        <div class="mini-actions">
          <button class="btn-primary js-open" type="button">Ver tarjeta</button>
          <button class="btn-secondary js-copy" type="button">Copiar código</button>
        </div>
      `;

      card.querySelector(".js-open").addEventListener("click", () => {
        player.iniciar();
        mostrarVistaTarjeta(tarjeta, true);
      });

      card.querySelector(".js-copy").addEventListener("click", async () => {
        const esWeb = window.location.protocol.startsWith("http");
        const urlPublica = `${window.location.origin}${window.location.pathname}`;
        const textoCopiar = esWeb
          ? `🎄 ¡Feliz Navidad, ${tarjeta.nombre}!\n✨ Abre tu tarjeta aquí: ${urlPublica}\n🔑 Tu código secreto: ${tarjeta.codigo}`
          : `🎄 ¡Feliz Navidad, ${tarjeta.nombre}! Tu código secreto para abrir tu tarjeta es: ${tarjeta.codigo}`;
        try {
          await navigator.clipboard.writeText(textoCopiar);
          mostrarToast(`Mensaje y código ${tarjeta.codigo} copiados ✨`);
        } catch {
          mostrarToast(`Código de ${tarjeta.nombre}: ${tarjeta.codigo}`);
        }
      });

      galleryGrid.appendChild(card);
    });
  }

  // Envío del formulario de código secreto
  codeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const ingresado = normalizarCodigo(codeInput.value);
    player.iniciar();

    if (ingresado === normalizarCodigo(CONFIG.codigoAdmin)) {
      codeError.hidden = true;
      mostrarVistaGaleria();
      return;
    }

    const encontrada = TARJETAS.find((t) => normalizarCodigo(t.codigo) === ingresado);
    if (encontrada) {
      codeError.hidden = true;
      mostrarVistaTarjeta(encontrada, false);
      lanzarDestellos(window.innerWidth / 2, window.innerHeight / 2, 36);
    } else {
      codeError.hidden = false;
      codeCard.classList.remove("shake");
      void codeCard.offsetWidth;
      codeCard.classList.add("shake");
      codeInput.select();
    }
  });

  backBtn.addEventListener("click", () => {
    if (origenAdmin) {
      mostrarVistaGaleria();
    } else {
      mostrarVistaCodigo();
    }
  });

  exitAdminBtn.addEventListener("click", () => {
    mostrarVistaCodigo();
  });

  envelopeBtn.addEventListener("click", () => {
    if (abriendoSobre) return;
    abriendoSobre = true;
    player.iniciar();
    envelopeBtn.classList.add("opening");
    lanzarDestellos(window.innerWidth / 2, window.innerHeight / 2, 48);

    setTimeout(() => {
      envelopeStage.hidden = true;
      openedCardLayout.hidden = false;
      abriendoSobre = false;
    }, 620);
  });

  closeEnvelopeBtn.addEventListener("click", () => {
    openedCardLayout.hidden = true;
    envelopeBtn.classList.remove("opening");
    envelopeStage.hidden = false;
    giftBtn.hidden = false;
    giftReveal.hidden = true;
  });

  giftBtn.addEventListener("click", () => {
    const rect = giftBtn.getBoundingClientRect();
    lanzarDestellos(rect.left + rect.width / 2, rect.top + rect.height / 2, 85, true);
    giftBtn.hidden = true;
    giftReveal.hidden = false;
  });

  sparkleBtn.addEventListener("click", () => {
    const rect = sparkleBtn.getBoundingClientRect();
    lanzarDestellos(rect.left + rect.width / 2, rect.top + rect.height / 2, 75, true);
  });

  document.querySelectorAll(".snowman-side").forEach((snowman) => {
    snowman.addEventListener("click", () => {
      const rect = snowman.getBoundingClientRect();
      lanzarDestellos(rect.left + rect.width / 2, rect.top + rect.height / 2, 48);
      snowman.classList.add("pop");
      setTimeout(() => snowman.classList.remove("pop"), 220);
    });
  });

  let toastTimer = null;
  function mostrarToast(texto) {
    toastEl.textContent = texto;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // =========================================================
  // 3. CIELO ESTRELLADO, NIEVE CAYENDO Y BRILLOS ANIMADOS
  // =========================================================
  const canvas = $("#sky-canvas");
  const ctx = canvas.getContext("2d");
  const fxCanvas = $("#fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");

  let width = 0;
  let height = 0;
  let stars = [];
  let flakes = [];
  let sparkles = [];
  let ambientHearts = [];

  function crearCorazonesFlotantes() {
    const cantidad = Math.min(22, Math.max(12, Math.floor(width / 55)));
    return Array.from({ length: cantidad }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 6 + 5,
      vy: -(Math.random() * 0.55 + 0.25),
      drift: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.36 + 0.18,
      rose: Math.random() < 0.75,
    }));
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fxCanvas.width = Math.floor(width * dpr);
    fxCanvas.height = Math.floor(height * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inicializarEscena();
  }

  function inicializarEscena() {
    const numStars = Math.min(130, Math.floor((width * height) / 9500));
    stars = Array.from({ length: numStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.85,
      r: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
      gold: Math.random() < 0.35,
    }));

    const numFlakes = Math.min(85, Math.floor(width / 14));
    flakes = Array.from({ length: numFlakes }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.6 + 0.9,
      vy: Math.random() * 0.75 + 0.35,
      vx: Math.random() * 0.5 - 0.25,
      drift: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.55 + 0.28,
    }));

    if (modoCorazones) {
      ambientHearts = crearCorazonesFlotantes();
    }
  }

  function lanzarDestellos(cx, cy, cantidad = 45, fuerte = false) {
    const minSpeed = fuerte ? 2.2 : 1.4;
    const maxSpeed = fuerte ? 7.5 : 4.5;
    for (let i = 0; i < cantidad; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * (maxSpeed - minSpeed) + minSpeed;
      const esCorazon = modoCorazones && Math.random() < 0.7;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (fuerte ? 2.6 : 1.2),
        size: esCorazon ? Math.random() * 6.5 + 5.5 : Math.random() * 4.2 + 2.2,
        life: 1,
        decay: Math.random() * 0.013 + 0.009,
        gold: Math.random() < 0.75,
        esCorazon,
      });
    }
  }

  function dibujarCorazon(targetCtx, x, y, size, alpha, rose = true) {
    targetCtx.save();
    targetCtx.translate(x, y);
    targetCtx.fillStyle = rose
      ? `rgba(255, 118, 158, ${alpha})`
      : `rgba(245, 208, 118, ${alpha})`;
    targetCtx.beginPath();
    const s = size * 0.65;
    targetCtx.moveTo(0, s * 0.35);
    targetCtx.bezierCurveTo(-s * 1.4, -s * 0.6, -s * 1.5, s * 0.9, 0, s * 1.65);
    targetCtx.bezierCurveTo(s * 1.5, s * 0.9, s * 1.4, -s * 0.6, 0, s * 0.35);
    targetCtx.fill();
    targetCtx.restore();
  }

  function dibujarEstrella4Puntas(targetCtx, x, y, size, alpha, gold) {
    targetCtx.save();
    targetCtx.translate(x, y);
    targetCtx.fillStyle = gold
      ? `rgba(248, 214, 126, ${alpha})`
      : `rgba(255, 250, 240, ${alpha})`;
    targetCtx.beginPath();
    for (let i = 0; i < 4; i++) {
      targetCtx.rotate(Math.PI / 2);
      targetCtx.moveTo(0, -size * 2.2);
      targetCtx.quadraticCurveTo(size * 0.3, -size * 0.3, size * 2.2, 0);
      targetCtx.quadraticCurveTo(size * 0.3, size * 0.3, 0, size * 2.2);
    }
    targetCtx.fill();
    targetCtx.restore();
  }

  function animar() {
    ctx.clearRect(0, 0, width, height);
    fxCtx.clearRect(0, 0, width, height);

    for (const s of stars) {
      s.phase += s.speed;
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold
        ? `rgba(245, 208, 118, ${alpha})`
        : `rgba(232, 240, 255, ${alpha})`;
      ctx.fill();
    }

    for (const f of flakes) {
      f.drift += 0.012;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.drift) * 0.35;
      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.fill();
    }

    for (const h of ambientHearts) {
      h.drift += 0.015;
      h.y += h.vy;
      h.x += Math.sin(h.drift) * 0.35;
      if (h.y < -18) {
        h.y = height + 18;
        h.x = Math.random() * width;
      }
      dibujarCorazon(ctx, h.x, h.y, h.size, h.opacity, h.rose);
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const p = sparkles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.esCorazon ? 0.04 : 0.07;
      p.life -= p.decay;
      if (p.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      if (p.esCorazon) {
        dibujarCorazon(fxCtx, p.x, p.y, p.size * (0.6 + p.life * 0.5), p.life, true);
      } else {
        dibujarEstrella4Puntas(fxCtx, p.x, p.y, p.size * p.life, p.life, p.gold);
      }
    }

    requestAnimationFrame(animar);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animar();

  // Mostrar pantalla de código al iniciar
  mostrarVistaCodigo();
})();
