/* =========================================================
   Consejero culinario — Mise en Casa
   ---------------------------------------------------------
   1. Consejos de la casa por receta (datos).
   2. Motor de respuestas por reglas: analiza la receta, los
      ingredientes disponibles y las palabras de la pregunta
      para responder al instante, sin conexión.

   Todo ocurre dentro de la página: no se envía ninguna
   pregunta ni dato a servicios externos.
   ========================================================= */

const CONSEJOS_RECETAS = {
  "huevo-cocido": [
    "Cuenta los 9 minutos desde que el agua empieza a hervir: la clara queda cuajada y la yema todavía cremosa.",
    "Enfría el huevo en agua con hielo en cuanto lo saques: corta la cocción y hace que se pele mucho mejor.",
  ],
  "tortilla-patatas": [
    "Seca bien las patatas antes de mezclarlas con el huevo: si sueltan agua, la tortilla queda dura.",
    "Cuaja a fuego medio y deja reposar 2 minutos tapada: el centro queda jugoso sin romperse.",
  ],
  "pollo-ajillo": [
    "Dora el pollo en tandas y sin moverlo al principio: así se forma una costra dorada en lugar de cocerse.",
    "Añade el ajo laminado al final, con el fuego más bajo, para que perfume sin amargar.",
  ],
  "ensalada-fresca": [
    "Escurre y seca la lechuga: el agua sobrante diluye el aliño y la deja mustia.",
    "Aliña justo antes de servir y prueba una hoja para ajustar sal y vinagre.",
  ],
  "pasta-tomate": [
    "Reserva un vaso del agua de cocción: con ella la salsa se liga y se pega mejor a la pasta.",
    "Cocina la pasta al dente y termínala 1 minuto en la sartén con la salsa.",
  ],
  "arroz-verduras": [
    "Si el arroz es del día anterior, saltea a fuego fuerte y muévelo poco para que quede suelto.",
    "Saltea las verduras al dente y añádelas al final para que conserven el color.",
  ],
  "sandwich-pollo": [
    "Unta el pan con una capa fina de mantequilla o mayonesa: impermeabiliza la miga y evita que se ablande.",
    "Pon un peso encima del sándwich en la plancha para que el queso funda por igual.",
  ],
  "revuelto-verduras": [
    "Mantén el fuego medio-bajo y retira el revuelto cuando aún se vea algo brillante: acaba de cuajar en el plato.",
    "Añade las verduras ya pochadas y escurridas para que no suelten agua en el huevo.",
  ],
  "huevos-revueltos-cremosos": [
    "Fuego bajo y removido constante: la clave de unos huevos cremosos es no dejarlos cuajar de golpe.",
    "Retíralos un poco antes de que estén hechos; el calor residual termina de cocinarlos.",
  ],
  "patatas-rusticas": [
    "Seca las patatas y no las amontones en la sartén: si se tocan, se cuecen en vez de dorarse.",
    "Sala al final para que la superficie quede crujiente y no suelte agua antes de tiempo.",
  ],
  "pollo-plancha": [
    "Saca el pollo de la nevera 15 minutos antes y sécalo con papel: así se dora mejor y no se cuece.",
    "Golpea ligeramente las pechugas para igualar el grosor y deja reposar 2 minutos antes de cortar.",
  ],
  "huevos-revueltos-queso": [
    "Incorpora el queso con el fuego apagado: se funde con el calor residual y no se pega.",
    "Si el queso es muy curado, rállalo fino para que se integre sin formar grumos.",
  ],
  "pan-con-tomate": [
    "Tuesta el pan de miga densa y frota el ajo y el tomate mientras aún está caliente: penetra mejor.",
    "Usa tomate maduro y escurre el exceso de agua para que el pan no se rompa.",
  ],
  "pasta-atun": [
    "Escurre bien el atún y añádelo al final, fuera del fuego, para que no se seque.",
    "Unas gotas de limón y pimienta negra levantan mucho el sabor de una pasta de despensa.",
  ],
  "arroz-frijoles": [
    "Sofríe bien la cebolla y el ajo antes de añadir los frijoles: la base da todo el sabor.",
    "Escurre y enjuaga los frijoles de bote para quitar el líquido conservante.",
  ],
  "arroz-pollo": [
    "Dora el pollo antes de añadir el arroz y usa caldo caliente: el grano queda más suelto.",
    "No remuevas el arroz en exceso durante la cocción; deja que absorba el caldo tranquilo.",
  ],
  "pollo-brocoli-pimiento": [
    "Blanquea el brócoli 1 minuto y saltea a fuego fuerte: queda verde y al dente.",
    "Saltea la verdura en tandas pequeñas para que se dore en lugar de soltar agua.",
  ],
  "estofado-carne-patatas": [
    "Sella la carne a fuego fuerte antes de estofar: gana color y sabor en el caldo.",
    "Añade la patata a mitad de cocción para que no se deshaga antes que la carne.",
  ],
  "ensalada-atun-tomate": [
    "Escurre muy bien el atún y aliña con limón en lugar de vinagre: queda más fresco.",
    "Sirve la ensalada fría y con la lechuga seca para que el aliño no se acumule en el fondo.",
  ],
};

