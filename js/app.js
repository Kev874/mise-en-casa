/* =========================================================
   Mise en Casa — lógica de la aplicación
   ========================================================= */

(() => {
  "use strict";

  /* ---------- 1. Datos de los ingredientes ----------
     Para añadir uno nuevo, copia una línea y cambia nombre/emoji/fondo. */
  const CATEGORIAS = [
    {
      nombre: "Proteínas",
      emoji: "🍗",
      ingredientes: [
        { id: "pollo", nombre: "Pollo", emoji: "🍗", fondo: "#fff0e2" },
        { id: "huevo", nombre: "Huevo", emoji: "🥚", fondo: "#fff7da" },
        { id: "carne", nombre: "Carne", emoji: "🥩", fondo: "#ffe9e6" },
        { id: "pescado", nombre: "Pescado", emoji: "🐟", fondo: "#e6f2fb" },
        { id: "atun", nombre: "Atún", emoji: "🐠", fondo: "#e4f4f6" },
      ],
    },
    {
      nombre: "Verduras",
      emoji: "🥬",
      ingredientes: [
        { id: "tomate", nombre: "Tomate", emoji: "🍅", fondo: "#ffe9e6" },
        { id: "cebolla", nombre: "Cebolla", emoji: "🧅", fondo: "#f4ecf7" },
        { id: "ajo", nombre: "Ajo", emoji: "🧄", fondo: "#f7f1e6" },
        { id: "zanahoria", nombre: "Zanahoria", emoji: "🥕", fondo: "#fff0e2" },
        { id: "patata", nombre: "Patata", emoji: "🥔", fondo: "#f7f0e2" },
        { id: "brocoli", nombre: "Brócoli", emoji: "🥦", fondo: "#e7f5e9" },
        { id: "pimiento", nombre: "Pimiento", emoji: "🫑", fondo: "#eaf6e2" },
        { id: "lechuga", nombre: "Lechuga", emoji: "🥬", fondo: "#eaf5e5" },
      ],
    },
    {
      nombre: "Despensa",
      emoji: "🥫",
      ingredientes: [
        { id: "queso", nombre: "Queso", emoji: "🧀", fondo: "#fff6d9" },
        { id: "arroz", nombre: "Arroz", emoji: "🍚", fondo: "#f6f2ea" },
        { id: "pasta", nombre: "Pasta", emoji: "🍝", fondo: "#fff2df" },
        { id: "frijoles", nombre: "Frijoles", emoji: "🫘", fondo: "#f7ece4" },
        { id: "pan", nombre: "Pan", emoji: "🍞", fondo: "#f9efdf" },
        { id: "leche", nombre: "Leche", emoji: "🥛", fondo: "#eef4fa" },
      ],
    },
  ];

  /* Índices rápidos para trabajar con id o con nombre legible */
  const CATALOGO = new Map(
    CATEGORIAS.flatMap((categoria) => categoria.ingredientes).map((ing) => [
      ing.nombre,
      ing,
    ])
  );
  const CATALOGO_POR_ID = new Map(
    CATEGORIAS.flatMap((categoria) => categoria.ingredientes).map((ing) => [
      ing.id,
      ing,
    ])
  );

  /* Resuelve el nombre legible de un ingrediente a partir de su id. */
  function nombreIngrediente(id) {
    const ingrediente = CATALOGO_POR_ID.get(id);
    return ingrediente ? ingrediente.nombre : String(id || "");
  }

  /* Resuelve el id de un ingrediente a partir de su nombre. */
  function idIngrediente(nombre) {
    const ingrediente = CATALOGO.get(nombre);
    return ingrediente ? ingrediente.id : normalizarTexto(nombre).replace(/\s+/g, "-");
  }

  /* Datos cargados desde los módulos de js/ */
  const RECETARIO_CRUDO =
    typeof RECETAS_BASE !== "undefined" ? RECETAS_BASE : [];
  const VIDEOS = typeof VIDEO_IDS !== "undefined" ? VIDEO_IDS : {};
  const EJEMPLOS_DINAMICOS = typeof EJEMPLOS !== "undefined" ? EJEMPLOS : [];
  const CONSEJOS = typeof CONSEJOS_RECETAS !== "undefined" ? CONSEJOS_RECETAS : {};
  const ASISTENTE = typeof CONSEJERO !== "undefined" ? CONSEJERO : null;

  /* ---------- 1b. Catálogo público de recetas ----------
     Cada receta expone el contrato de la Parte 2:
     id, titulo, tiempoMin, dificultad, porciones,
     ingredientes (ids) y pasos (textos). */
  const RECETAS = RECETARIO_CRUDO.map((receta) => {
    const requeridos = receta.ingredientes.filter(
      (ingrediente) => ingrediente.tipo !== "basico"
    );

    return {
      id: receta.id,
      titulo: receta.titulo,
      tiempoMin: receta.tiempo,
      dificultad: receta.dificultad,
      porciones: receta.porciones,
      ingredientes: [...new Set(requeridos.map((ing) => idIngrediente(ing.nombre)))],
      pasos: receta.pasos.map((paso) => paso.texto),
      // Datos adicionales que usa la vista enriquecida.
      descripcion: receta.descripcion,
      imagen: receta.imagen,
      recetaCompleta: receta,
    };
  });

  const RECETARIO = RECETARIO_CRUDO;

  /* ---------- 2. Referencias al DOM ---------- */
  const $lista = document.getElementById("lista-ingredientes");
  const $contador = document.getElementById("contador");
  const $texto = document.getElementById("texto-seleccion");
  const $barra = document.getElementById("barra-flotante");
  const $botonRecetas = document.getElementById("boton-recetas");
  const $botonLimpiar = document.getElementById("boton-limpiar");
  const $tituloIngredientes = document.getElementById("titulo-ingredientes");
  const $aviso = document.getElementById("aviso");

  const $buscador = document.getElementById("buscador-ingredientes");
  const $buscadorLimpiar = document.getElementById("buscador-limpiar");
  const $buscadorEstado = document.getElementById("buscador-estado");
  const $buscadorVacio = document.getElementById("buscador-vacio");
  const $buscadorVacioLimpiar = document.getElementById(
    "buscador-vacio-limpiar"
  );
  const $listaEjemplos = document.getElementById("lista-ejemplos");

  const $vistaIngredientes = document.getElementById("vista-ingredientes");
  const $vistaRecetas = document.getElementById("vista-recetas");
  const $botonVolver = document.getElementById("btn-volver-ingredientes");
  const $marca = document.querySelector(".marca");
  const $tituloRecetas = document.getElementById("titulo-recetas");
  const $resumenRecetas = document.getElementById("resumen-recetas");
  const $chipsSeleccion = document.getElementById("chips-seleccion");
  const $listaRecetas = document.getElementById("lista-recetas");

  const $vistaCocina = document.getElementById("vista-cocina");
  const $botonVolverRecetas = document.getElementById("boton-volver-recetas");

  /* ---------- 2b. Favoritos, filtros y detalle ---------- */
  const $filtrosRecetas = document.getElementById("filtros-recetas");
  const $cuentaFavoritas = document.getElementById("cuenta-favoritas");

  const $vistaDetalle = document.getElementById("vista-detalle-receta");
  const $botonVolverDetalle = document.getElementById(
    "btn-volver-recetas-detalle"
  );
  const $botonDetalleIngredientes = document.getElementById(
    "btn-detalle-ingredientes"
  );
  const $detallePortada = document.getElementById("detalle-portada");
  const $detalleImagen = document.getElementById("detalle-imagen");
  const $detalleTitulo = document.getElementById("detalle-titulo");
  const $detalleDescripcion = document.getElementById("detalle-descripcion");
  const $detalleTiempo = document.getElementById("detalle-tiempo");
  const $detalleDificultad = document.getElementById("detalle-dificultad");
  const $detallePorciones = document.getElementById("detalle-porciones");
  const $detalleBadge = document.getElementById("detalle-badge");
  const $detalleEstado = document.getElementById("detalle-estado");
  const $detalleProgreso = document.getElementById("detalle-progreso");
  const $detalleProgresoRelleno = document.getElementById(
    "detalle-progreso-relleno"
  );
  const $detalleFavorito = document.getElementById("btn-detalle-favorito");
  const $detalleTengo = document.getElementById("detalle-tengo");
  const $detalleFaltan = document.getElementById("detalle-faltan");
  const $detalleCuentaTengo = document.getElementById("detalle-cuenta-tengo");
  const $detalleCuentaFaltan = document.getElementById("detalle-cuenta-faltan");
  const $detalleBasicos = document.getElementById("detalle-basicos");
  const $botonDetalleCocinar = document.getElementById("btn-detalle-cocinar");

  const $pasoContador = document.getElementById("paso-contador");
  const $pasosIndice = document.getElementById("pasos-indice");
  const $botonPasoAnterior = document.getElementById("btn-paso-anterior");
  const $botonPasoSiguiente = document.getElementById("btn-paso-siguiente");
  const $cocinaPortada = document.getElementById("cocina-portada");
  const $cocinaImagen = document.getElementById("cocina-imagen");
  const $cocinaTiempo = document.getElementById("cocina-tiempo");
  const $cocinaTitulo = document.getElementById("cocina-titulo");
  const $cocinaDescripcion = document.getElementById("cocina-descripcion");
  const $cocinaDificultad = document.getElementById("cocina-dificultad");
  const $cocinaPorciones = document.getElementById("cocina-porciones");
  const $progresoTexto = document.getElementById("progreso-texto");
  const $progresoPorcentaje = document.getElementById("progreso-porcentaje");
  const $progresoBarra = document.getElementById("progreso-barra");
  const $progresoRelleno = document.getElementById("progreso-relleno");
  const $listaPasos = document.getElementById("lista-pasos");
  const $botonConsejos = document.getElementById("boton-consejos");
  const $consejosReceta = document.getElementById("consejos-receta");
  const $listaConsejosReceta = document.getElementById("lista-consejos-receta");
  const $iaModal = document.getElementById("ia-modal");
  const $iaCerrar = document.getElementById("ia-cerrar");
  const $iaContexto = document.getElementById("ia-contexto");
  const $iaSugerencias = document.getElementById("ia-sugerencias");
  const $iaForm = document.getElementById("ia-form");
  const $iaPregunta = document.getElementById("ia-pregunta");
  const $iaEnviar = document.getElementById("ia-enviar");
  const $iaRespuesta = document.getElementById("ia-respuesta");
  let focoAntesConsejos = null;
  let preguntaEnCurso = false;

  const $festejo = document.getElementById("festejo");
  const $festejoReceta = document.getElementById("festejo-receta");
  const $botonCerrarFestejo = document.getElementById("boton-cerrar-festejo");
  const $botonInicio = document.getElementById("boton-inicio");

  const $videoModal = document.getElementById("video-modal");
  const $videoTitulo = document.getElementById("video-modal-titulo");
  const $videoMarco = document.getElementById("video-modal-marco");
  const $videoPie = document.getElementById("video-modal-pie");
  const $videoCerrar = document.getElementById("video-modal-cerrar");
  let focoAntesDelVideo = null;

  /* ---------- 3. Estado ---------- */
  const CLAVE_SELECCION = "mise-en-casa:seleccion";
  const CLAVE_FAVORITOS = "mise-en-casa:favoritos";

  const seleccionados = new Set();
  const favoritos = new Set();
  const temporizadores = new Map();
  let recetaActiva = null;
  let recetaDetalle = null;
  let filtroRecetas = "todas";
  let pasoActualIndice = 0;
  let temporizadorAviso;

  /* ---------- 4. Utilidades ---------- */
  // "Tomate" → "tomate" y "Brócoli" → "brocoli" para buscar sin acentos
  function normalizarTexto(texto) {
    return String(texto)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  // "a", "a y b", "a, b y c"
  function enumerar(items) {
    if (items.length === 0) return "";
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} y ${items[1]}`;
    return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
  }

  // "Aceite de oliva" → "aceite de oliva" al ir dentro de una frase
  function enMinuscula(texto) {
    return texto.charAt(0).toLowerCase() + texto.slice(1);
  }

  function evaluarReceta(receta) {
    const faltanEsenciales = [];
    const faltanMenores = [];

    receta.ingredientes.forEach((ingrediente) => {
      if (seleccionados.has(ingrediente.nombre)) return;

      if (ingrediente.tipo === "esencial") {
        faltanEsenciales.push(ingrediente.nombre);
      } else if (ingrediente.tipo === "menor") {
        faltanMenores.push(ingrediente.nombre);
      }
    });

    return { faltanEsenciales, faltanMenores };
  }

  /* ---------- 4c. Favoritos persistentes ---------- */
  const IDS_RECETAS = new Set(RECETAS.map((receta) => receta.id));

  function cargarFavoritos() {
    let guardados = [];

    try {
      const crudo = localStorage.getItem(CLAVE_FAVORITOS);
      if (!crudo) return favoritos.size;
      guardados = JSON.parse(crudo);
    } catch (error) {
      return favoritos.size;
    }

    if (!Array.isArray(guardados)) return favoritos.size;

    guardados.forEach((id) => {
      if (typeof id === "string" && IDS_RECETAS.has(id)) favoritos.add(id);
    });

    return favoritos.size;
  }

  function guardarFavoritos() {
    try {
      localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify([...favoritos]));
    } catch (error) {
      // Sin almacenamiento disponible, los favoritos viven solo en la sesión.
    }
  }

  function esFavorita(id) {
    return favoritos.has(id);
  }

  function actualizarBotonFavorito(boton, id) {
    if (!boton) return;

    const activa = esFavorita(id);
    const receta = RECETAS.find((item) => item.id === id);
    const titulo = receta ? receta.titulo : "esta receta";

    boton.setAttribute("aria-pressed", activa ? "true" : "false");
    boton.classList.toggle("boton-favorito--activa", activa);
    boton.setAttribute(
      "aria-label",
      `${activa ? "Quitar de favoritos" : "Guardar en favoritos"}: ${titulo}`
    );

    const icono = boton.querySelector(".boton-favorito__icono");
    if (icono) icono.textContent = activa ? "♥" : "♡";

    const texto = boton.querySelector(".boton-favorito__texto");
    if (texto) texto.textContent = activa ? "Guardada" : "Guardar";
  }

  function actualizarBotonesFavorito() {
    document.querySelectorAll("#lista-recetas [data-favorito]").forEach((boton) => {
      actualizarBotonFavorito(boton, boton.dataset.favorito);
    });

    if (recetaDetalle) actualizarBotonFavorito($detalleFavorito, recetaDetalle.id);
    if ($cuentaFavoritas) $cuentaFavoritas.textContent = String(favoritos.size);
  }

  function alternarFavorito(id) {
    if (!IDS_RECETAS.has(id)) return;

    if (favoritos.has(id)) {
      favoritos.delete(id);
      mostrarAviso("Receta quitada de favoritos.");
    } else {
      favoritos.add(id);
      mostrarAviso("Receta guardada en favoritos.");
    }

    guardarFavoritos();
    actualizarBotonesFavorito();

    // En el filtro de favoritas la lista cambia al instante.
    if (filtroRecetas === "favoritas" && !$vistaRecetas.hidden) {
      const focoAnterior = document.activeElement;
      renderizarResultados();

      // Si el botón enfocado desapareció con la tarjeta, devolvemos el foco
      // al filtro para no dejarlo perdido en el body.
      if (focoAnterior && !document.contains(focoAnterior)) {
        const filtroFavoritas = $filtrosRecetas?.querySelector(
          '[data-filtro="favoritas"]'
        );
        if (filtroFavoritas) filtroFavoritas.focus({ preventScroll: true });
      }
    }
  }

  function aplicarFiltro(filtro) {
    if (!["todas", "listas", "favoritas"].includes(filtro)) return;

    filtroRecetas = filtro;

    if ($filtrosRecetas) {
      $filtrosRecetas.querySelectorAll("[data-filtro]").forEach((boton) => {
        boton.setAttribute(
          "aria-pressed",
          boton.dataset.filtro === filtro ? "true" : "false"
        );
      });
    }

    renderizarResultados();
  }

  /* ---------- 4b. Motor de coincidencia de la Parte 2 ----------
     Trabaja con ids de ingrediente y devuelve todos los datos que
     necesita la tarjeta: cubiertos, total, porcentaje y faltantes. */
  function idsSeleccionados() {
    return new Set(
      [...seleccionados]
        .map((nombre) => idIngrediente(nombre))
        .filter((id) => CATALOGO_POR_ID.has(id))
    );
  }

  function evaluarRecetaCatalogo(receta, ids) {
    const cubiertos = receta.ingredientes.filter((id) => ids.has(id));
    const faltantes = receta.ingredientes.filter((id) => !ids.has(id));
    const total = receta.ingredientes.length;

    return {
      receta,
      cubiertos: cubiertos.length,
      total,
      porcentaje: total === 0 ? 0 : Math.round((cubiertos.length / total) * 100),
      faltantes,
      completa: faltantes.length === 0,
    };
  }

  function guardarSeleccion() {
    try {
      localStorage.setItem(CLAVE_SELECCION, JSON.stringify([...seleccionados]));
    } catch (error) {
      // El navegador puede bloquear localStorage (modo privado).
    }
  }

  function restaurarSeleccion() {
    let guardados = [];

    try {
      const crudo = localStorage.getItem(CLAVE_SELECCION);
      if (!crudo) return 0;
      guardados = JSON.parse(crudo);
    } catch (error) {
      return 0;
    }

    if (!Array.isArray(guardados)) return 0;

    guardados.forEach((nombre) => {
      if (typeof nombre === "string" && CATALOGO.has(nombre)) {
        seleccionados.add(nombre);
      }
    });

    document.querySelectorAll(".ingrediente").forEach((boton) => {
      const elegido = seleccionados.has(boton.dataset.ingrediente);
      boton.setAttribute("aria-pressed", elegido ? "true" : "false");
    });

    return seleccionados.size;
  }

  /* ---------- 5. Pantalla de ingredientes ---------- */
  function crearBoton(ingrediente) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "ingrediente";
    boton.dataset.ingrediente = ingrediente.nombre;
    boton.setAttribute("aria-pressed", "false");
    boton.innerHTML = `
      <span class="ingrediente__icono" style="--icono-fondo:${ingrediente.fondo}"
            aria-hidden="true">${ingrediente.emoji}</span>
      <span class="ingrediente__nombre">${ingrediente.nombre}</span>
      <span class="ingrediente__marca" aria-hidden="true">
        <svg viewBox="0 0 12 12" width="11" height="11" fill="none"
             stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
             stroke-linejoin="round">
          <path d="M2.4 6.4 4.8 8.8 9.6 3.4" />
        </svg>
      </span>
    `;
    return boton;
  }

  function renderizar() {
    CATEGORIAS.forEach((categoria) => {
      const seccion = document.createElement("section");
      seccion.className = "categoria";
      seccion.dataset.categoria = categoria.nombre;

      const cabecera = document.createElement("div");
      cabecera.className = "categoria__cabecera";
      cabecera.innerHTML = `
        <span class="categoria__emoji" aria-hidden="true">${categoria.emoji}</span>
        <h3 class="categoria__nombre">${categoria.nombre}</h3>
        <span class="categoria__cuenta">
          0 de ${categoria.ingredientes.length}
        </span>
      `;

      const grid = document.createElement("div");
      grid.className = "categoria__grid";
      categoria.ingredientes.forEach((ingrediente) => {
        grid.appendChild(crearBoton(ingrediente));
      });

      seccion.append(cabecera, grid);
      $lista.appendChild(seccion);
    });
  }

  function renderizarEjemplos() {
    if (!$listaEjemplos || EJEMPLOS_DINAMICOS.length === 0) return;

    $listaEjemplos.innerHTML = EJEMPLOS_DINAMICOS.map(
      (ejemplo) => `
        <button
          class="ejemplo"
          type="button"
          data-ejemplo="${escaparHtml(ejemplo.id)}"
        >
          <span class="ejemplo__icono" aria-hidden="true">${ejemplo.emoji}</span>
          <span class="ejemplo__texto">
            <span class="ejemplo__nombre">${escaparHtml(ejemplo.nombre)}</span>
            <span class="ejemplo__descripcion">${escaparHtml(
              ejemplo.descripcion
            )}</span>
            <span class="ejemplo__meta">
              ${ejemplo.ingredientes.length} ingredientes
              <span aria-hidden="true">·</span> Probar
              <span aria-hidden="true">→</span>
            </span>
          </span>
        </button>
      `
    ).join("");
  }

  function aplicarEjemplo(id) {
    const ejemplo = EJEMPLOS_DINAMICOS.find((item) => item.id === id);
    if (!ejemplo) return;

    seleccionados.clear();
    ejemplo.ingredientes.forEach((nombre) => {
      if (CATALOGO.has(nombre)) seleccionados.add(nombre);
    });

    document.querySelectorAll(".ingrediente").forEach((boton) => {
      boton.setAttribute(
        "aria-pressed",
        seleccionados.has(boton.dataset.ingrediente) ? "true" : "false"
      );
    });

    limpiarBuscador();
    guardarSeleccion();
    actualizarResumen();
    mostrarAviso(`Ejemplo cargado: ${ejemplo.nombre}.`);
    mostrarRecetas();
  }

  function alternarIngrediente(boton) {
    const nombre = boton.dataset.ingrediente;

    if (seleccionados.has(nombre)) {
      seleccionados.delete(nombre);
      boton.setAttribute("aria-pressed", "false");
    } else {
      seleccionados.add(nombre);
      boton.setAttribute("aria-pressed", "true");
    }

    guardarSeleccion();
    actualizarResumen();
  }

  function actualizarResumen() {
    const total = seleccionados.size;

    // Contador con pequeña animación
    $contador.textContent = total;
    $contador.classList.remove("rebote");
    // Fuerza el reinicio de la animación
    void $contador.offsetWidth;
    $contador.classList.add("rebote");

    // Texto del resumen
    if (total === 0) {
      $texto.textContent = "Elige tus ingredientes";
    } else if (total === 1) {
      $texto.textContent = "1 ingrediente seleccionado";
    } else {
      $texto.textContent = `${total} ingredientes seleccionados`;
    }

    // Estados de la barra y botones
    $barra.classList.toggle("barra-flotante--activa", total > 0);
    // El botón sigue activo sin selección para poder explorar el catálogo.
    $botonRecetas.disabled = false;
    $botonLimpiar.hidden = total === 0;

    // Contador por categoría ("2 de 8"), contando solo lo visible si hay búsqueda
    actualizarCuentasCategorias();
  }

  function actualizarCuentasCategorias() {
    document.querySelectorAll(".categoria").forEach((seccion) => {
      const botones = [...seccion.querySelectorAll(".ingrediente")].filter(
        (boton) => !boton.hidden
      );
      const elegidos = botones.filter(
        (boton) => boton.getAttribute("aria-pressed") === "true"
      ).length;
      const cuenta = seccion.querySelector(".categoria__cuenta");
      if (cuenta) cuenta.textContent = `${elegidos} de ${botones.length}`;
    });
  }

  function filtrarIngredientes() {
    const consulta = normalizarTexto($buscador.value);
    const hayFiltro = consulta.length > 0;
    let encontrados = 0;

    document.querySelectorAll(".categoria").forEach((seccion) => {
      const botones = [...seccion.querySelectorAll(".ingrediente")];
      let visibles = 0;

      botones.forEach((boton) => {
        const coincide =
          !hayFiltro ||
          normalizarTexto(boton.dataset.ingrediente).includes(consulta);
        boton.hidden = !coincide;
        if (coincide) visibles += 1;
      });

      seccion.hidden = visibles === 0;
      encontrados += visibles;
    });

    $buscadorLimpiar.hidden = !hayFiltro;
    $buscadorVacio.hidden = !hayFiltro || encontrados > 0;

    if (!hayFiltro) {
      $buscadorEstado.textContent = "";
    } else if (encontrados === 0) {
      $buscadorEstado.textContent = `Sin resultados para «${$buscador.value.trim()}».`;
    } else {
      $buscadorEstado.textContent = `${encontrados} ${
        encontrados === 1 ? "ingrediente encontrado" : "ingredientes encontrados"
      }.`;
    }

    actualizarCuentasCategorias();
  }

  function limpiarBuscador() {
    $buscador.value = "";
    filtrarIngredientes();
  }

  function limpiarTodo() {
    const veniaDelBoton = document.activeElement === $botonLimpiar;

    seleccionados.clear();
    document.querySelectorAll('.ingrediente[aria-pressed="true"]').forEach((b) => {
      b.setAttribute("aria-pressed", "false");
    });

    try {
      localStorage.removeItem(CLAVE_SELECCION);
    } catch (error) {
      // Sin almacenamiento disponible: no hay nada que borrar.
    }

    actualizarResumen();

    // El botón se oculta al vaciar la selección: llevamos el foco a un
    // encabezado cercano para no perderlo en el body.
    if (veniaDelBoton && $tituloIngredientes) {
      $tituloIngredientes.focus({ preventScroll: true });
    }
  }

  /* ---------- 6. Pantalla de recetas ---------- */
  function renderizarChips() {
    const todos = [...seleccionados];
    const visibles = todos.slice(0, 8);
    const restantes = todos.length - visibles.length;

    $chipsSeleccion.innerHTML =
      visibles
        .map((nombre) => {
          const ingrediente = CATALOGO.get(nombre);
          return `
            <span class="chip-seleccion" role="listitem">
              <span class="chip-seleccion__emoji" aria-hidden="true">${
                ingrediente ? ingrediente.emoji : "🥄"
              }</span>
              ${nombre}
            </span>
          `;
        })
        .join("") +
      (restantes > 0
        ? `<span
            class="chip-seleccion chip-seleccion--mas"
            role="listitem"
          >+${restantes} más</span>`
        : "");
  }

  function crearTarjetaReceta(
    { receta, cubiertos, total, porcentaje, faltantes, completa },
    haySeleccion
  ) {
    const base = receta.recetaCompleta;
    const basicos = base.ingredientes
      .filter((ing) => ing.tipo === "basico")
      .map((ing) => ing.nombre);
    const faltanNombres = faltantes.map(nombreIngrediente);

    const pills = receta.ingredientes
      .map((id) => {
        const falta = haySeleccion && faltantes.includes(id);
        return `
          <li class="ing-pill${falta ? " ing-pill--falta" : ""}">
            <span aria-hidden="true">${falta ? "+" : "✓"}</span>
            ${nombreIngrediente(id)}
          </li>
        `;
      })
      .join("");

    let estado;
    if (!haySeleccion) {
      estado = `
        <p class="receta__estado receta__estado--neutro">
          <span aria-hidden="true">🔎</span>
          <span>Elige tus ingredientes para comprobar qué te falta.</span>
        </p>
      `;
    } else if (completa) {
      estado = `
        <p class="receta__estado receta__estado--ok">
          <span aria-hidden="true">🎉</span>
          <span>Tienes todos los ingredientes. ¡A cocinar!</span>
        </p>
      `;
    } else {
      estado = `
        <p class="receta__estado receta__estado--casi">
          <span aria-hidden="true">🧺</span>
          <span>
            Te ${faltanNombres.length === 1 ? "falta" : "faltan"}
            <strong>${enumerar(faltanNombres.map(enMinuscula))}</strong>.
          </span>
        </p>
      `;
    }

    const etiquetaBadge = haySeleccion
      ? `${porcentaje}% de coincidencia`
      : "Para explorar";

    const favorita = esFavorita(receta.id);

    return `
      <article
        class="receta tarjeta-receta tarjeta-receta--clicable${
          haySeleccion && completa ? " tarjeta-receta--completa" : ""
        }"
        data-detalle="${receta.id}"
      >
        <div class="receta__media">
          <img
            src="${receta.imagen}"
            alt="${receta.titulo}"
            loading="lazy"
            onerror="this.closest('.receta__media').classList.add('receta__media--vacia'); this.remove();"
          />
          <span class="receta__tiempo">
            <span aria-hidden="true">⏱</span> ${receta.tiempoMin} min
          </span>
          <span class="receta__dificultad">${receta.dificultad}</span>

          <button
            class="boton-favorito boton-favorito--tarjeta${
              favorita ? " boton-favorito--activa" : ""
            }"
            type="button"
            data-favorito="${receta.id}"
            aria-pressed="${favorita ? "true" : "false"}"
            aria-label="${
              favorita ? "Quitar de favoritos" : "Guardar en favoritos"
            }: ${receta.titulo}"
          >
            <span class="boton-favorito__icono" aria-hidden="true">${
              favorita ? "♥" : "♡"
            }</span>
          </button>
        </div>

        <div class="receta__cuerpo">
          <div class="tarjeta-receta__cabecera">
            <h2 class="receta__titulo">
              <button
                class="receta__enlace"
                type="button"
                data-detalle="${receta.id}"
              >
                ${receta.titulo}
              </button>
            </h2>
            <span class="badge-coincidencia${
              haySeleccion && completa ? " badge-coincidencia--completa" : ""
            }">${etiquetaBadge}</span>
          </div>

          <p class="receta__descripcion">${receta.descripcion}</p>

          <ul class="receta__ingredientes">${pills}</ul>

          <p class="receta__coincidencia">
            Tienes <strong>${cubiertos}</strong> de ${total} ingredientes
            <span class="receta__porciones">· ${receta.porciones} ${
              receta.porciones === 1 ? "porción" : "porciones"
            }</span>
          </p>

          <div
            class="tarjeta-receta__progreso"
            role="img"
            aria-label="Coincidencia: ${porcentaje}%"
          >
            <span style="width: ${haySeleccion ? porcentaje : 0}%"></span>
          </div>

          ${
            basicos.length > 0
              ? `<p class="receta__basicos">
                   <span aria-hidden="true">🧂</span> De despensa: ${enumerar(
                     basicos.map(enMinuscula)
                   )}.
                 </p>`
              : ""
          }

          ${estado}

          <button class="boton-cocinar" type="button" data-receta="${receta.id}">
            <span>Cocinar paso a paso</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `;
  }

  function crearEstadoVacio({
    icono = "🍳",
    titulo,
    texto,
    etiqueta = "← Volver a ingredientes",
    accion = "data-volver",
  }) {
    return `
      <div class="resultados-vacio">
        <span class="resultados-vacio__icono" aria-hidden="true">${icono}</span>
        <h2>${titulo}</h2>
        <p>${texto}</p>
        <button class="boton-volver-secundario" type="button" ${accion}>
          ${etiqueta}
        </button>
      </div>
    `;
  }

  function renderizarResultados() {
    const ids = idsSeleccionados();
    const haySeleccion = ids.size > 0;

    const evaluadasTodas = RECETAS.map((receta) =>
      evaluarRecetaCatalogo(receta, ids)
    );

    let evaluadas;

    if (filtroRecetas === "favoritas") {
      evaluadas = evaluadasTodas.filter(({ receta }) =>
        favoritos.has(receta.id)
      );
    } else if (filtroRecetas === "listas") {
      evaluadas = evaluadasTodas.filter(({ completa }) => completa);
    } else {
      // Con ingredientes elegidos, solo mostramos recetas con al menos
      // una coincidencia. Sin selección, el catálogo completo para explorar.
      evaluadas = haySeleccion
        ? evaluadasTodas.filter(({ cubiertos }) => cubiertos > 0)
        : evaluadasTodas;
    }

    evaluadas.sort(
      (a, b) =>
        b.cubiertos - a.cubiertos ||
        b.porcentaje - a.porcentaje ||
        a.receta.tiempoMin - b.receta.tiempoMin ||
        a.receta.titulo.localeCompare(b.receta.titulo, "es")
    );

    renderizarChips();
    actualizarBotonesFavorito();

    const completas = evaluadasTodas.filter(({ completa }) => completa).length;

    if (filtroRecetas === "listas") {
      if (!haySeleccion) {
        $resumenRecetas.textContent =
          "Marca tus ingredientes y aquí verás las recetas que puedes preparar completas.";
      } else if (evaluadas.length === 0) {
        $resumenRecetas.textContent =
          "Todavía no hay ninguna receta al 100 % con lo que tienes. Añade algún ingrediente más.";
      } else {
        $resumenRecetas.textContent = `${evaluadas.length} ${
          evaluadas.length === 1 ? "receta completa" : "recetas completas"
        } con lo que tienes.`;
      }
    } else if (filtroRecetas === "favoritas") {
      $resumenRecetas.textContent =
        evaluadas.length === 0
          ? "Todavía no tienes recetas favoritas guardadas."
          : `${evaluadas.length} ${
              evaluadas.length === 1
                ? "receta guardada en favoritos"
                : "recetas guardadas en favoritos"
            }.`;
    } else if (!haySeleccion) {
      $resumenRecetas.textContent = `${RECETAS.length} recetas para explorar. Elige tus ingredientes y te diremos cuáles puedes preparar completas.`;
    } else if (evaluadas.length === 0) {
      $resumenRecetas.textContent =
        "Ninguna receta coincide con estos ingredientes. Vuelve y ajusta tu selección.";
    } else if (completas > 0) {
      $resumenRecetas.textContent = `${completas} ${
        completas === 1 ? "receta completa" : "recetas completas"
      } y ${evaluadas.length - completas} con ingredientes pendientes, ordenadas por coincidencia.`;
    } else {
      $resumenRecetas.textContent = `${evaluadas.length} ${
        evaluadas.length === 1 ? "receta coincide" : "recetas coinciden"
      } al menos en un ingrediente. Añade alguno más para completarlas.`;
    }

    if (evaluadas.length > 0) {
      $listaRecetas.innerHTML = evaluadas
        .map((evaluada) => crearTarjetaReceta(evaluada, haySeleccion))
        .join("");
      return;
    }

    if (filtroRecetas === "favoritas") {
      $listaRecetas.innerHTML = crearEstadoVacio({
        icono: "♡",
        titulo: "Aún no tienes favoritas",
        texto:
          "Toca el corazón de cualquier receta para guardarla aquí y encontrarla siempre a mano.",
        etiqueta: "Ver todas las recetas",
        accion: "data-filtro-todas",
      });
      return;
    }

    if (filtroRecetas === "listas") {
      $listaRecetas.innerHTML = crearEstadoVacio({
        icono: "🍳",
        titulo: "Todavía no hay una receta al 100 %",
        texto: haySeleccion
          ? "Con estos ingredientes ninguna receta está completa. Vuelve a tu cocina y ajusta la selección: con uno o dos ingredientes más puede aparecer una idea."
          : "Marca los ingredientes que tienes y aquí verás las recetas que puedes cocinar completas.",
        etiqueta: haySeleccion
          ? "← Volver a ingredientes"
          : "Ver todas las recetas",
        accion: haySeleccion ? "data-volver" : "data-filtro-todas",
      });
      return;
    }

    $listaRecetas.innerHTML = crearEstadoVacio({
      icono: "🍳",
      titulo: "Ninguna receta coincide todavía",
      texto:
        "Con estos ingredientes no encontramos ninguna receta. Vuelve a tu cocina y ajusta la selección: con uno o dos ingredientes más puede aparecer una idea.",
    });
  }

  function mostrarRecetas() {
    renderizarResultados();

    $vistaIngredientes.hidden = true;
    $vistaRecetas.hidden = false;
    $vistaDetalle.hidden = true;
    $vistaCocina.hidden = true;
    $barra.hidden = true;
    document.body.classList.remove("modo-cocina", "modo-detalle");
    document.body.classList.add("modo-recetas");

    window.scrollTo({ top: 0, behavior: "auto" });
    $tituloRecetas.focus({ preventScroll: true });
  }

  function volverAIngredientes() {
    if ($festejo.open) $festejo.close();
    cerrarConsejos(false);
    cerrarVideo();
    detenerTemporizadores();

    $vistaRecetas.hidden = true;
    $vistaDetalle.hidden = true;
    $vistaCocina.hidden = true;
    $vistaIngredientes.hidden = false;
    $barra.hidden = false;
    document.body.classList.remove("modo-recetas", "modo-cocina", "modo-detalle");

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------- 6b. Detalle de la receta ---------- */
  function abrirDetalle(receta) {
    if (!receta) return;

    recetaDetalle = receta;

    cerrarConsejos(false);
    cerrarVideo();
    detenerTemporizadores();

    renderizarDetalle();

    $vistaIngredientes.hidden = true;
    $vistaRecetas.hidden = true;
    $vistaCocina.hidden = true;
    $vistaDetalle.hidden = false;
    $barra.hidden = true;
    document.body.classList.remove("modo-recetas", "modo-cocina");
    document.body.classList.add("modo-detalle");

    window.scrollTo({ top: 0, behavior: "auto" });
    $detalleTitulo.focus({ preventScroll: true });
  }

  function abrirDetallePorId(id) {
    abrirDetalle(RECETAS.find((receta) => receta.id === id));
  }

  function volverARecetasDesdeDetalle() {
    $vistaDetalle.hidden = true;
    $vistaCocina.hidden = true;
    $vistaRecetas.hidden = false;
    $barra.hidden = true;
    document.body.classList.remove("modo-detalle", "modo-cocina");
    document.body.classList.add("modo-recetas");

    renderizarResultados();

    window.scrollTo({ top: 0, behavior: "auto" });
    $tituloRecetas.focus({ preventScroll: true });
  }

  function renderizarDetalle() {
    if (!recetaDetalle) return;

    const ids = idsSeleccionados();
    const haySeleccion = ids.size > 0;
    const evaluada = evaluarRecetaCatalogo(recetaDetalle, ids);

    $detalleImagen.style.display = "";
    $detallePortada.classList.remove("detalle__portada--vacia");
    $detalleImagen.src = recetaDetalle.imagen;
    $detalleImagen.alt = recetaDetalle.titulo;

    $detalleTitulo.textContent = recetaDetalle.titulo;
    $detalleDescripcion.textContent = recetaDetalle.descripcion;
    $detalleTiempo.textContent = `${recetaDetalle.tiempoMin} min`;
    $detalleDificultad.textContent = recetaDetalle.dificultad;
    $detallePorciones.textContent = `${recetaDetalle.porciones} ${
      recetaDetalle.porciones === 1 ? "porción" : "porciones"
    }`;

    $detalleBadge.textContent = haySeleccion
      ? `${evaluada.porcentaje}% de coincidencia`
      : "Para explorar";
    $detalleBadge.className = `detalle__badge${
      haySeleccion && evaluada.completa ? " detalle__badge--completa" : ""
    }`;

    if (!haySeleccion) {
      $detalleEstado.textContent =
        "Elige tus ingredientes para comprobar qué te falta.";
      $detalleEstado.className = "detalle__estado detalle__estado--neutro";
    } else if (evaluada.completa) {
      $detalleEstado.textContent =
        "Tienes todos los ingredientes. ¡A cocinar!";
      $detalleEstado.className = "detalle__estado detalle__estado--ok";
    } else {
      const faltanNombres = evaluada.faltantes.map(nombreIngrediente);
      $detalleEstado.textContent = `Te ${
        faltanNombres.length === 1 ? "falta" : "faltan"
      } ${enumerar(faltanNombres.map(enMinuscula))}.`;
      $detalleEstado.className = "detalle__estado detalle__estado--casi";
    }

    const porcentaje = haySeleccion ? evaluada.porcentaje : 0;
    $detalleProgresoRelleno.style.width = `${porcentaje}%`;
    $detalleProgreso.setAttribute("aria-valuenow", String(porcentaje));

    actualizarBotonFavorito($detalleFavorito, recetaDetalle.id);

    const tengo = recetaDetalle.ingredientes.filter((id) => ids.has(id));
    const faltan = recetaDetalle.ingredientes.filter((id) => !ids.has(id));

    $detalleCuentaTengo.textContent = String(tengo.length);
    $detalleCuentaFaltan.textContent = String(faltan.length);

    $detalleTengo.innerHTML =
      tengo.length === 0
        ? `<li class="detalle__vacio">${
            haySeleccion
              ? "Ninguno de estos ingredientes está en tu selección."
              : "Todavía no has marcado ingredientes."
          }</li>`
        : tengo
            .map(
              (id) => `
                <li class="detalle__item detalle__item--tengo">
                  <span class="detalle__item-nombre">
                    <span aria-hidden="true">✓</span> ${nombreIngrediente(id)}
                  </span>
                  <button
                    class="detalle__accion"
                    type="button"
                    data-alternar-ingrediente="${id}"
                    aria-label="Quitar ${nombreIngrediente(
                      id
                    )} de tu selección"
                  >
                    Quitar
                  </button>
                </li>
              `
            )
            .join("");

    $detalleFaltan.innerHTML =
      faltan.length === 0
        ? `<li class="detalle__vacio">¡No te falta nada! Tienes todos los ingredientes de esta receta.</li>`
        : faltan
            .map(
              (id) => `
                <li class="detalle__item detalle__item--falta">
                  <span class="detalle__item-nombre">
                    <span aria-hidden="true">+</span> ${nombreIngrediente(id)}
                  </span>
                  <button
                    class="detalle__accion detalle__accion--sumar"
                    type="button"
                    data-alternar-ingrediente="${id}"
                    aria-label="Añadir ${nombreIngrediente(
                      id
                    )} a tu selección porque ya lo tienes"
                  >
                    Ya lo tengo
                  </button>
                </li>
              `
            )
            .join("");

    const base = recetaDetalle.recetaCompleta || recetaDetalle;
    const basicos = base.ingredientes
      .filter((ingrediente) => ingrediente.tipo === "basico")
      .map((ingrediente) => ingrediente.nombre);

    $detalleBasicos.innerHTML =
      basicos.length > 0
        ? `<span aria-hidden="true">🧂</span> De despensa: ${enumerar(
            basicos.map(enMinuscula)
          )}.`
        : "";
    $detalleBasicos.hidden = basicos.length === 0;
  }

  function alternarIngredienteDesdeDetalle(id) {
    const ingrediente = CATALOGO_POR_ID.get(id);
    if (!ingrediente) return;

    const nombre = ingrediente.nombre;
    const yaEstaba = seleccionados.has(nombre);

    if (yaEstaba) {
      seleccionados.delete(nombre);
    } else {
      seleccionados.add(nombre);
    }

    const boton = [...document.querySelectorAll(".ingrediente")].find(
      (item) => item.dataset.ingrediente === nombre
    );
    if (boton) {
      boton.setAttribute("aria-pressed", yaEstaba ? "false" : "true");
    }

    guardarSeleccion();
    actualizarResumen();
    renderizarDetalle();
    mostrarAviso(
      yaEstaba
        ? `${nombre} quitado de tu selección.`
        : `${nombre} añadido a tu selección.`
    );

    // El botón cambia de columna: devolvemos el foco a su nueva posición.
    const nuevoBoton = $vistaDetalle.querySelector(
      `[data-alternar-ingrediente="${id}"]`
    );
    if (nuevoBoton) nuevoBoton.focus({ preventScroll: true });
  }

  /* ---------- 7. Modo cocina ---------- */
  function formatearTiempo(segundos) {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    return `${minutos}:${String(resto).padStart(2, "0")}`;
  }

  function escaparHtml(texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function crearPaso(paso, indice) {
    const id = `paso-check-${indice}`;
    const imagenGuia = paso.imagen ? IMAGENES_PASO[paso.imagen] : "";
    const videoTexto = paso.video ? VIDEOS_PASO[paso.video] : "";
    const videoId = paso.video ? VIDEOS[paso.video] : "";

    const recursoVideo = videoId
      ? `<button
           class="paso__video"
           type="button"
           data-video="${videoId}"
           data-video-titulo="${paso.titulo}"
           data-video-busqueda="${videoTexto}"
           aria-haspopup="dialog"
         >
           <span aria-hidden="true">🎥</span>
           Ver cómo se hace
         </button>`
      : videoTexto
      ? `<a
           class="paso__video"
           href="https://www.bing.com/videos/search?q=${encodeURIComponent(
             videoTexto
           )}"
           target="_blank"
           rel="noopener noreferrer"
         >
           <span aria-hidden="true">🎥</span>
           Buscar vídeo
         </a>`
      : "";

    const guia = imagenGuia
      ? `
        <figure class="paso__guia">
          <img
            class="paso__imagen"
            src="${imagenGuia}"
            alt="Guía visual: ${paso.titulo}"
            loading="lazy"
            decoding="async"
            onerror="this.closest('.paso__guia').classList.add('paso__guia--vacia'); this.remove();"
          />
          ${recursoVideo}
        </figure>
      `
      : recursoVideo
      ? `<figure class="paso__guia paso__guia--solo-video">${recursoVideo}</figure>`
      : "";

    const utensilio = paso.alternativaUtensilio
      ? `
        <details class="utensilio">
          <summary class="utensilio__resumen">
            <span class="utensilio__icono" aria-hidden="true">🔧</span>
            <span class="utensilio__titulo">${paso.alternativaUtensilio.titulo}</span>
            <span class="utensilio__flecha" aria-hidden="true">⌄</span>
          </summary>
          <p class="utensilio__texto">${paso.alternativaUtensilio.texto}</p>
        </details>
      `
      : "";

    const temporizador = paso.minutos
      ? `
        <div class="temporizador" data-paso="${indice}" data-minutos="${paso.minutos}">
          <div class="temporizador__grupo">
            <span class="temporizador__icono" aria-hidden="true">⏱️</span>
            <span class="temporizador__textos">
              <span class="temporizador__etiqueta">Temporizador</span>
              <span class="temporizador__display" data-display aria-label="Tiempo restante">
                ${formatearTiempo(paso.minutos * 60)}
              </span>
            </span>
          </div>
          <div class="temporizador__acciones">
            <button
              class="temporizador__boton"
              type="button"
              data-accion="iniciar"
              data-paso="${indice}"
            >
              Iniciar
            </button>
            <button
              class="temporizador__boton temporizador__boton--pausar"
              type="button"
              data-accion="pausar"
              data-paso="${indice}"
              disabled
            >
              Pausar
            </button>
            <button
              class="temporizador__boton temporizador__boton--reiniciar"
              type="button"
              data-accion="reiniciar"
              data-paso="${indice}"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 8a5.5 5.5 0 1 0 1.9-4.16" />
                <path d="M2.4 2.5v4h4" />
              </svg>
              Reiniciar
            </button>
          </div>
          <p class="temporizador__estado" data-estado role="status" aria-live="polite"></p>
        </div>
      `
      : "";

    return `
      <li class="paso" data-paso="${indice}">
        <label class="paso__check" for="${id}">
          <input
            class="paso__checkbox"
            type="checkbox"
            id="${id}"
            data-paso="${indice}"
          />
          <span class="paso__caja" aria-hidden="true">
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor"
                 stroke-width="2.2" stroke-linecap="round"
                 stroke-linejoin="round">
              <path d="M2.4 6.4 4.8 8.8 9.6 3.4" />
            </svg>
          </span>
          <span class="visualmente-oculto">
            Marcar paso ${indice + 1} como completado
          </span>
        </label>

        <div class="paso__contenido">
          <div class="paso__meta">
            <span class="paso__numero">Paso ${indice + 1}</span>
            ${
              paso.minutos
                ? `<span class="paso__duracion">
                     <span aria-hidden="true">⏱</span> ${paso.minutos} min
                   </span>`
                : ""
            }
          </div>
          <h3 class="paso__titulo">${paso.titulo}</h3>
          <p class="paso__texto">${paso.texto}</p>
          ${temporizador}
          ${guia}
          ${utensilio}
        </div>
      </li>
    `;
  }

  function renderizarCocina(receta) {
    $cocinaImagen.style.display = "";
    $cocinaPortada.classList.remove("cocina__portada--vacia");
    $cocinaImagen.src = receta.imagen;
    $cocinaImagen.alt = receta.titulo;
    $cocinaTiempo.textContent = `${receta.tiempo} min`;
    $cocinaTitulo.textContent = receta.titulo;
    $cocinaDescripcion.textContent = receta.descripcion;
    $cocinaDificultad.textContent = receta.dificultad;
    $cocinaPorciones.textContent = receta.porciones;

    $listaPasos.innerHTML = receta.pasos.map(crearPaso).join("");
    $festejoReceta.textContent = receta.titulo;

    temporizadores.clear();
    $listaPasos.querySelectorAll(".temporizador").forEach((contenedor) => {
      const indice = Number(contenedor.dataset.paso);
      const total = Math.round(Number(contenedor.dataset.minutos) * 60);

      temporizadores.set(indice, {
        contenedor,
        total,
        restantes: total,
        intervalo: null,
        enMarcha: false,
        terminado: false,
      });

      actualizarVistaTemporizador(indice);
    });

    actualizarProgreso();

    renderizarIndicePasos();
    irAPaso(0, { desplazar: false });

    const consejos = CONSEJOS[receta.id] || [];
    if (consejos.length > 0) {
      $listaConsejosReceta.innerHTML = consejos
        .map(
          (consejo) =>
            `<li class="consejos-receta__item">${escaparHtml(consejo)}</li>`
        )
        .join("");
      $consejosReceta.hidden = false;
    } else {
      $consejosReceta.hidden = true;
      $listaConsejosReceta.innerHTML = "";
    }
  }

  function abrirCocina(receta) {
    recetaActiva = receta;
    detenerTemporizadores();
    if ($festejo.open) $festejo.close();

    renderizarCocina(receta);

    $vistaRecetas.hidden = true;
    $vistaDetalle.hidden = true;
    $vistaCocina.hidden = false;
    $barra.hidden = true;
    document.body.classList.remove("modo-recetas", "modo-detalle");
    document.body.classList.add("modo-cocina");

    window.scrollTo({ top: 0, behavior: "auto" });
    $cocinaTitulo.focus({ preventScroll: true });
  }

  function abrirCocinaPorId(id) {
    const receta = RECETARIO.find((item) => item.id === id);
    if (receta) abrirCocina(receta);
  }

  function volverARecetas() {
    if ($festejo.open) $festejo.close();
    cerrarConsejos(false);
    cerrarVideo();
    detenerTemporizadores();

    $vistaCocina.hidden = true;
    $vistaDetalle.hidden = true;
    $vistaRecetas.hidden = false;
    $barra.hidden = true;
    document.body.classList.remove("modo-cocina", "modo-detalle");
    document.body.classList.add("modo-recetas");

    renderizarResultados();

    window.scrollTo({ top: 0, behavior: "auto" });
    $tituloRecetas.focus({ preventScroll: true });
  }

  function irAlInicio() {
    if ($festejo.open) $festejo.close();
    cerrarConsejos(false);
    cerrarVideo();
    detenerTemporizadores();
    recetaActiva = null;
    recetaDetalle = null;

    $vistaCocina.hidden = true;
    $vistaRecetas.hidden = true;
    $vistaDetalle.hidden = true;
    $vistaIngredientes.hidden = false;
    $barra.hidden = false;
    document.body.classList.remove("modo-recetas", "modo-cocina", "modo-detalle");

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------- 7a. Navegación paso a paso ---------- */
  function renderizarIndicePasos() {
    if (!recetaActiva || !$pasosIndice) {
      if ($pasosIndice) $pasosIndice.innerHTML = "";
      return;
    }

    $pasosIndice.innerHTML = recetaActiva.pasos
      .map(
        (paso, indice) => `
          <button
            class="pasos-nav__punto"
            type="button"
            data-ir-paso="${indice}"
            aria-label="Ir al paso ${indice + 1}: ${escaparHtml(paso.titulo)}"
          >${indice + 1}</button>
        `
      )
      .join("");
  }

  function actualizarEstadoIndice() {
    if (!recetaActiva || !$pasosIndice) return;

    $pasosIndice.querySelectorAll("[data-ir-paso]").forEach((boton) => {
      const posicion = Number(boton.dataset.irPaso);
      const checkbox = $listaPasos.querySelector(
        `.paso__checkbox[data-paso="${posicion}"]`
      );
      boton.classList.toggle(
        "pasos-nav__punto--hecho",
        Boolean(checkbox && checkbox.checked)
      );
    });
  }

  function irAPaso(indice, { desplazar = true } = {}) {
    if (!recetaActiva) return;

    const total = recetaActiva.pasos.length;
    if (total === 0) return;

    pasoActualIndice = Math.max(0, Math.min(Math.round(indice), total - 1));

    $listaPasos.querySelectorAll(".paso").forEach((paso, posicion) => {
      const activo = posicion === pasoActualIndice;
      paso.classList.toggle("paso--activo", activo);
      paso.hidden = !activo;
    });

    $pasoContador.textContent = `Paso ${pasoActualIndice + 1} de ${total}`;
    $botonPasoAnterior.disabled = pasoActualIndice === 0;
    $botonPasoSiguiente.disabled = pasoActualIndice >= total - 1;

    $pasosIndice.querySelectorAll("[data-ir-paso]").forEach((boton) => {
      boton.setAttribute(
        "aria-current",
        Number(boton.dataset.irPaso) === pasoActualIndice ? "step" : "false"
      );
    });

    actualizarEstadoIndice();

    if (desplazar) {
      const paso = $listaPasos.querySelector(
        `.paso[data-paso="${pasoActualIndice}"]`
      );
      if (paso) paso.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function actualizarProgreso() {
    const total = recetaActiva ? recetaActiva.pasos.length : 0;
    const hechos = $listaPasos.querySelectorAll(".paso__checkbox:checked").length;
    const porcentaje = total > 0 ? Math.round((hechos / total) * 100) : 0;

    $progresoTexto.textContent = `${hechos} de ${total} ${
      total === 1 ? "paso completado" : "pasos completados"
    }`;
    $progresoPorcentaje.textContent = `${porcentaje}%`;
    $progresoRelleno.style.width = `${porcentaje}%`;
    $progresoBarra.setAttribute("aria-valuenow", String(porcentaje));

    actualizarEstadoIndice();

    if (total > 0 && hechos === total) {
      mostrarFestejo();
    }
  }

  function mostrarFestejo() {
    pausarTemporizadores();

    if (typeof $festejo.showModal === "function") {
      if (!$festejo.open) $festejo.showModal();
    } else {
      $festejo.setAttribute("open", "");
    }

    $botonInicio.focus({ preventScroll: true });
  }

  /* ---------- 7b. Vídeo del paso ---------- */
  function abrirVideo(boton) {
    if (!boton || !$videoModal) return;

    const id = boton.dataset.video;
    if (!id) return;

    const titulo = boton.dataset.videoTitulo || "Cómo se hace este paso";
    const busqueda = boton.dataset.videoBusqueda || titulo;
    focoAntesDelVideo = boton;

    $videoTitulo.textContent = titulo;

    if (window.location.protocol === "file:") {
      $videoMarco.innerHTML = `
        <p class="video__aviso">
          Para ver el vídeo dentro de la app, ábrela con un
          <strong>servidor local</strong> (tienes los pasos en el README). Los
          vídeos incrustados no funcionan cuando el archivo se abre
          directamente desde el disco.
        </p>
      `;
    } else {
      $videoMarco.innerHTML = `
        <iframe
          class="video__marco"
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(
            id
          )}?rel=0&autoplay=1&playsinline=1&hl=es"
          title="Vídeo: ${escaparHtml(titulo)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      `;
    }

    $videoPie.innerHTML = `
      <span class="video-modal__ayuda">
        Si el vídeo no se reproduce, ábrelo directamente:
      </span>
      <a
        class="video__enlace"
        href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Ver en YouTube
      </a>
      <span aria-hidden="true"> · </span>
      <a
        class="video__enlace"
        href="https://www.bing.com/videos/search?q=${encodeURIComponent(
          busqueda
        )}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Buscar más vídeos
      </a>`;

    $videoModal.hidden = false;
    document.body.classList.add("video-abierto");
    $videoCerrar.focus({ preventScroll: true });
  }

  function cerrarVideo() {
    if (!$videoModal || $videoModal.hidden) return;

    $videoModal.hidden = true;
    $videoMarco.innerHTML = "";
    document.body.classList.remove("video-abierto");

    if (focoAntesDelVideo && document.contains(focoAntesDelVideo)) {
      focoAntesDelVideo.focus({ preventScroll: true });
    }
    focoAntesDelVideo = null;
  }

  /* ---------- 7c. Consejero culinario ---------- */
  function contextoConsejos() {
    if (!recetaActiva) {
      return { receta: null, seleccionados: [...seleccionados] };
    }

    const { faltanEsenciales, faltanMenores } = evaluarReceta(recetaActiva);
    const pasosHechos = $listaPasos.querySelectorAll(
      ".paso__checkbox:checked"
    ).length;

    // Paso actual: el que se está viendo en el modo paso a paso.
    const indiceActual =
      pasoActualIndice < recetaActiva.pasos.length
        ? pasoActualIndice
        : Math.max(0, recetaActiva.pasos.length - 1);

    return {
      receta: recetaActiva,
      seleccionados: [...seleccionados],
      faltanEsenciales,
      faltanMenores,
      consejos: CONSEJOS[recetaActiva.id] || [],
      pasosHechos,
      pasoActual:
        indiceActual >= 0
          ? recetaActiva.pasos[indiceActual]
          : recetaActiva.pasos[recetaActiva.pasos.length - 1],
      indiceActual,
    };
  }

  function renderizarSugerencias() {
    const preguntas =
      ASISTENTE && ASISTENTE.SUGERENCIAS
        ? ASISTENTE.SUGERENCIAS
        : [
            "¿Cómo sustituyo un ingrediente?",
            "¿Cómo evito que se seque?",
            "Adáptalo para 2 personas",
          ];

    $iaSugerencias.innerHTML = preguntas
      .map(
        (pregunta) => `
          <button
            class="ia-sugerencia"
            type="button"
            data-pregunta="${escaparHtml(pregunta)}"
          >
            ${escaparHtml(pregunta)}
          </button>
        `
      )
      .join("");
  }

  function pintarRespuesta(resultado) {
    const parrafos = String(resultado.texto || "")
      .split(/\n+/)
      .map((linea) => linea.trim())
      .filter(Boolean)
      .map((linea) => `<p>${escaparHtml(linea)}</p>`)
      .join("");

    $iaRespuesta.innerHTML =
      parrafos || "<p>No he podido preparar una respuesta.</p>";
  }

  async function preguntarConsejo(pregunta) {
    const limpia = String(pregunta || "").trim();

    if (!limpia) {
      $iaPregunta.focus();
      return;
    }

    if (preguntaEnCurso) return;

    preguntaEnCurso = true;
    $iaEnviar.disabled = true;
    $iaEnviar.textContent = "Pensando…";
    $iaRespuesta.setAttribute("aria-busy", "true");

    try {
      if (!ASISTENTE) {
        throw new Error("el módulo de consejos no se ha cargado");
      }

      // La respuesta se calcula en el propio navegador, al instante.
      const resultado = await Promise.resolve(
        ASISTENTE.responder(limpia, contextoConsejos())
      );
      pintarRespuesta(resultado);
    } catch (error) {
      $iaRespuesta.innerHTML = `
        <p class="ia-respuesta__aviso">
          No he podido preparar el consejo. Inténtalo de nuevo.
        </p>
      `;
    } finally {
      preguntaEnCurso = false;
      $iaEnviar.disabled = false;
      $iaEnviar.textContent = "Preguntar";
      $iaRespuesta.removeAttribute("aria-busy");
    }
  }

  function abrirConsejos(origen) {
    if (!recetaActiva || !$iaModal) return;

    focoAntesConsejos = origen || document.activeElement;
    const { faltanEsenciales } = evaluarReceta(recetaActiva);

    $iaContexto.textContent = [
      `Receta: «${recetaActiva.titulo}» · ${recetaActiva.tiempo} min · ${recetaActiva.porciones} raciones.`,
      faltanEsenciales.length > 0
        ? `Te ${
            faltanEsenciales.length === 1 ? "falta" : "faltan"
          } ${enumerar(faltanEsenciales.map(enMinuscula))}.`
        : "Tienes todos los ingredientes esenciales.",
    ].join(" ");

    $iaRespuesta.innerHTML = `
      <p class="ia-respuesta__vacia">
        Pregúntame por sustituciones, tiempos, cantidades o cómo evitar que
        algo se quede seco. Te respondo al momento con esta receta en mente.
      </p>
    `;
    $iaPregunta.value = "";
    renderizarSugerencias();

    $iaModal.hidden = false;
    document.body.classList.add("ia-abierto");
    $iaPregunta.focus({ preventScroll: true });
  }

  function cerrarConsejos(restaurarFoco = true) {
    if (!$iaModal || $iaModal.hidden) return;

    $iaModal.hidden = true;
    document.body.classList.remove("ia-abierto");

    if (
      restaurarFoco &&
      focoAntesConsejos &&
      document.contains(focoAntesConsejos)
    ) {
      focoAntesConsejos.focus({ preventScroll: true });
    }

    focoAntesConsejos = null;
  }

  function actualizarVistaTemporizador(indice, mensaje = "") {
    const temporizador = temporizadores.get(indice);
    if (!temporizador) return;

    const display = temporizador.contenedor.querySelector("[data-display]");
    const iniciar = temporizador.contenedor.querySelector(
      '[data-accion="iniciar"]'
    );
    const pausar = temporizador.contenedor.querySelector(
      '[data-accion="pausar"]'
    );
    const estado = temporizador.contenedor.querySelector("[data-estado]");
    if (!display || !iniciar || !pausar || !estado) return;

    display.textContent = formatearTiempo(temporizador.restantes);
    temporizador.contenedor.classList.toggle(
      "temporizador--listo",
      temporizador.terminado
    );

    if (temporizador.terminado) {
      iniciar.disabled = true;
      pausar.disabled = true;
      iniciar.textContent = "Iniciar";
      estado.textContent =
        "¡Tiempo cumplido! Revisa cómo va la cocción y marca el paso.";
      estado.classList.add("temporizador__estado--visible");
      return;
    }

    iniciar.textContent =
      !temporizador.enMarcha && temporizador.restantes < temporizador.total
        ? "Reanudar"
        : "Iniciar";
    iniciar.disabled = temporizador.enMarcha;
    pausar.disabled = !temporizador.enMarcha;

    estado.textContent = mensaje;
    estado.classList.toggle("temporizador__estado--visible", Boolean(mensaje));
  }

  function iniciarTemporizador(indice) {
    const temporizador = temporizadores.get(indice);
    if (!temporizador || temporizador.terminado || temporizador.enMarcha) return;

    temporizador.enMarcha = true;
    actualizarVistaTemporizador(indice);

    temporizador.intervalo = setInterval(() => {
      if (temporizador.restantes <= 1) {
        temporizador.restantes = 0;
        clearInterval(temporizador.intervalo);
        temporizador.intervalo = null;
        temporizador.enMarcha = false;
        temporizador.terminado = true;
        actualizarVistaTemporizador(indice);
        mostrarAviso("⏰ ¡Tiempo cumplido! Ya puedes seguir con el paso.");
        return;
      }

      temporizador.restantes -= 1;
      actualizarVistaTemporizador(indice);
    }, 1000);
  }

  function pausarTemporizador(indice) {
    const temporizador = temporizadores.get(indice);
    if (!temporizador || !temporizador.enMarcha) return;

    clearInterval(temporizador.intervalo);
    temporizador.intervalo = null;
    temporizador.enMarcha = false;
    actualizarVistaTemporizador(
      indice,
      "En pausa. Pulsa «Reanudar» para continuar."
    );
  }

  function reiniciarTemporizador(indice) {
    const temporizador = temporizadores.get(indice);
    if (!temporizador) return;

    clearInterval(temporizador.intervalo);
    temporizador.intervalo = null;
    temporizador.enMarcha = false;
    temporizador.terminado = false;
    temporizador.restantes = temporizador.total;
    actualizarVistaTemporizador(indice);
  }

  function detenerTemporizadores() {
    temporizadores.forEach((temporizador) => {
      if (temporizador.intervalo) clearInterval(temporizador.intervalo);
      temporizador.intervalo = null;
      temporizador.enMarcha = false;
    });
    temporizadores.clear();
  }

  function pausarTemporizadores() {
    temporizadores.forEach((temporizador, indice) => {
      if (temporizador.intervalo) clearInterval(temporizador.intervalo);
      temporizador.intervalo = null;

      if (temporizador.enMarcha) {
        temporizador.enMarcha = false;
        actualizarVistaTemporizador(
          indice,
          "En pausa. Puedes reanudar cuando quieras."
        );
      }
    });
  }

  /* ---------- 8. Avisos emergentes ---------- */
  function mostrarAviso(mensaje) {
    clearTimeout(temporizadorAviso);
    $aviso.textContent = mensaje;
    $aviso.classList.add("visible");
    temporizadorAviso = setTimeout(() => {
      $aviso.classList.remove("visible");
    }, 3000);
  }

  /* ---------- 9. Eventos ---------- */
  $lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest(".ingrediente");
    if (boton) alternarIngrediente(boton);
  });

  $botonLimpiar.addEventListener("click", limpiarTodo);

  if ($listaEjemplos) {
    $listaEjemplos.addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-ejemplo]");
      if (boton) aplicarEjemplo(boton.dataset.ejemplo);
    });
  }

  $buscador.addEventListener("input", filtrarIngredientes);
  $buscador.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      evento.preventDefault();
      limpiarBuscador();
    }
  });
  $buscadorLimpiar.addEventListener("click", () => {
    limpiarBuscador();
    $buscador.focus();
  });
  $buscadorVacioLimpiar.addEventListener("click", () => {
    limpiarBuscador();
    $buscador.focus();
  });

  $botonRecetas.addEventListener("click", mostrarRecetas);
  $botonVolver.addEventListener("click", volverAIngredientes);
  $botonVolverRecetas.addEventListener("click", volverARecetas);

  if ($filtrosRecetas) {
    $filtrosRecetas.addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-filtro]");
      if (boton) aplicarFiltro(boton.dataset.filtro);
    });
  }

  $botonVolverDetalle.addEventListener("click", volverARecetasDesdeDetalle);
  $botonDetalleIngredientes.addEventListener("click", volverAIngredientes);

  $detalleFavorito.addEventListener("click", () => {
    if (recetaDetalle) alternarFavorito(recetaDetalle.id);
  });

  $botonDetalleCocinar.addEventListener("click", () => {
    if (!recetaDetalle) return;
    abrirCocina(recetaDetalle.recetaCompleta || recetaDetalle);
  });

  $vistaDetalle.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-alternar-ingrediente]");
    if (boton) alternarIngredienteDesdeDetalle(boton.dataset.alternarIngrediente);
  });

  $botonPasoAnterior.addEventListener("click", () => irAPaso(pasoActualIndice - 1));
  $botonPasoSiguiente.addEventListener("click", () => irAPaso(pasoActualIndice + 1));

  $pasosIndice.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-ir-paso]");
    if (boton) irAPaso(Number(boton.dataset.irPaso));
  });

  $marca.addEventListener("click", (evento) => {
    if (
      !$vistaRecetas.hidden ||
      !$vistaCocina.hidden ||
      !$vistaDetalle.hidden
    ) {
      evento.preventDefault();
      irAlInicio();
    }
  });

  $listaRecetas.addEventListener("click", (evento) => {
    const favorito = evento.target.closest("[data-favorito]");
    if (favorito) {
      alternarFavorito(favorito.dataset.favorito);
      return;
    }

    if (evento.target.closest("[data-filtro-todas]")) {
      aplicarFiltro("todas");
      return;
    }

    if (evento.target.closest("[data-volver]")) {
      volverAIngredientes();
      return;
    }

    const cocinar = evento.target.closest(".boton-cocinar");
    if (cocinar) {
      abrirCocinaPorId(cocinar.dataset.receta);
      return;
    }

    const detalle = evento.target.closest("[data-detalle]");
    if (detalle) abrirDetallePorId(detalle.dataset.detalle);
  });

  $listaPasos.addEventListener("change", (evento) => {
    const checkbox = evento.target.closest(".paso__checkbox");
    if (!checkbox) return;

    const paso = checkbox.closest(".paso");
    if (paso) paso.classList.toggle("paso--hecho", checkbox.checked);

    actualizarProgreso();
  });

  $listaPasos.addEventListener("click", (evento) => {
    const botonVideo = evento.target.closest(".paso__video");
    if (botonVideo) {
      abrirVideo(botonVideo);
      return;
    }

    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;

    const indice = Number(boton.dataset.paso);
    if (boton.dataset.accion === "iniciar") {
      iniciarTemporizador(indice);
    } else if (boton.dataset.accion === "pausar") {
      pausarTemporizador(indice);
    } else if (boton.dataset.accion === "reiniciar") {
      reiniciarTemporizador(indice);
    }
  });

  $videoCerrar.addEventListener("click", cerrarVideo);

  $videoModal.addEventListener("click", (evento) => {
    if (evento.target.closest("[data-cerrar-video]")) cerrarVideo();
  });

  $botonConsejos.addEventListener("click", () =>
    abrirConsejos($botonConsejos)
  );
  $iaCerrar.addEventListener("click", () => cerrarConsejos());

  $iaModal.addEventListener("click", (evento) => {
    if (evento.target.closest("[data-cerrar-ia]")) cerrarConsejos();
  });

  $iaSugerencias.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-pregunta]");
    if (boton) preguntarConsejo(boton.dataset.pregunta);
  });

  $iaForm.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const pregunta = $iaPregunta.value;
    $iaPregunta.value = "";
    preguntarConsejo(pregunta);
  });

  document.addEventListener("keydown", (evento) => {
    // Atajo «/» para saltar al buscador de ingredientes sin usar el ratón.
    if (
      evento.key === "/" &&
      !evento.ctrlKey &&
      !evento.metaKey &&
      !evento.altKey
    ) {
      const activo = document.activeElement;
      const escribiendo =
        activo &&
        (activo.tagName === "INPUT" ||
          activo.tagName === "TEXTAREA" ||
          activo.tagName === "SELECT" ||
          activo.isContentEditable);

      if (
        !escribiendo &&
        !$vistaIngredientes.hidden &&
        $videoModal.hidden &&
        $iaModal.hidden
      ) {
        evento.preventDefault();
        $buscador.focus();
        $buscador.select();
      }
      return;
    }

    if (evento.key !== "Escape") return;

    if (!$videoModal.hidden) {
      evento.preventDefault();
      cerrarVideo();
      return;
    }

    if (!$iaModal.hidden) {
      evento.preventDefault();
      cerrarConsejos();
      return;
    }

    if (!$vistaDetalle.hidden) {
      evento.preventDefault();
      volverARecetasDesdeDetalle();
      return;
    }

    if (!$vistaRecetas.hidden) {
      evento.preventDefault();
      volverAIngredientes();
      return;
    }

    if (!$vistaCocina.hidden) {
      evento.preventDefault();
      volverARecetas();
    }
  });

  $botonInicio.addEventListener("click", () => {
    if ($festejo.open) $festejo.close();
    irAlInicio();
  });

  $botonCerrarFestejo.addEventListener("click", () => {
    if ($festejo.open) $festejo.close();
  });

  /* ---------- 10. Arranque ---------- */
  // Limpia ajustes de versiones anteriores que ya no forman parte de la app.
  try {
    localStorage.removeItem("mise-en-casa:ia");
  } catch (error) {
    // Sin almacenamiento no hay nada que limpiar.
  }

  renderizar();
  renderizarEjemplos();

  cargarFavoritos();
  actualizarBotonesFavorito();

  const recuperados = restaurarSeleccion();
  actualizarResumen();

  if (recuperados > 0) {
    mostrarAviso(
      `Recuperamos tu última selección: ${recuperados} ${
        recuperados === 1 ? "ingrediente" : "ingredientes"
      }.`
    );
  }
})();
