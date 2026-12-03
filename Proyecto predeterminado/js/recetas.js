/* =========================================================
   Recetas de ejemplo — Mise en Casa
   ---------------------------------------------------------
   Tipos de ingrediente:
   - "esencial": sin él, la receta no se puede preparar.
   - "menor":    opcional; si falta, la receta sigue siendo válida.
   - "basico":   sal, aceite, especias... Se asume que están en casa
                 y no se tienen en cuenta para el filtrado.

   Cada paso puede incluir "minutos" para mostrar un temporizador.
   Para añadir una receta, copia un bloque y cambia sus datos.
   Los ingredientes "esencial" y "menor" deben existir en el
   catálogo de la pantalla principal (js/app.js).

   Guía visual:
   - Cada paso referencia una clave de IMAGENES_PASO (imagen), otra
     de VIDEOS_PASO (texto para buscar más vídeos) y otra de
     VIDEO_IDS (vídeo que se reproduce dentro de la app).
   - alternativaUtensilio es opcional y se muestra como aviso
     desplegable cuando el paso usa un utensilio concreto.
   ========================================================= */

const IMAGENES_PASO = {
  cortar:
    "https://images.unsplash.com/photo-1760445529215-6fedada394cd?auto=format&fit=crop&w=640&q=70",
  cortarPatatas:
    "https://images.unsplash.com/photo-1767121947913-a310610e8f2c?auto=format&fit=crop&w=640&q=70",
  cortarPollo:
    "https://images.unsplash.com/photo-1612156542176-87840e140c80?auto=format&fit=crop&w=640&q=70",
  cortarCarne:
    "https://images.unsplash.com/photo-1738574344226-e77868bf3d03?auto=format&fit=crop&w=640&q=70",
  freirPatatas:
    "https://images.unsplash.com/photo-1587741011081-d85296fa2b2b?auto=format&fit=crop&w=640&q=70",
  lavar:
    "https://images.unsplash.com/photo-1578338244251-6258f907691b?auto=format&fit=crop&w=640&q=70",
  sofreir:
    "https://images.unsplash.com/photo-1710235951341-97d07721170b?auto=format&fit=crop&w=640&q=70",
  hervir:
    "https://images.unsplash.com/photo-1602738111450-ca565706aab5?auto=format&fit=crop&w=640&q=70",
  mezclar:
    "https://images.unsplash.com/photo-1540660290370-8aa90e451e8a?auto=format&fit=crop&w=640&q=70",
  batir:
    "https://images.unsplash.com/photo-1771795533816-d2da398b1e9f?auto=format&fit=crop&w=640&q=70",
  cocinarSarten:
    "https://images.unsplash.com/photo-1737625854730-56e11fcaff17?auto=format&fit=crop&w=640&q=70",
  emplatar:
    "https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?auto=format&fit=crop&w=640&q=70",
  tostar:
    "https://images.unsplash.com/photo-1786500324021-6f8e86df3610?auto=format&fit=crop&w=640&q=70",
  rallar:
    "https://images.unsplash.com/photo-1574175679306-4c5f33146b6f?auto=format&fit=crop&w=640&q=70",
  escurrir:
    "https://images.unsplash.com/photo-1567647864659-d40972ebf91f?auto=format&fit=crop&w=640&q=70",
  marinar:
    "https://images.unsplash.com/photo-1642497394469-188b0f4bcae6?auto=format&fit=crop&w=640&q=70",
  estofar:
    "https://images.unsplash.com/photo-1783684539282-cc34b91ed983?auto=format&fit=crop&w=640&q=70",
  plancha:
    "https://images.unsplash.com/photo-1634141614525-23ecd28f531b?auto=format&fit=crop&w=640&q=70",
  fundir:
    "https://images.unsplash.com/photo-1676976198051-47f719bd687e?auto=format&fit=crop&w=640&q=70",
  montar:
    "https://images.unsplash.com/photo-1744036031806-48bd0a7d813e?auto=format&fit=crop&w=640&q=70",
  reposar:
    "https://images.unsplash.com/photo-1675984491214-609854c3ab8d?auto=format&fit=crop&w=640&q=70",
  calentarSarten:
    "https://images.unsplash.com/photo-1653806347022-d40d152ca3a4?auto=format&fit=crop&w=640&q=70",
  cuajar:
    "https://images.unsplash.com/photo-1518476381266-33596bddffc0?auto=format&fit=crop&w=640&q=70",
  cocinarArroz:
    "https://images.unsplash.com/photo-1688940737725-81159e288024?auto=format&fit=crop&w=640&q=70",
};