/* Sustituciones cotidianas. Son orientativas: siempre conviene
   probar el sabor antes de servir. */
const SUSTITUCIONES = {
  Huevo: "tofu revuelto, garbanzos machacados o 1 cucharada de harina con 3 de agua para ligar.",
  Leche: "una bebida vegetal, nata diluida o agua con una nuez de mantequilla.",
  Queso: "levadura nutricional, queso crema o unos frutos secos tostados para dar el punto salado.",
  Cebolla: "puerro, cebolleta o una pizca de ajo en polvo.",
  Ajo: "ajo en polvo, una cebolla pequeña o muy poco jengibre.",
  Tomate: "tomate triturado, salsa de tomate o pimiento asado.",
  Patata: "boniato, calabaza o pasta corta (ajusta el tiempo de cocción).",
  Arroz: "pasta corta, cuscús o quinoa; ajusta el agua y el tiempo.",
  Pasta: "arroz, patata en dados o una legumbre corta.",
  Pollo: "pavo, tofu firme o garbanzos salteados.",
  Carne: "lentejas o champiñones para un guiso; pollo si no hay restricciones.",
  Pescado: "atún en lata, caballa o tofu firme.",
  Atún: "pollo desmenuzado, caballa o garbanzos.",
  Frijoles: "lentejas, garbanzos o alubias.",
  Pan: "tostadas, una tortilla de trigo o galletas saladas.",
  Lechuga: "espinaca fresca, rúcula o col rallada.",
  Brócoli: "coliflor, judías verdes o calabacín.",
  Pimiento: "zanahoria, calabacín o tomate.",
  Zanahoria: "calabaza, calabacín o remolacha.",
};

