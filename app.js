(() => {
  "use strict";

  const NOTES = {
    s19: `<p><strong>Referencias · APA 7.</strong> Fuentes del fundamento teórico, del software y de los datos del banco de pruebas. Los enlaces del proyecto apuntan a la versión utilizada. Las letras 2026a y 2026b siguen el orden alfabético de los títulos para el mismo autor y año.</p>`,
    s1: `<p><strong>Gael · 00:30.</strong> Abrir con calma: «Buenos días. Somos Gael, Israel, Josue y Danna. VibeTrack nace de una pregunta simple: ¿cómo elegir y ordenar canciones para sostener un estado de ánimo?»</p><p>No describir la app como un reproductor. Encuadrar el proyecto: un problema combinatorio, un algoritmo genético y una comparación honesta contra dos alternativas.</p><p><strong>Si preguntan:</strong> el objetivo de la charla es mostrar decisiones y evidencia, no vender una app terminada.</p>`,
    s2: `<p><strong>Gael · 00:30.</strong> Explicar el contrato de la charla: cinco bloques, veinte minutos, cuatro voces. Señalar que el setlist es navegable y que al final hay una ronda de preguntas.</p><p>No leer los cinco bloques completos: decir qué pregunta responde cada uno y avanzar. «Primero el problema; después el motor; al final, qué muestran los datos y qué no.»</p>`,
    s3: `<p><strong>Gael · 01:30.</strong> La idea central: el ánimo no es una etiqueta por canción, es una propiedad de la secuencia. Un filtro por género puede acertar en cada canción y fallar en la transición.</p><p>Entrada: ánimo, catálogo, canción inicial, señales del perfil. Salida: siete canciones ordenadas. Restricciones: descartes, historial, duplicados y cupos alcanzables.</p><p><strong>Transición:</strong> «Si el orden importa, el problema se vuelve combinatorio.»</p>`,
    s4: `<p><strong>Gael · 01:30.</strong> P(20,7) = 390 700 800. No es el número de combinaciones, es el de secuencias: importa el orden. Evaluar todas para cada solicitud no es práctico.</p><p>Desglosar las cuatro exigencias: afinidad, variedad, continuidad y descubrimiento. Ninguna se puede optimizar sola sin degradar otra.</p><p><strong>Frase de cierre:</strong> «No buscamos siete canciones; buscamos una secuencia que negocie esas cuatro cosas.»</p>`,
    s5: `<p><strong>Gael · 01:30.</strong> Un individuo es una tanda completa; el cromosoma es el orden de siete lugares. La población inicial tiene la original y hasta quince mutaciones.</p><p>Recorrer los operadores: torneo de tres, cruce de segmento con llenado circular, mutación 0,70 y reparación. La élite conserva el mejor. Parada: 128 evaluaciones, no generaciones.</p><p><strong>Marco:</strong> T-GEN usa búsqueda tabú; aquí el torneo y la élite cumplen un papel equivalente. No afirmar que es el mismo algoritmo.</p>`,
    s6: `<p><strong>Josue · 01:30.</strong> Separar dos conceptos: diversidad genética es variación entre secuencias de la población; variedad musical es artistas distintos dentro de una tanda. El fitness usa lo segundo.</p><p>El genético sube de 3,056 a 3,417 artistas por tanda. La afinidad baja de 0,94317 a 0,94105 (método original frente al genético). La variedad se pondera junto con el resto de la aptitud.</p><p><strong>Si preguntan:</strong> no se maximiza el número de artistas a cualquier costo; se pondera con el resto de la aptitud.</p>`,
    s7: `<p><strong>Israel · 01:30.</strong> Seguir la tubería: React envía ánimo y perfil; NestJS filtra cuentas, historial y candidatas; ListenBrainz, MusicBrainz, ReccoBeats y Deezer aportan metadatos y audio; el motor TypeScript optimiza en memoria.</p><p>MongoDB guarda cuenta e historial. El optimizador no llama a proveedores: recibe candidatas elegibles y trabaja con ellas.</p><p><strong>Matiz importante:</strong> la latencia del benchmark no incluye la espera de proveedores.</p>`,
    s8: `<p><strong>Israel · 01:30.</strong> La fórmula es una negociación: 0,30 afinidad, 0,18 gustos, 0,20 variedad, 0,16 continuidad, 0,12 cupos y 0,04 recomendador original. Los pesos son decisiones de diseño, no verdades naturales.</p><p>Continuidad: 1 − mín(1, d/s). s = 0,55 en energía y 75 BPM en tempo. Un salto de 15 BPM aporta 0,80; un dato ausente aporta 0,50.</p><p><strong>Si preguntan:</strong> la suma es 1,00 y el banco prueba esta combinación; no se afirma que sea la única.</p>`,
    s9: `<p><strong>Israel · 01:00.</strong> Parámetros: población ≤16, torneo 3, mutación 0,70, 128 evaluaciones, élite 1, k = mín(7,n). La semilla es el número de página y Mulberry32 fija torneo, cruce y mutación.</p><p>Con menos de siete grabaciones se usan las disponibles. Si una página posterior no se completa, se conserva la anterior.</p><p><strong>No confundir:</strong> 128 es el presupuesto de evaluaciones, no el número de generaciones.</p>`,
    s10: `<p><strong>Israel · 01:00.</strong> Recorrer el ciclo en cinco decisiones: inicializar, seleccionar, cruzar, mutar/reparar y conservar. La reparación recupera la sorpresa y los mínimos de la tanda original.</p><p>La élite explica por qué la aptitud no cae por debajo de la inicial. El proceso termina al consumir 128 evaluaciones.</p><p><strong>Transición:</strong> «Ya tenemos el motor. Ahora veamos cómo lo medimos.»</p>`,
    s11: `<p><strong>Josue · 01:00.</strong> El banco combina 6 ánimos, 6 escenarios y 5 semillas: 180 comparaciones pareadas. Los métodos reciben las mismas candidatas, en el mismo orden y sin azar en la puntuación inicial.</p><p>Escenarios: catálogos amplios, cortos, sin audio y selecciones editoriales. Semillas: 1, 7, 29, 101 y 271.</p><p><strong>Clave:</strong> las cinco semillas reutilizan catálogo y perfil; 180 comparaciones describen el motor, no 180 oyentes.</p>`,
    s12: `<p><strong>Josue · 01:15.</strong> Leer la tabla sin maquillar: el local logra la mayor aptitud media, 0,74991, con 56,39 evaluaciones; el genético queda en 0,74826 con 128. El genético iguala en artistas (3,417) y queda cerca en continuidad.</p><p>Frente al original, el genético mejora 2,7 % en aptitud, 10,9 % en continuidad y 11,8 % en artistas. La afinidad baja una décima.</p><p><strong>Transición:</strong> «La tabla no dice que el genético gane siempre; dice dónde gana y dónde no.»</p>`,
    s13: `<p><strong>Danna · 01:00.</strong> Contra el original: 140 victorias, 40 empates, 0 derrotas. La élite impide caer por debajo de la aptitud inicial.</p><p>Contra el local con 128 evaluaciones: 20/116/44. Al repetir el genético con el número exacto de evaluaciones del local: 16/103/61. El presupuesto cambia el balance.</p><p><strong>No ocultar:</strong> con el mismo presupuesto, el local gana más veces. La comparación justa se muestra en las dos direcciones.</p>`,
    s14: `<p><strong>Josue · 01:00.</strong> Latencias medianas: 0,55 ms original, 0,68 ms local, 1,42 ms genético. Miden preparación y selección en memoria; la espera de proveedores queda fuera.</p><p>Cobertura: 100 % de cupos alcanzables y 74,6 % de solicitados. En «feliz» con escasez, siete lugares con un solo artista y 4/7 cupos solicitados: reordenar no crea canciones.</p><p><strong>Si preguntan:</strong> 1,42 ms no es la latencia de producción; es el costo del optimizador aislado.</p>`,
    s15: `<p><strong>Danna · 00:45.</strong> Caso «triste», invitado, catálogo grande, semilla 1. La continuidad sube de 0,671 a 0,824 y baja la afinidad. El salto de energía baja de 0,169 a 0,120, pero el salto de tempo sube de 13,78 a 21,97 BPM.</p><p>La continuidad combina energía y tempo y asigna valor intermedio a datos ausentes. La mejora combinada no significa que cada rasgo mejore.</p><p><strong>Frase:</strong> «Mejora la continuidad combinada; el tempo observado muestra un costo.»</p>`,
    s16: `<p><strong>Danna · 01:45.</strong> Cuatro conclusiones: el orden importa; no hay ganador absoluto; el tempo merece lectura aparte; 180 comparaciones no son 180 oyentes.</p><p>El local logra mayor aptitud media con menos evaluaciones; el genético es una alternativa implementada y reproducible. La siguiente prueba es escucha a ciegas, con secuencias en orden aleatorio y preguntas separadas.</p><p><strong>Cierre:</strong> «El genético no reemplaza al local: lo contrasta.»</p>`,
    s17: `<p><strong>Danna · 00:45.</strong> Reproducir: npm ci y npm run benchmark:batch -w backend desde la raíz. La corrida publicada usó Node.js 24.16.0 en Windows x64.</p><p>Para repetir una tanda: mismo perfil, mismas canciones, mismo orden de entrada, misma variación de puntuación y misma semilla de página. El JSON de evidencia permite localizarla por ánimo, escenario y semilla.</p><p><strong>Si preguntan:</strong> el enlace del repositorio y el del JSON están en la diapositiva y en las referencias.</p>`,
    s18: `<p><strong>Danna · 00:15.</strong> Gracias. Dejar la diapositiva unos segundos y abrir la ronda: «¿Qué quieren preguntar?»</p><p>Si el público se queda callado, usar una pregunta sembrada: «¿Por qué el genético no ganó en aptitud media?» y responder con la diapositiva 12.</p><p><strong>Recordatorio:</strong> el panel de preguntas está en el botón Q&amp;A de la consola.</p>`,
  };
  const QA = [
    {
      q: "¿Por qué no probar todas las secuencias?",
      a: "Con 20 canciones y 7 lugares hay <b>390 700 800</b> secuencias posibles. Evaluarlas todas para cada solicitud sería un uso poco práctico del presupuesto. El genético explora una muestra dirigida y se detiene en <b>128 evaluaciones</b>.",
    },
    {
      q: "¿Por qué el genético no ganó en aptitud media?",
      a: "La búsqueda local alcanzó <b>0,74991</b> con 56,39 evaluaciones; el genético quedó en <b>0,74826</b> con 128. El local prueba la primera mejora y reinicia, lo que resulta muy eficiente en este banco. El genético es competitivo, pero no superior en todos los indicadores.",
    },
    {
      q: "¿La élite no elimina la exploración?",
      a: "No. La élite conserva al mejor individuo, pero el resto de la población se selecciona, cruza y muta. Eso evita que la aptitud caiga por debajo de la inicial, no que el algoritmo deje de explorar. De hecho, algunos componentes individuales sí pueden empeorar.",
    },
    {
      q: "¿Por qué 128 evaluaciones?",
      a: "Es un presupuesto común y acotado: ocho veces la población máxima de 16. Sirve para comparar todos los métodos bajo la misma vara. También repetimos el genético con el número exacto de evaluaciones del local para no esconder el efecto del presupuesto.",
    },
    {
      q: "¿Por qué 180 comparaciones?",
      a: "Son <b>6 ánimos × 6 escenarios × 5 semillas</b>. Cada comparación usa las mismas candidatas, en el mismo orden y sin variación aleatoria en la puntuación inicial. No son 180 oyentes: describen el comportamiento del motor.",
    },
    {
      q: "¿Qué pasa si hay menos de 7 canciones?",
      a: "El tamaño es <b>k = mín(7, n)</b>. Con menos de siete grabaciones, el motor trabaja con las disponibles. En el catálogo corto, los tres métodos cubrieron tres de los siete lugares: reordenar no crea canciones que no existen.",
    },
    {
      q: "¿Cómo evitan canciones duplicadas?",
      a: "El filtro descarta por nombre, identificador e ISRC. El cruce hereda un segmento y llena los huecos con el orden circular del segundo padre sin repetir pistas. La reparación también recupera mínimos y la canción sorpresa.",
    },
    {
      q: "¿Cómo se calcula la continuidad?",
      a: "Cada par consecutivo aporta <b>1 − mín(1, d/s)</b>, donde d es la diferencia absoluta y s vale 0,55 para energía o 75 BPM para tempo. Una diferencia de 15 BPM aporta 0,80; si falta el dato, aporta 0,50. Luego se combinan energía y tempo.",
    },
    {
      q: "¿Por qué baja la afinidad en el caso «triste»?",
      a: "Porque la aptitud es una negociación. La continuidad pesa 0,16 y puede mejorar a costa de la afinidad, que pesa 0,30. En ese caso la secuencia se vuelve más continua, pero se aleja un poco del ánimo solicitado. El algoritmo no hace magia.",
    },
    {
      q: "¿Por qué sube el salto de tempo si mejora la continuidad?",
      a: "La continuidad combina energía y tempo. El genético seleccionó más pares con tempo disponible y redujo el salto de energía, pero el salto de tempo observado subió. La mejora agregada no garantiza que todos los cambios de tempo sean más suaves; hay que leerlos por separado.",
    },
    {
      q: "¿Qué es la canción sorpresa?",
      a: "Es el cupo de descubrimiento: una canción que el usuario no elegiría solo. El fitness tiene un término Q para cupos cubiertos y el recomendador original aporta R. La reparación conserva los mínimos de favoritos, afines y descubrimientos de la tanda original.",
    },
    {
      q: "¿La latencia de 1,42 ms es real?",
      a: "Es la latencia mediana del optimizador en memoria: preparación y selección. No incluye la espera de ListenBrainz, MusicBrainz, ReccoBeats o Deezer. En producción, el tiempo percibido por el usuario es mayor.",
    },
    {
      q: "¿Cómo se reproduce una tanda?",
      a: "Se necesitan el mismo perfil, las mismas canciones, el mismo orden de entrada, la misma variación de puntuación de la sesión y la misma semilla de página. La semilla alimenta Mulberry32. El JSON de evidencia permite localizar cada tanda por ánimo, escenario y semilla.",
    },
    {
      q: "¿Qué relación tiene con T-GEN?",
      a: "T-GEN usa un algoritmo genético con búsqueda tabú para generar playlists automáticamente. VibeTrack comparte la idea de evolucionar secuencias, pero usa torneo de tres y élite en lugar de búsqueda tabú. No es el mismo algoritmo; es el marco de comparación.",
    },
    {
      q: "¿Qué sigue?",
      a: "Una prueba de escucha a ciegas con secuencias en orden aleatorio, para separar «conserva el ánimo» de «transiciones agradables». También probar otros pesos y catálogos, y medir la latencia de producción incluyendo proveedores.",
    },
  ];

  const deck = document.getElementById("deck");
  const slides = Array.from(deck.querySelectorAll(".slide"));
  const total = slides.length;
  // Stagger within each group; cap the delay to keep every entrance under two seconds.
  slides.forEach((slide) => {
    slide.querySelectorAll("li, .gene, .order-slot, .tanda-tile, .formula-term, .arch-step, .ga-op, .bench-factor, .case-metric, .coverage-stat, .comp-row, .lat-row, .side-row, tbody tr, .bench-matrix i").forEach((item) => {
      const position = Array.from(item.parentElement.children).indexOf(item);
      item.style.setProperty("--motion-delay", `${180 + Math.min(position, 7) * 85}ms`);
    });
  });
  const progress = document.getElementById("progress");
  const consoleNav = document.getElementById("console-nav");
  const consoleSpeaker = document.getElementById("console-speaker");
  const consoleTime = document.getElementById("console-time");
  const consoleCount = document.getElementById("console-count");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnOverview = document.getElementById("btn-overview");
  const btnNotes = document.getElementById("btn-notes");
  const btnQa = document.getElementById("btn-qa");
  const btnTimer = document.getElementById("btn-timer");
  const btnMore = document.getElementById("btn-more");
  const timerText = document.getElementById("timer-text");
  const timerIconUse = document.getElementById("timer-icon").querySelector("use");
  const more = document.getElementById("more");
  const overviewGrid = document.getElementById("overview-grid");
  const notesBody = document.getElementById("notes-body");
  const notesSlide = document.getElementById("notes-slide");
  const notesSpeaker = document.getElementById("notes-speaker");
  const notesTime = document.getElementById("notes-time");
  const notesPrev = document.getElementById("notes-prev");
  const notesNext = document.getElementById("notes-next");
  const qaList = document.getElementById("qa-list");
  const srStatus = document.getElementById("sr-status");
  const sheets = Array.from(document.querySelectorAll("dialog.sheet"));

  const pad = (n) => String(n).padStart(2, "0");
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;

  slides.forEach((slide, index) => {
    const segment = document.createElement("button");
    segment.type = "button";
    segment.title = `${pad(index + 1)} · ${slide.dataset.nav || ""}`;
    segment.setAttribute("aria-label", `Ir a la diapositiva ${index + 1}: ${slide.dataset.nav || ""}`);
    segment.addEventListener("click", () => goTo(index));
    progress.append(segment);
  });
  const segments = Array.from(progress.children);

  function announce(message) {
    srStatus.textContent = "";
    window.setTimeout(() => {
      srStatus.textContent = message;
    }, 40);
  }

  function setActive(index) {
    const direction = index >= current ? 1 : -1;
    current = index;
    const slide = slides[index];
    deck.style.setProperty("--dir", String(direction));
    deck.classList.remove("is-moving-forward", "is-moving-back");
    deck.classList.add(direction > 0 ? "is-moving-forward" : "is-moving-back");
    slides.forEach((item, i) => item.classList.toggle("is-active", i === index));
    segments.forEach((segment, i) => {
      segment.classList.toggle("is-done", i < index);
      segment.classList.toggle("is-current", i === index);
      if (i === index) segment.setAttribute("aria-current", "step");
      else segment.removeAttribute("aria-current");
    });
    consoleNav.textContent = slide.dataset.nav || "";
    consoleSpeaker.textContent = slide.dataset.speaker || "";
    consoleTime.textContent = slide.dataset.time || "";
    consoleCount.textContent = `${pad(index + 1)} / ${total}`;
    btnPrev.disabled = index === 0;
    btnNext.disabled = index === total - 1;
    if (window.location.hash !== `#${slide.id}`) {
      history.replaceState(null, "", `#${slide.id}`);
    }
    if (document.getElementById("notes").open) renderNotes(index);
  }

  function goTo(index, options = {}) {
    const next = Math.max(0, Math.min(total - 1, index));
    const slide = slides[next];
    const behavior = options.instant || reducedMotion() || Math.abs(next - current) > 2 ? "auto" : "smooth";
    deck.scrollTo({ left: slide.offsetLeft, behavior });
    setActive(next);
  }

  function openSheet(id) {
    const dialog = document.getElementById(id);
    if (!dialog) return;
    sheets.forEach((sheet) => {
      if (sheet !== dialog && sheet.open) sheet.close();
    });
    if (id === "overview") renderOverview();
    if (id === "notes") renderNotes(current);
    if (!dialog.open) dialog.showModal();
  }

  function renderOverview() {
    overviewGrid.innerHTML = "";
    slides.forEach((slide, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "overview-card" + (index === current ? " is-current" : "");
      const number = document.createElement("span");
      number.className = "mono";
      number.textContent = `${pad(index + 1)} / ${total}`;
      const title = document.createElement("strong");
      title.textContent = slide.dataset.nav || "";
      const meta = document.createElement("span");
      meta.textContent = `${slide.dataset.section || ""} · ${slide.dataset.speaker || ""}`;
      card.append(number, title, meta);
      card.addEventListener("click", () => {
        document.getElementById("overview").close();
        goTo(index);
      });
      overviewGrid.append(card);
    });
  }

  function renderNotes(index) {
    const slide = slides[index];
    const note = NOTES[slide.id] || "<p>Sin notas para esta diapositiva.</p>";
    notesSlide.textContent = `${pad(index + 1)} / ${total}`;
    notesSpeaker.textContent = slide.dataset.speaker || "";
    notesTime.textContent = slide.dataset.time || "";
    notesBody.innerHTML = note;
    notesBody.scrollTop = 0;
    notesPrev.disabled = index === 0;
    notesNext.disabled = index === total - 1;
  }

  function buildQa() {
    QA.forEach((item, index) => {
      const details = document.createElement("details");
      if (index === 0) details.open = true;
      const summary = document.createElement("summary");
      summary.textContent = item.q;
      const answer = document.createElement("p");
      answer.innerHTML = item.a;
      details.append(summary, answer);
      qaList.append(details);
    });
  }

  btnPrev.addEventListener("click", () => goTo(current - 1));
  btnNext.addEventListener("click", () => goTo(current + 1));
  btnOverview.addEventListener("click", () => openSheet("overview"));
  btnNotes.addEventListener("click", () => openSheet("notes"));
  btnQa.addEventListener("click", () => openSheet("qa"));
  notesPrev.addEventListener("click", () => {
    if (current > 0) goTo(current - 1);
  });
  notesNext.addEventListener("click", () => {
    if (current < total - 1) goTo(current + 1);
  });

  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.close);
      if (dialog && dialog.open) dialog.close();
    });
  });

  sheets.forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => openSheet(button.dataset.open));
  });

  const timer = {
    total: 20 * 60,
    remaining: 20 * 60,
    deadline: 0,
    interval: null,
  };

  function formatTime(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    return `${pad(Math.floor(safe / 60))}:${pad(safe % 60)}`;
  }

  function setTimerIcon(running) {
    timerIconUse.setAttribute("href", running ? "#i-pause" : "#i-play");
    btnTimer.setAttribute("aria-label", running ? "Pausar temporizador" : "Iniciar temporizador");
    btnTimer.classList.toggle("is-running", running);
  }

  function paintTimer(seconds) {
    timerText.textContent = formatTime(seconds);
  }

  function tickTimer() {
    const left = Math.max(0, Math.ceil((timer.deadline - Date.now()) / 1000));
    timer.remaining = left;
    paintTimer(left);
    if (left <= 0) {
      window.clearInterval(timer.interval);
      timer.interval = null;
      timer.remaining = 0;
      setTimerIcon(false);
      btnTimer.classList.add("is-done");
      btnTimer.setAttribute("aria-label", "Temporizador terminado");
    }
  }

  function startTimer() {
    if (timer.interval) return;
    if (timer.remaining <= 0) timer.remaining = timer.total;
    btnTimer.classList.remove("is-done");
    timer.deadline = Date.now() + timer.remaining * 1000;
    timer.interval = window.setInterval(tickTimer, 250);
    setTimerIcon(true);
    tickTimer();
  }

  function pauseTimer() {
    if (!timer.interval) return;
    timer.remaining = Math.max(0, Math.ceil((timer.deadline - Date.now()) / 1000));
    window.clearInterval(timer.interval);
    timer.interval = null;
    paintTimer(timer.remaining);
    setTimerIcon(false);
  }

  function toggleTimer() {
    if (timer.interval) pauseTimer();
    else startTimer();
  }

  function resetTimer() {
    if (timer.interval) window.clearInterval(timer.interval);
    timer.interval = null;
    timer.remaining = timer.total;
    paintTimer(timer.total);
    btnTimer.classList.remove("is-done");
    setTimerIcon(false);
  }

  btnTimer.addEventListener("click", toggleTimer);

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (error) {
      announce("Pantalla completa no disponible en este navegador.");
    }
  }

  function toggleMore(force) {
    const shouldOpen = typeof force === "boolean" ? force : more.hidden;
    more.hidden = !shouldOpen;
    btnMore.setAttribute("aria-expanded", String(shouldOpen));
  }

  btnMore.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMore();
  });

  document.addEventListener("click", (event) => {
    if (!more.hidden && !more.contains(event.target) && event.target !== btnMore) toggleMore(false);
  });

  more.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      toggleMore(false);
      const action = button.dataset.action;
      if (action === "overview" || action === "notes" || action === "qa" || action === "help") {
        openSheet(action);
      } else if (action === "print") {
        sheets.forEach((dialog) => {
          if (dialog.open) dialog.close();
        });
        window.setTimeout(() => window.print(), 80);
      } else if (action === "fullscreen") {
        toggleFullscreen();
      } else if (action === "reset-timer") {
        resetTimer();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (document.querySelector("dialog[open]")) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === " " && (tag === "BUTTON" || tag === "A")) return;

    if (key === "ArrowRight" || key === "PageDown" || key === " ") {
      event.preventDefault();
      goTo(current + 1);
    } else if (key === "ArrowLeft" || key === "PageUp") {
      event.preventDefault();
      goTo(current - 1);
    } else if (key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (key === "End") {
      event.preventDefault();
      goTo(total - 1);
    } else if (key === "o" || key === "O") {
      event.preventDefault();
      openSheet("overview");
    } else if (key === "n" || key === "N") {
      event.preventDefault();
      openSheet("notes");
    } else if (key === "q" || key === "Q") {
      event.preventDefault();
      openSheet("qa");
    } else if (key === "t" || key === "T") {
      event.preventDefault();
      toggleTimer();
    } else if (key === "f" || key === "F") {
      event.preventDefault();
      toggleFullscreen();
    } else if (key === "?") {
      event.preventDefault();
      openSheet("help");
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.55) return;
        const index = slides.indexOf(entry.target);
        if (index >= 0 && index !== current) setActive(index);
      });
    },
    { root: deck, threshold: [0.55, 0.7, 0.9] }
  );
  slides.forEach((slide) => observer.observe(slide));

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      deck.scrollTo({ left: slides[current].offsetLeft, behavior: "auto" });
    }, 120);
  });

  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1);
    const index = slides.findIndex((slide) => slide.id === id);
    if (index >= 0 && index !== current) goTo(index);
  });

  window.addEventListener("beforeprint", () => {
    sheets.forEach((dialog) => {
      if (dialog.open) dialog.close();
    });
    toggleMore(false);
  });

  buildQa();

  const initialId = window.location.hash.slice(1);
  const initialIndex = slides.findIndex((slide) => slide.id === initialId);
  const start = initialIndex >= 0 ? initialIndex : 0;
  requestAnimationFrame(() => {
    deck.scrollTo({ left: slides[start].offsetLeft, behavior: "auto" });
    setActive(start);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      deck.scrollTo({ left: slides[current].offsetLeft, behavior: "auto" });
    });
  }
})();