const VIDEOS_PASO = {
  cortarVerduras: "cómo cortar verduras paso a paso",
  cortarPatatas: "cómo cortar patatas en gajos",
  cortarPollo: "cómo cortar pollo en tiras",
  cortarCarne: "cómo cortar carne para estofado",
  lavarVerduras: "cómo lavar verduras correctamente",
  pocharCebolla: "cómo pochar cebolla paso a paso",
  pocharVerduras: "cómo pochar verduras paso a paso",
  sofreirAjo: "cómo sofreír ajo sin quemarlo",
  sofreirTomate: "cómo sofreír tomate para salsa",
  sofreirVerduras: "cómo sofreír verduras paso a paso",
  dorarPollo: "cómo dorar pollo en la sartén",
  dorarCarne: "cómo dorar carne para guiso",
  freirPatatas: "cómo freír patatas en sartén",
  hervirPasta: "cómo hervir pasta al dente",
  cocinarArroz: "cómo cocinar arroz suelto paso a paso",
  cocinarSarten: "cómo cocinar en sartén paso a paso",
  cocinarTapado: "cómo cocinar patatas tapadas en sartén",
  cuajarHuevos: "cómo hacer huevos revueltos cremosos",
  cuajarTortilla: "cómo cuajar una tortilla de patatas",
  batirHuevos: "cómo batir huevos paso a paso",
  calentarSarten: "cómo calentar una sartén correctamente",
  calentarPlancha: "cómo calentar una plancha para pollo",
  marinarPollo: "cómo marinar pollo con limón",
  planchaPollo: "cómo hacer pollo a la plancha jugoso",
  tostarPan: "cómo tostar pan en la sartén",
  rallarTomate: "cómo rallar tomate para pan con tomate",
  frotarAjo: "cómo frotar ajo en pan con tomate",
  montarSandwich: "cómo montar un sándwich de pollo y queso",
  montarTostada: "cómo montar pan con tomate",
  montarEnsalada: "cómo montar una ensalada",
  fundirQueso: "cómo fundir queso en la sartén",
  estofarCarne: "cómo hacer un estofado de carne paso a paso",
  reposarCarne: "por qué reposar la carne antes de cortarla",
  reposarTortilla: "cómo reposar la tortilla de patatas",
  reposarArroz: "cómo dejar reposar el arroz",
  reposarEnsalada: "cuánto tiempo dejar reposar una ensalada",
  escurrirPasta: "cómo escurrir la pasta correctamente",
  escurrirPatatas: "cómo escurrir patatas fritas",
  aliñarEnsalada: "cómo aliñar una ensalada",
  mezclarPasta: "cómo mezclar pasta con salsa",
  mezclarAtun: "cómo mezclar atún con tomate",
  mezclarArroz: "cómo mezclar arroz con sofrito",
  mezclarEnsalada: "cómo mezclar una ensalada",
  saltearVerduras: "cómo saltear verduras al dente",
  cocinarPolloPlancha: "cómo cocinar pollo a la plancha",
  servirPlato: "cómo emplatar un plato paso a paso",
};

/* Vídeos de YouTube que se incrustan en el Modo Cocina.
   Cada clave se corresponde con la misma clave de VIDEOS_PASO.
   Se usa el dominio youtube-nocookie.com, que sí permite la
   reproducción incrustada. Si cambias un vídeo, revisa que exista. */
const VIDEO_IDS = {
  cortarVerduras: "11-3xI_Pcok",
  cortarPatatas: "FjJEfJ0LFQg",
  cortarPollo: "LG4v81kMPcM",
  cortarCarne: "ynF3lb8oA6o",
  lavarVerduras: "kUmKCsDIa8s",
  pocharCebolla: "H2AK3_EgUw4",
  pocharVerduras: "IxWoe3XIpb0",
  sofreirAjo: "xn931-F2n1U",
  sofreirTomate: "KP5qYuTntaU",
  sofreirVerduras: "icu7dzrfyA0",
  dorarPollo: "0fUvgZrSLp8",
  dorarCarne: "SVOCUlFiNFc",
  freirPatatas: "YgBR7OzTNNk",
  hervirPasta: "niyJjWx0t9M",
  cocinarArroz: "yWgVgdzypFU",
  cocinarSarten: "s6aAl4Uc0cM",
  cocinarTapado: "VIuIqJad0OM",
  cuajarHuevos: "Ec_WJD3Vp58",
  cuajarTortilla: "Np825lojK1o",
  batirHuevos: "kNI96W7NNuA",
  calentarSarten: "1hmOuEmYjP0",
  calentarPlancha: "GW85tlp5lUE",
  marinarPollo: "D6qINDCtpHo",
  planchaPollo: "qoRiz92rfjE",
  tostarPan: "7I-DeQTTu4o",
  rallarTomate: "4wGg03FR6ts",
  frotarAjo: "89RvUpexJDc",
  montarSandwich: "ZKhPFBOAzsw",
  montarTostada: "87tiovkK4m4",
  montarEnsalada: "k55D8BLOwGg",
  fundirQueso: "K3cyuqWXXqA",
  estofarCarne: "VanAZsDg0pE",
  reposarCarne: "ecOSjmUX3MA",
  reposarTortilla: "EjsNRUFgwEo",
  reposarArroz: "zNJDSV7RWGM",
  reposarEnsalada: "adYxZcVgqgo",
  escurrirPasta: "Z1bffA1E_FI",
  escurrirPatatas: "lnmiTifIHgs",
  aliñarEnsalada: "rjMlR_feZV0",
  mezclarPasta: "xriTqxOAHcg",
  mezclarAtun: "ZiU6osX4wSY",
  mezclarArroz: "CACQf1cYnxU",
  mezclarEnsalada: "qojd4Xhmeos",
  saltearVerduras: "bDdX7Q1YzIc",
  cocinarPolloPlancha: "qCfq43nfVt0",
  servirPlato: "9t0TpLgc-Yc",
};