const CONSEJERO = (() => {
  "use strict";

  const SUGERENCIAS = [
    "¿Cómo sustituyo un ingrediente?",
    "¿Cómo evito que se seque o se queme?",
    "Adáptalo para 2 personas",
    "¿Por dónde empiezo si tengo prisa?",
    "¿Qué hago con las sobras?",
  ];

  function normalizar(texto) {
    return String(texto)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function enumerar(items) {
    if (items.length === 0) return "";
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} y ${items[1]}`;
    return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
  }

  /* ---------- Motor de respuestas ---------- */
  function buscarSustitucion(nombre) {
    if (!nombre) return "";
    const clave = Object.keys(SUSTITUCIONES).find(
      (item) => normalizar(item) === normalizar(nombre)
    );
    return clave ? SUSTITUCIONES[clave] : "";
  }

  function ingredienteMencionado(pregunta, contexto) {
    const q = normalizar(pregunta);
    const candidatos = new Set();

    (contexto.seleccionados || []).forEach((n) => candidatos.add(n));
    if (contexto.receta) {
      contexto.receta.ingredientes.forEach((i) => candidatos.add(i.nombre));
    }
    Object.keys(SUSTITUCIONES).forEach((n) => candidatos.add(n));

    return [...candidatos].find((nombre) => q.includes(normalizar(nombre))) || "";
  }

  function respuestaSustitucion(pregunta, contexto) {
    const mencionado = ingredienteMencionado(pregunta, contexto);

    if (mencionado) {
      const opciones = buscarSustitucion(mencionado);
      const enReceta = contexto.receta
        ? contexto.receta.ingredientes.find(
            (i) => normalizar(i.nombre) === normalizar(mencionado)
          )
        : null;
      const papel =
        enReceta && enReceta.tipo === "esencial"
          ? "Es un ingrediente esencial en esta receta, así que conviene que la sustitución se parezca lo máximo posible."
          : "Es un ingrediente secundario: si no lo tienes, puedes omitirlo sin problema.";

      const alternativa = (
        opciones || "lo que tengas más a mano con textura y sabor similares"
      ).replace(/\.$/, "");

      return [
        `Para sustituir ${mencionado.toLowerCase()} en «${
          contexto.receta ? contexto.receta.titulo : "esta receta"
        }», puedes usar ${alternativa}.`,
        papel,
        "Prueba primero con poca cantidad y ajusta sal y líquido al final.",
      ].join(" ");
    }

    const faltan = contexto.faltanEsenciales || [];
    if (faltan.length > 0) {
      const ideas = faltan
        .slice(0, 3)
        .map((nombre) => `${nombre}: ${buscarSustitucion(nombre) || "prueba con un ingrediente similar"}`);

      return [
        `Ahora mismo ${faltan.length === 1 ? "te falta" : "te faltan"} ${enumerar(faltan)}.`,
        "Estas son las sustituciones más directas:",
        ideas.join(" "),
        "Dime cuál quieres cambiar y te afino la respuesta.",
      ].join(" ");
    }

    return "Dime qué ingrediente quieres sustituir y te propongo alternativas cotidianas. Si no tienes algo esencial, también puedo recomendarte una receta parecida.";
  }

  function respuestaCoccion(pregunta, contexto) {
    const receta = contexto.receta;
    if (!receta) {
      return "Como norma general: fuego medio, sartén bien caliente y no amontones los alimentos. Si algo se dora demasiado rápido, baja el fuego antes de moverlo.";
    }

    const pasoClave =
      contexto.pasoActual ||
      receta.pasos.find((paso) => paso.minutos) ||
      receta.pasos[0] ||
      {};
    const consejo = (contexto.consejos || [])[0];
    const referencia = contexto.pasoActual
      ? `Ahora mismo estás en «${pasoClave.titulo}».`
      : `Vigila sobre todo el paso «${pasoClave.titulo}».`;

    return [
      `En «${receta.titulo}»: ${referencia}`,
      pasoClave.minutos
        ? `Tiene un temporizador de ${pasoClave.minutos} minutos: úsalo y comprueba el punto antes de pasarte.`
        : "Hazlo a fuego medio y comprueba el punto con un pincho o mirando el color.",
      "Si se seca, añade una cucharada de agua o caldo y tapa un minuto; si se dora demasiado, retira la sartén del fuego un momento.",
      consejo || "",
    ]
      .filter(Boolean)
      .join(" ");
  }

  function respuestaPorciones(pregunta, contexto) {
    const receta = contexto.receta;
    if (!receta) {
      return "Dime para cuántas personas cocinas y qué receta tienes en mente; con eso calculo las cantidades orientativas.";
    }

    const numeros = (pregunta.match(/\d+/g) || []).map(Number);
    const objetivo = numeros.find((n) => n >= 1 && n <= 12) || 2;
    const factor = objetivo / receta.porciones;
    const factorTexto = String(Math.round(factor * 100) / 100).replace(".", ",");
    const ingredientes = receta.ingredientes
      .filter((i) => i.tipo !== "basico")
      .map((i) => i.nombre)
      .slice(0, 6);

    return [
      `«${receta.titulo}» está pensada para ${receta.porciones} raciones y la quieres para ${objetivo}.`,
      `Multiplica por ${factorTexto} las cantidades de ${enumerar(ingredientes)}; la sal y las especias, mejor ajustarlas al final.`,
      "Mantén los tiempos de cocción y usa una sartén proporcionada: si llenas demasiado, todo se cuece en vez de dorarse.",
      "Si haces mucha cantidad, cocina en dos tandas para que el resultado no cambie.",
    ].join(" ");
  }

  function respuestaTiempo(pregunta, contexto) {
    const receta = contexto.receta;
    if (!receta) {
      return "Si vas con prisa, elige una receta de menos de 20 minutos y empieza por poner el agua o la sartén a calentar mientras cortas los ingredientes.";
    }

    const pasosConTiempo = receta.pasos.filter((paso) => paso.minutos);
    const primero =
      contexto.pasoActual || pasosConTiempo[0] || receta.pasos[0];

    return [
      `Para «${receta.titulo}» tienes ${receta.tiempo} minutos en total.`,
      `Ahora toca «${primero.titulo}»: ${primero.texto} Mientras avanza, ve preparando el resto de ingredientes.`,
      pasosConTiempo.length > 1
        ? "Usa los temporizadores de cada paso: puedes lanzar el más largo y seguir cortando o midiendo."
        : "Usa el temporizador del paso principal para no perder el hilo.",
      "Si vas muy justo, salta los adornos y sirve en cuanto el plato esté en su punto.",
    ].join(" ");
  }

  function respuestaSabor(pregunta, contexto) {
    return [
      "Antes de añadir más sal, prueba y ajusta con otros matices:",
      "unas gotas de limón o vinagre despiertan el sabor, una pizca de azúcar o zanahoria rallada suaviza la acidez y un chorrito de aceite de oliva redondea el conjunto.",
      contexto.receta
        ? `En «${contexto.receta.titulo}» es mejor corregir al final, cuando ya esté todo mezclado.`
        : "Corrige siempre al final, cuando ya esté todo mezclado.",
    ].join(" ");
  }

  function respuestaSobras(pregunta, contexto) {
    const receta = contexto.receta;
    return [
      "Deja enfriar la comida antes de guardarla, en un recipiente cerrado y en la nevera.",
      "Consume las sobras en 2-3 días y recalienta solo la ración que vayas a comer.",
      receta && /ensalada|lechuga/i.test(receta.titulo)
        ? "En las ensaladas, guarda el aliño aparte y añádelo al servir."
        : "Si lleva patata o pasta, guárdala con un poco de su salsa para que no se seque.",
    ].join(" ");
  }

  function respuestaGeneral(contexto) {
    const receta = contexto.receta;
    if (!receta) {
      return "Puedo ayudarte con sustituciones, tiempos, cantidades, temperatura del fuego o recetas de aprovechamiento. Elige una sugerencia o escribe tu duda.";
    }

    const consejos = contexto.consejos || [];
    const paso = contexto.pasoActual || receta.pasos[0] || {};
    const pasosHechos = contexto.pasosHechos || 0;

    return [
      `Estás cocinando «${receta.titulo}» (${receta.tiempo} min, ${receta.dificultad}, ${receta.porciones} raciones).`,
      paso.titulo
        ? `${
            pasosHechos > 0
              ? `Llevas ${pasosHechos} de ${receta.pasos.length} pasos. Ahora toca`
              : "El primer paso es"
          } «${paso.titulo}»: ${paso.texto}`
        : "",
      contexto.faltanEsenciales && contexto.faltanEsenciales.length > 0
        ? `Ojo: ${
            contexto.faltanEsenciales.length === 1 ? "te falta" : "te faltan"
          } ${enumerar(contexto.faltanEsenciales)}.`
        : "",
      consejos[0] || "Cocina a fuego medio y prueba el punto antes de servir.",
    ]
      .filter(Boolean)
      .join(" ");
  }

  function responderLocal(pregunta, contexto) {
    const q = normalizar(pregunta);

    if (!q) return respuestaGeneral(contexto);
    if (/(sustitu|cambiar|cambio|en vez de|no tengo|sin |alternativa|faltan|falta)/.test(q)) {
      return respuestaSustitucion(pregunta, contexto);
    }
    if (/(seco|seca|sequ|quem|crudo|duro|hecho|punto|fuego|temperatura|pegar|evitar)/.test(q)) {
      return respuestaCoccion(pregunta, contexto);
    }
    if (/(persona|porcion|comensal|racion|adapta|escal|doble|mitad)/.test(q)) {
      return respuestaPorciones(pregunta, contexto);
    }
    if (/(tiempo|prisa|rapido|organiz|orden|adelant|planificar)/.test(q)) {
      return respuestaTiempo(pregunta, contexto);
    }
    if (/(sal|sabor|soso|especia|aliño|acidez|dulce)/.test(q)) {
      return respuestaSabor(pregunta, contexto);
    }
    if (/(sobra|conserv|guardar|nevera|congel)/.test(q)) {
      return respuestaSobras(pregunta, contexto);
    }

    return respuestaGeneral(contexto);
  }

  function responder(pregunta, contexto) {
    const limpia = String(pregunta || "").trim().slice(0, 400);
    return { texto: responderLocal(limpia, contexto) };
  }

  return {
    SUGERENCIAS,
    responder,
  };
})();