const RECETAS_BASE = [
  {
    id: "tortilla-patatas",
    titulo: "Tortilla de patatas y huevo",
    descripcion:
      "Jugosa por dentro y dorada por fuera. La cena de siempre que nunca falla.",
    imagen:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    tiempo: 30,
    porciones: 4,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Huevo", tipo: "esencial" },
      { nombre: "Patata", tipo: "esencial" },
      { nombre: "Cebolla", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Prepara las patatas",
        texto:
          "Pela las patatas, córtalas en rodajas finas y pica también la cebolla.",
        imagen: "cortarPatatas",
        video: "cortarPatatas"
      },
      {
        titulo: "Pocha la cebolla",
        texto:
          "Calienta un buen chorro de aceite y pocha la cebolla a fuego medio hasta que esté transparente.",
        minutos: 8,
        imagen: "sofreir",
        video: "pocharCebolla"
      },
      {
        titulo: "Cocina las patatas",
        texto:
          "Añade las patatas y una pizca de sal. Cocina a fuego suave, removiendo de vez en cuando.",
        minutos: 15,
        imagen: "cocinarSarten",
        video: "cocinarSarten",
        alternativaUtensilio: {
          titulo: "¿Sin sartén amplia?",
          texto:
            "Usa la sartén más grande que tengas y cocina en dos tandas. Así todo se dora en lugar de cocerse.",
        }
      },
      {
        titulo: "Cuaja la tortilla",
        texto:
          "Bate los huevos, mezcla con las patatas y cuaja la tortilla por ambos lados.",
        minutos: 5,
        imagen: "cuajar",
        video: "cuajarTortilla"
      },
      {
        titulo: "Reposa y sirve",
        texto:
          "Deja reposar unos minutos antes de servir para que tome cuerpo.",
        minutos: 2,
        imagen: "emplatar",
        video: "reposarTortilla"
      },
    ],
  },
  {
    id: "pollo-ajillo",
    titulo: "Pollo al ajillo con papas",
    descripcion:
      "Pollo dorado con un toque de ajo y papas crujientes. Sencillo y lleno de sabor.",
    imagen:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80",
    tiempo: 40,
    porciones: 4,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Pollo", tipo: "esencial" },
      { nombre: "Patata", tipo: "esencial" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Prepara el pollo y las papas",
        texto:
          "Corta el pollo en trozos y las patatas en gajos. Sazona todo con sal y pimienta.",
        imagen: "cortarPollo",
        video: "cortarPollo"
      },
      {
        titulo: "Dora el pollo",
        texto:
          "Calienta aceite en una sartén amplia y dora el pollo por todos lados.",
        minutos: 10,
        imagen: "plancha",
        video: "dorarPollo",
        alternativaUtensilio: {
          titulo: "¿Sin sartén amplia?",
          texto:
            "Usa la sartén más grande que tengas y dora el pollo en dos tandas para que se cocine de forma uniforme.",
        }
      },
      {
        titulo: "Añade el ajo",
        texto:
          "Incorpora el ajo laminado y remueve para que perfume el aceite sin quemarse.",
        minutos: 2,
        imagen: "sofreir",
        video: "sofreirAjo"
      },
      {
        titulo: "Cocina las papas",
        texto:
          "Añade las patatas y un poco de agua. Cocina tapado a fuego medio hasta que estén tiernas.",
        minutos: 15,
        imagen: "cocinarSarten",
        video: "cocinarTapado"
      },
      {
        titulo: "Comprueba y sirve",
        texto:
          "Pincha una patata para comprobar el punto. Ajusta de sal y sirve caliente.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "ensalada-fresca",
    titulo: "Ensalada fresca",
    descripcion:
      "Crujiente, colorida y lista en un momento. Perfecta para un almuerzo ligero.",
    imagen:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    tiempo: 15,
    porciones: 2,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Tomate", tipo: "esencial" },
      { nombre: "Lechuga", tipo: "esencial" },
      { nombre: "Queso", tipo: "menor" },
      { nombre: "Cebolla", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Vinagre", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Lava y corta",
        texto:
          "Lava la lechuga, escúrrela bien y corta el tomate en gajos.",
        imagen: "lavar",
        video: "lavarVerduras",
        alternativaUtensilio: {
          titulo: "¿Sin colador?",
          texto:
            "Escurre la lechuga en un escurridor de verduras. Si no tienes, sécala con un paño limpio o con papel absorbente.",
        }
      },
      {
        titulo: "Prepara el aliño",
        texto:
          "Mezcla en un bol pequeño el aceite, el vinagre y una pizca de sal.",
        imagen: "mezclar",
        video: "aliñarEnsalada"
      },
      {
        titulo: "Añade los extras",
        texto:
          "Incorpora la cebolla y el queso al gusto. Si te apetece, añade unas hojas de albahaca.",
        imagen: "montar",
        video: "montarEnsalada"
      },
      {
        titulo: "Deja reposar",
        texto:
          "Deja reposar la ensalada para que se integren bien todos los sabores.",
        minutos: 5,
        imagen: "mezclar",
        video: "reposarEnsalada"
      },
      {
        titulo: "Sirve",
        texto: "Remueve suavemente y sirve la ensalada bien fría.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "pasta-tomate",
    titulo: "Pasta al tomate con queso",
    descripcion:
      "Pasta con tomate y queso fundido, el clásico que siempre apetece.",
    imagen:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
    tiempo: 25,
    porciones: 2,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Pasta", tipo: "esencial" },
      { nombre: "Tomate", tipo: "esencial" },
      { nombre: "Queso", tipo: "menor" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Hierve la pasta",
        texto:
          "Pon agua a hervir con sal y cocina la pasta hasta que esté al dente.",
        minutos: 10,
        imagen: "hervir",
        video: "hervirPasta"
      },
      {
        titulo: "Prepara el tomate",
        texto:
          "Mientras tanto, sofríe el ajo picado y añade el tomate troceado con una pizca de sal.",
        minutos: 5,
        imagen: "sofreir",
        video: "sofreirTomate"
      },
      {
        titulo: "Junta la pasta",
        texto:
          "Escurre la pasta y mézclala con la salsa, reservando un poco del agua de cocción.",
        imagen: "mezclar",
        video: "escurrirPasta",
        alternativaUtensilio: {
          titulo: "¿Sin colador?",
          texto:
            "Escurre la pasta con la tapa de la olla ligeramente abierta o con una espumadera, reservando un vaso del agua de cocción.",
        }
      },
      {
        titulo: "Funde el queso",
        texto:
          "Añade el queso y remueve a fuego suave hasta que se funda.",
        minutos: 2,
        imagen: "fundir",
        video: "fundirQueso"
      },
      {
        titulo: "Sirve",
        texto: "Sirve caliente con un poco de pimienta recién molida.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "arroz-verduras",
    titulo: "Arroz salteado con verduras",
    descripcion:
      "Arroz suelto con verduras salteadas y un aroma a ajo irresistible.",
    imagen:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    tiempo: 30,
    porciones: 3,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Arroz", tipo: "esencial" },
      { nombre: "Zanahoria", tipo: "esencial" },
      { nombre: "Pimiento", tipo: "esencial" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Caldo", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Sofríe las verduras",
        texto:
          "Calienta aceite y sofríe la zanahoria y el pimiento cortados en dados.",
        minutos: 6,
        imagen: "sofreir",
        video: "sofreirVerduras",
        alternativaUtensilio: {
          titulo: "¿Sin sartén amplia?",
          texto:
            "Usa la sartén más grande que tengas para que el arroz quede en una capa fina y se cocine por igual.",
        }
      },
      {
        titulo: "Añade el arroz",
        texto:
          "Incorpora el arroz y el ajo picado. Remueve para que se impregne del aceite.",
        minutos: 2,
        imagen: "mezclar",
        video: "mezclarArroz"
      },
      {
        titulo: "Cocina con caldo",
        texto:
          "Añade el caldo caliente y cocina a fuego medio sin remover demasiado.",
        minutos: 18,
        imagen: "cocinarArroz",
        video: "cocinarArroz"
      },
      {
        titulo: "Deja reposar",
        texto:
          "Tapa la sartén y deja reposar fuera del fuego para que termine de hacerse.",
        minutos: 5,
        imagen: "cocinarArroz",
        video: "reposarArroz"
      },
      {
        titulo: "Sirve",
        texto: "Suelta el arroz con un tenedor y sirve recién hecho.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "sandwich-pollo",
    titulo: "Sándwich caliente de pollo y queso",
    descripcion:
      "Pan tostado, pollo jugoso y queso derretido. El capricho de mediodía.",
    imagen:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    tiempo: 10,
    porciones: 1,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Pan", tipo: "esencial" },
      { nombre: "Pollo", tipo: "esencial" },
      { nombre: "Queso", tipo: "esencial" },
      { nombre: "Tomate", tipo: "menor" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Prepara el relleno",
        texto: "Corta el pollo y el tomate en láminas finas.",
        imagen: "cortarPollo",
        video: "cortarPollo"
      },
      {
        titulo: "Tuesta el pan",
        texto: "Tuesta las rebanadas de pan hasta que estén doradas.",
        minutos: 2,
        imagen: "tostar",
        video: "tostarPan",
        alternativaUtensilio: {
          titulo: "¿Sin tostadora?",
          texto:
            "Tuesta el pan en una sartén seca a fuego medio, dándole la vuelta cuando esté dorado.",
        }
      },
      {
        titulo: "Monta el sándwich",
        texto:
          "Coloca el pollo, el queso y el tomate entre las dos rebanadas de pan.",
        imagen: "montar",
        video: "montarSandwich"
      },
      {
        titulo: "Funde el queso",
        texto:
          "Calienta el sándwich en una sartén o plancha a fuego medio, presionando ligeramente.",
        minutos: 3,
        imagen: "fundir",
        video: "fundirQueso",
        alternativaUtensilio: {
          titulo: "¿Sin plancha?",
          texto:
            "Usa una sartén normal a fuego medio y presiona el sándwich con una espátula para que el queso se funda.",
        }
      },
      {
        titulo: "Sirve",
        texto: "Corta por la mitad y sirve mientras el queso esté fundido.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "revuelto-verduras",
    titulo: "Revuelto de huevo con verduras",
    descripcion:
      "Huevos cremosos con verduras pochadas. Listo antes de que te des cuenta.",
    imagen:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80",
    tiempo: 15,
    porciones: 2,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Huevo", tipo: "esencial" },
      { nombre: "Pimiento", tipo: "menor" },
      { nombre: "Cebolla", tipo: "menor" },
      { nombre: "Queso", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Pocha las verduras",
        texto:
          "Calienta aceite y pocha la cebolla y el pimiento hasta que estén tiernos.",
        minutos: 6,
        imagen: "sofreir",
        video: "pocharVerduras"
      },
      {
        titulo: "Bate los huevos",
        texto:
          "Bate los huevos con una pizca de sal hasta que estén espumosos.",
        imagen: "batir",
        video: "batirHuevos",
        alternativaUtensilio: {
          titulo: "¿Sin batidora?",
          texto:
            "Bate con un tenedor o unas varillas manuales. También puedes agitar los huevos dentro de un frasco limpio con tapa.",
        }
      },
      {
        titulo: "Cuaja el revuelto",
        texto:
          "Añade los huevos a la sartén y remueve suavemente a fuego bajo.",
        minutos: 4,
        imagen: "cuajar",
        video: "cuajarHuevos"
      },
      {
        titulo: "Añade el queso",
        texto:
          "Incorpora el queso y retira del fuego cuando el revuelto esté cremoso.",
        imagen: "fundir",
        video: "fundirQueso"
      },
      {
        titulo: "Sirve",
        texto: "Sirve inmediatamente con un poco de pimienta.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  /* ---------- Recetas de 1 ingrediente esencial ---------- */
  {
    id: "huevos-revueltos-cremosos",
    titulo: "Huevos revueltos cremosos",
    descripcion:
      "Sedosos y jugosos, listos en cinco minutos. El desayuno más simple también puede ser el mejor.",
    imagen:
      "https://images.unsplash.com/photo-1687630433865-f86f07be989a?auto=format&fit=crop&w=900&q=80",
    tiempo: 8,
    porciones: 2,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Huevo", tipo: "esencial" },
      { nombre: "Leche", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Bate los huevos",
        texto:
          "Casca los huevos en un bol, añade un chorrito de leche y una pizca de sal. Bate con un tenedor hasta integrar.",
        imagen: "batir",
        video: "batirHuevos",
        alternativaUtensilio: {
          titulo: "¿Sin batidora?",
          texto:
            "Un tenedor o unas varillas manuales bastan. Agita los huevos dentro de un frasco limpio con tapa si quieres una mezcla más aireada.",
        }
      },
      {
        titulo: "Calienta la sartén",
        texto:
          "Pon una sartén antiadherente a fuego bajo con un poco de aceite.",
        imagen: "calentarSarten",
        video: "calentarSarten",
        alternativaUtensilio: {
          titulo: "¿Sin sartén antiadherente?",
          texto:
            "Usa una sartén normal a fuego bajo con un poco más de aceite y remueve sin parar para que el huevo no se pegue.",
        }
      },
      {
        titulo: "Cuaja despacio",
        texto:
          "Vierte los huevos y remueve con una espátula sin parar. Retíralos cuando todavía estén algo líquidos.",
        minutos: 4,
        imagen: "cuajar",
        video: "cuajarHuevos"
      },
      {
        titulo: "Ajusta y sirve",
        texto:
          "Apaga el fuego, termina de cuajar con el calor residual y sirve con pimienta.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "patatas-rusticas",
    titulo: "Patatas rústicas al sartén",
    descripcion:
      "Doradas por fuera y tiernas por dentro, con ajo y romero. Un acompañamiento que se come solo.",
    imagen:
      "https://images.unsplash.com/photo-1623238913973-21e45cced554?auto=format&fit=crop&w=900&q=80",
    tiempo: 25,
    porciones: 3,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Patata", tipo: "esencial" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
      { nombre: "Romero", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Corta las patatas",
        texto:
          "Lava las patatas y córtalas en gajos sin pelarlas. Sécalas bien con un paño.",
        imagen: "cortarPatatas",
        video: "cortarPatatas"
      },
      {
        titulo: "Calienta el aceite",
        texto:
          "Calienta abundante aceite en una sartén amplia a fuego medio-alto.",
        imagen: "calentarSarten",
        video: "calentarSarten",
        alternativaUtensilio: {
          titulo: "¿Sin sartén amplia?",
          texto:
            "Usa la sartén más grande que tengas y fríe las patatas en dos tandas para que queden crujientes.",
        }
      },
      {
        titulo: "Dora las patatas",
        texto:
          "Añade las patatas en una sola capa y cocínalas hasta que estén doradas y tiernas, dándoles la vuelta de vez en cuando.",
        minutos: 15,
        imagen: "freirPatatas",
        video: "freirPatatas"
      },
      {
        titulo: "Añade el ajo",
        texto:
          "Incorpora el ajo laminado y el romero. Remueve para que se dore sin quemarse.",
        minutos: 2,
        imagen: "sofreir",
        video: "sofreirAjo"
      },
      {
        titulo: "Escurre y sirve",
        texto:
          "Retira las patatas, escúrrelas sobre papel absorbente y sazona con sal y pimienta.",
        imagen: "escurrir",
        video: "escurrirPatatas",
        alternativaUtensilio: {
          titulo: "¿Sin colador?",
          texto:
            "Saca las patatas con una espumadera y déjalas sobre papel absorbente. También puedes usar un escurridor de verduras.",
        }
      },
    ],
  },
  {
    id: "pollo-plancha",
    titulo: "Pollo a la plancha con limón",
    descripcion:
      "Pechugas jugosas, doradas por fuera y con un toque de limón. La cena completa más rápida.",
    imagen:
      "https://images.unsplash.com/photo-1762631934518-f75e233413ca?auto=format&fit=crop&w=900&q=80",
    tiempo: 20,
    porciones: 2,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Pollo", tipo: "esencial" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
      { nombre: "Limón", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Prepara el pollo",
        texto:
          "Saca las pechugas de la nevera unos minutos antes y córtalas a lo largo para que queden finas. Sazona con sal y pimienta.",
        imagen: "cortarPollo",
        video: "cortarPollo"
      },
      {
        titulo: "Marina con limón",
        texto:
          "Mezcla un chorrito de aceite, el ajo picado y el zumo de medio limón. Unta el pollo y déjalo reposar.",
        minutos: 5,
        imagen: "marinar",
        video: "marinarPollo"
      },
      {
        titulo: "Calienta la plancha",
        texto:
          "Pon una plancha o sartén bien caliente con un poco de aceite.",
        imagen: "plancha",
        video: "calentarPlancha",
        alternativaUtensilio: {
          titulo: "¿Sin plancha?",
          texto:
            "Una sartén o parrilla bien caliente hace el mismo trabajo. Dora el pollo sin moverlo para que se marque.",
        }
      },
      {
        titulo: "Cocina el pollo",
        texto:
          "Haz el pollo a fuego medio-alto sin moverlo para que se dore. Dale la vuelta y cocina el otro lado.",
        minutos: 8,
        imagen: "plancha",
        video: "cocinarPolloPlancha"
      },
      {
        titulo: "Reposa y sirve",
        texto:
          "Deja reposar la carne un par de minutos, córtala en tiras y sírvela con unas gotas de limón.",
        minutos: 2,
        imagen: "reposar",
        video: "reposarCarne"
      },
    ],
  },
  /* ---------- Recetas de 2 ingredientes esenciales ---------- */
  {
    id: "huevos-revueltos-queso",
    titulo: "Huevos revueltos con queso",
    descripcion:
      "Cremosos, con queso fundido y un punto de pimienta. Un desayuno o cena de cinco minutos.",
    imagen:
      "https://images.unsplash.com/photo-1783176217634-1d76b8ed3d6c?auto=format&fit=crop&w=900&q=80",
    tiempo: 10,
    porciones: 2,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Huevo", tipo: "esencial" },
      { nombre: "Queso", tipo: "esencial" },
      { nombre: "Leche", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Prepara la mezcla",
        texto:
          "Bate los huevos con un chorrito de leche y una pizca de sal.",
        imagen: "batir",
        video: "batirHuevos",
        alternativaUtensilio: {
          titulo: "¿Sin batidora?",
          texto:
            "Bate los huevos con un tenedor o unas varillas manuales. Un frasco limpio con tapa también sirve para agitarlos.",
        }
      },
      {
        titulo: "Calienta la sartén",
        texto:
          "Calienta una sartén antiadherente con un poco de aceite a fuego bajo.",
        imagen: "calentarSarten",
        video: "calentarSarten",
        alternativaUtensilio: {
          titulo: "¿Sin sartén antiadherente?",
          texto:
            "Usa una sartén normal a fuego bajo con un poco más de aceite y remueve sin parar para evitar que se pegue.",
        }
      },
      {
        titulo: "Cuaja los huevos",
        texto:
          "Vierte los huevos y remueve despacio con una espátula hasta que empiecen a cuajar.",
        minutos: 3,
        imagen: "cuajar",
        video: "cuajarHuevos"
      },
      {
        titulo: "Funde el queso",
        texto:
          "Añade el queso troceado y sigue removiendo hasta que se funda y el revuelto quede cremoso.",
        minutos: 2,
        imagen: "fundir",
        video: "fundirQueso"
      },
      {
        titulo: "Sirve",
        texto: "Retira del fuego, añade pimienta y sirve inmediatamente.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "pan-con-tomate",
    titulo: "Pan con tomate",
    descripcion:
      "Pan crujiente, tomate fresco y un buen aceite. La merienda perfecta con solo dos ingredientes.",
    imagen:
      "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=80",
    tiempo: 10,
    porciones: 2,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Pan", tipo: "esencial" },
      { nombre: "Tomate", tipo: "esencial" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Tuesta el pan",
        texto:
          "Corta el pan en rebanadas y tuéstalo hasta que esté crujiente.",
        minutos: 2,
        imagen: "tostar",
        video: "tostarPan",
        alternativaUtensilio: {
          titulo: "¿Sin tostadora?",
          texto:
            "Tuesta el pan en una sartén seca a fuego medio, dándole la vuelta cuando esté dorado.",
        }
      },
      {
        titulo: "Prepara el tomate",
        texto:
          "Ralla el tomate maduro y sazónalo con una pizca de sal.",
        imagen: "rallar",
        video: "rallarTomate",
        alternativaUtensilio: {
          titulo: "¿Sin rallador?",
          texto:
            "Corta el tomate por la mitad y frótalo directamente sobre el pan. También puedes triturarlo con un tenedor.",
        }
      },
      {
        titulo: "Frota el ajo",
        texto:
          "Frota suavemente un diente de ajo cortado sobre el pan todavía caliente.",
        imagen: "cortar",
        video: "frotarAjo"
      },
      {
        titulo: "Monta las tostadas",
        texto:
          "Reparte el tomate rallado sobre el pan y termina con un hilo de aceite de oliva.",
        imagen: "montar",
        video: "montarTostada"
      },
      {
        titulo: "Sirve",
        texto: "Sirve al momento, mientras el pan siga crujiente.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "pasta-atun",
    titulo: "Pasta cremosa con atún",
    descripcion:
      "Una salsa rápida de tomate y atún que se hace mientras hierve la pasta. Cena de despensa en 20 minutos.",
    imagen:
      "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=80",
    tiempo: 20,
    porciones: 2,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Pasta", tipo: "esencial" },
      { nombre: "Atún", tipo: "esencial" },
      { nombre: "Tomate", tipo: "menor" },
      { nombre: "Queso", tipo: "menor" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Hierve la pasta",
        texto:
          "Pon agua a hervir con sal y cocina la pasta hasta que esté al dente.",
        minutos: 10,
        imagen: "hervir",
        video: "hervirPasta"
      },
      {
        titulo: "Prepara la salsa",
        texto:
          "Sofríe el ajo picado, añade el tomate troceado y cocina hasta que se reduzca.",
        minutos: 5,
        imagen: "sofreir",
        video: "sofreirTomate"
      },
      {
        titulo: "Añade el atún",
        texto:
          "Escurre el atún y añádelo a la salsa. Remueve y ajusta de sal.",
        minutos: 2,
        imagen: "mezclar",
        video: "mezclarAtun"
      },
      {
        titulo: "Junta la pasta",
        texto:
          "Escurre la pasta reservando un poco del agua de cocción y mézclala con la salsa.",
        imagen: "escurrir",
        video: "escurrirPasta",
        alternativaUtensilio: {
          titulo: "¿Sin colador?",
          texto:
            "Escurre la pasta con la tapa de la olla ligeramente abierta o con una espumadera, reservando un poco del agua de cocción.",
        }
      },
      {
        titulo: "Termina con queso",
        texto:
          "Sirve con un poco de queso por encima y pimienta al gusto.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "arroz-frijoles",
    titulo: "Arroz con frijoles",
    descripcion:
      "Arroz suelto y frijoles cremosos en un guiso sencillo y lleno. Comida completa con dos ingredientes.",
    imagen:
      "https://images.unsplash.com/photo-1762631383378-115f2d4cbe07?auto=format&fit=crop&w=900&q=80",
    tiempo: 30,
    porciones: 3,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Arroz", tipo: "esencial" },
      { nombre: "Frijoles", tipo: "esencial" },
      { nombre: "Pimiento", tipo: "menor" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Caldo", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Sofríe el aromático",
        texto:
          "Calienta aceite y sofríe el ajo y el pimiento picados hasta que estén tiernos.",
        minutos: 4,
        imagen: "sofreir",
        video: "sofreirVerduras",
        alternativaUtensilio: {
          titulo: "¿Sin sartén amplia?",
          texto:
            "Usa la sartén más grande que tengas para que el sofrito y el arroz queden bien repartidos.",
        }
      },
      {
        titulo: "Añade los frijoles",
        texto:
          "Incorpora los frijoles escurridos y remueve para que tomen el sabor del sofrito.",
        minutos: 3,
        imagen: "mezclar",
        video: "mezclarArroz"
      },
      {
        titulo: "Cocina el arroz",
        texto:
          "Añade el arroz, remueve y vierte el caldo caliente. Cocina a fuego medio sin remover.",
        minutos: 16,
        imagen: "cocinarArroz",
        video: "cocinarArroz"
      },
      {
        titulo: "Deja reposar",
        texto:
          "Tapa y deja reposar fuera del fuego para que el arroz termine de hacerse.",
        minutos: 5,
        imagen: "cocinarArroz",
        video: "reposarArroz"
      },
      {
        titulo: "Sirve",
        texto: "Suelta el arroz con un tenedor y sirve caliente.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  /* ---------- Recetas de 3 ingredientes esenciales ---------- */
  {
    id: "arroz-pollo",
    titulo: "Arroz con pollo y pimiento",
    descripcion:
      "Pollo dorado y arroz con verduras en una sola sartén. Un plato completo que gusta a todos.",
    imagen:
      "https://images.unsplash.com/photo-1772693471187-6e7d364f99ee?auto=format&fit=crop&w=900&q=80",
    tiempo: 35,
    porciones: 4,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Pollo", tipo: "esencial" },
      { nombre: "Arroz", tipo: "esencial" },
      { nombre: "Pimiento", tipo: "esencial" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Caldo", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Dora el pollo",
        texto:
          "Sazona el pollo y dóralo en una sartén amplia con un poco de aceite.",
        minutos: 8,
        imagen: "plancha",
        video: "dorarPollo",
        alternativaUtensilio: {
          titulo: "¿Sin sartén amplia?",
          texto:
            "Usa la sartén más grande que tengas o una cacerola baja para que el arroz quede en una capa fina.",
        }
      },
      {
        titulo: "Pocha las verduras",
        texto:
          "Retira el pollo y sofríe el pimiento y el ajo en la misma sartén.",
        minutos: 4,
        imagen: "sofreir",
        video: "pocharVerduras"
      },
      {
        titulo: "Añade el arroz",
        texto:
          "Incorpora el arroz y remueve para mezclarlo bien con el sofrito.",
        minutos: 2,
        imagen: "mezclar",
        video: "mezclarArroz"
      },
      {
        titulo: "Cocina con caldo",
        texto:
          "Vuelve a poner el pollo, añade el caldo caliente y cocina a fuego medio.",
        minutos: 18,
        imagen: "cocinarArroz",
        video: "cocinarArroz"
      },
      {
        titulo: "Reposa y sirve",
        texto:
          "Tapa, deja reposar unos minutos y sirve directamente de la sartén.",
        minutos: 5,
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "pollo-brocoli-pimiento",
    titulo: "Pollo salteado con brócoli y pimiento",
    descripcion:
      "Pollo dorado y verduras al dente en una sartén. Rápido, colorido y lleno de sabor.",
    imagen:
      "https://images.unsplash.com/photo-1633030175953-ac5a41b7353c?auto=format&fit=crop&w=900&q=80",
    tiempo: 25,
    porciones: 3,
    dificultad: "Fácil",
    ingredientes: [
      { nombre: "Pollo", tipo: "esencial" },
      { nombre: "Brócoli", tipo: "esencial" },
      { nombre: "Pimiento", tipo: "esencial" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Prepara los ingredientes",
        texto:
          "Corta el pollo en tiras, el brócoli en ramilletes pequeños y el pimiento en tiras.",
        imagen: "cortarPollo",
        video: "cortarPollo"
      },
      {
        titulo: "Dora el pollo",
        texto:
          "Calienta aceite en una sartén o wok y dora el pollo a fuego alto hasta que esté hecho.",
        minutos: 6,
        imagen: "plancha",
        video: "dorarPollo",
        alternativaUtensilio: {
          titulo: "¿Sin wok?",
          texto:
            "Usa una sartén amplia a fuego alto y saltea en tandas para que las verduras queden al dente.",
        }
      },
      {
        titulo: "Añade las verduras",
        texto:
          "Incorpora el brócoli, el pimiento y el ajo. Saltea sin parar para que queden al dente.",
        minutos: 5,
        imagen: "sofreir",
        video: "saltearVerduras"
      },
      {
        titulo: "Ajusta el punto",
        texto:
          "Añade un chorrito de agua, tapa un minuto y comprueba que el brócoli esté tierno.",
        minutos: 2,
        imagen: "cocinarSarten",
        video: "cocinarSarten"
      },
      {
        titulo: "Sirve",
        texto: "Sazona con sal y pimienta, y sirve muy caliente.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "estofado-carne-patatas",
    titulo: "Estofado de carne con patatas y zanahoria",
    descripcion:
      "Carne tierna y verduras en una salsa profunda. El guiso de cuchara de toda la vida.",
    imagen:
      "https://images.unsplash.com/photo-1445979323117-80453f573b71?auto=format&fit=crop&w=900&q=80",
    tiempo: 75,
    porciones: 4,
    dificultad: "Media",
    ingredientes: [
      { nombre: "Carne", tipo: "esencial" },
      { nombre: "Patata", tipo: "esencial" },
      { nombre: "Zanahoria", tipo: "esencial" },
      { nombre: "Cebolla", tipo: "menor" },
      { nombre: "Ajo", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
      { nombre: "Pimienta", tipo: "basico" },
      { nombre: "Caldo", tipo: "basico" },
      { nombre: "Laurel", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Prepara la carne",
        texto:
          "Corta la carne en trozos, sazona con sal y pimienta y déjala atemperar.",
        imagen: "cortarCarne",
        video: "cortarCarne"
      },
      {
        titulo: "Dora la carne",
        texto:
          "Calienta aceite en una olla y dora la carne por todos lados.",
        minutos: 8,
        imagen: "plancha",
        video: "dorarCarne"
      },
      {
        titulo: "Pocha las verduras",
        texto:
          "Añade la cebolla, el ajo, la zanahoria y el laurel. Rehoga hasta que todo tome color.",
        minutos: 6,
        imagen: "sofreir",
        video: "pocharVerduras"
      },
      {
        titulo: "Estofa a fuego lento",
        texto:
          "Cubre con caldo, añade las patatas y cocina tapado a fuego bajo hasta que la carne esté tierna.",
        minutos: 45,
        imagen: "estofar",
        video: "estofarCarne",
        alternativaUtensilio: {
          titulo: "¿Sin olla?",
          texto:
            "Usa una cacerola honda o una sartén profunda con tapa. Mantén el fuego bajo y añade caldo si se seca.",
        }
      },
      {
        titulo: "Ajusta y sirve",
        texto:
          "Comprueba el punto de sal y sirve el estofado bien caliente.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  {
    id: "ensalada-atun-tomate",
    titulo: "Ensalada de atún, tomate y lechuga",
    descripcion:
      "Fresca, ligera y con el atún como protagonista. Una comida completa que se monta en cinco minutos.",
    imagen:
      "https://images.unsplash.com/photo-1768326119231-bf064c1b8fdf?auto=format&fit=crop&w=900&q=80",
    tiempo: 10,
    porciones: 2,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Atún", tipo: "esencial" },
      { nombre: "Tomate", tipo: "esencial" },
      { nombre: "Lechuga", tipo: "esencial" },
      { nombre: "Cebolla", tipo: "menor" },
      { nombre: "Aceite de oliva", tipo: "basico" },
      { nombre: "Vinagre", tipo: "basico" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Lava y escurre",
        texto:
          "Lava la lechuga y el tomate. Escurre bien y corta el tomate en gajos.",
        imagen: "lavar",
        video: "lavarVerduras",
        alternativaUtensilio: {
          titulo: "¿Sin colador?",
          texto:
            "Escurre la lechuga en un escurridor de verduras o sécala con un paño limpio. El tomate puedes dejarlo sobre papel absorbente.",
        }
      },
      {
        titulo: "Prepara el aliño",
        texto:
          "Mezcla el aceite, el vinagre y una pizca de sal en un bol pequeño.",
        imagen: "mezclar",
        video: "aliñarEnsalada"
      },
      {
        titulo: "Monta la ensalada",
        texto:
          "Coloca la lechuga, el tomate y el atún escurrido. Añade cebolla al gusto.",
        imagen: "montar",
        video: "montarEnsalada"
      },
      {
        titulo: "Aliña",
        texto: "Riega con el aliño y mezcla suavemente.",
        imagen: "mezclar",
        video: "mezclarEnsalada"
      },
      {
        titulo: "Sirve",
        texto:
          "Sirve al momento para que la lechuga no se ablande.",
        imagen: "emplatar",
        video: "servirPlato"
      },
    ],
  },
  /* ---------- Receta de un solo paso ---------- */
  {
    id: "huevo-cocido",
    titulo: "Huevo cocido en su punto",
    descripcion:
      "El básico más socorrido: un huevo cocido en su punto para una tostada, una ensalada o un tentempié.",
    imagen:
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=900&q=80",
    tiempo: 10,
    porciones: 1,
    dificultad: "Muy fácil",
    ingredientes: [
      { nombre: "Huevo", tipo: "esencial" },
      { nombre: "Sal", tipo: "basico" },
    ],
    pasos: [
      {
        titulo: "Cuece el huevo",
        texto:
          "Pon el huevo en un cazo con agua fría, llévalo a ebullición y cuécelo 9 minutos. Pásalo a un bol con agua y hielo, pélalo y sírvelo con una pizca de sal.",
        minutos: 9,
        imagen: "hervir"
      },
    ],
  },
];
