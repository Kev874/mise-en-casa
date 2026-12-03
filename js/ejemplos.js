/* =========================================================
   Ejemplos dinámicos — Mise en Casa
   ---------------------------------------------------------
   Combinaciones listas para probar la app sin tener que
   seleccionar ingredientes a mano. Cada ejemplo se carga
   como una selección normal y abre las recetas al momento.

   Para añadir uno nuevo, copia un bloque y usa nombres que
   existan en el catálogo de js/app.js.
   ========================================================= */

const EJEMPLOS = [
  {
    id: "desayuno",
    nombre: "Desayuno rápido",
    emoji: "☕",
    descripcion: "Huevo, pan y queso para empezar el día sin complicaciones.",
    ingredientes: ["Huevo", "Pan", "Queso", "Tomate", "Leche"],
  },
  {
    id: "almuerzo",
    nombre: "Almuerzo casero",
    emoji: "🍚",
    descripcion: "Arroz con pollo y verduras: un plato completo de diario.",
    ingredientes: ["Arroz", "Pollo", "Pimiento", "Cebolla", "Ajo"],
  },
  {
    id: "vegetariano",
    nombre: "Opción vegetariana",
    emoji: "🥦",
    descripcion: "Pasta, tomate y verduras, sin carne ni pescado.",
    ingredientes: ["Pasta", "Tomate", "Brócoli", "Queso", "Cebolla", "Ajo"],
  },
  {
    id: "cena",
    nombre: "Cena express",
    emoji: "🌙",
    descripcion: "Una cena ligera y rápida con patata, huevo y ensalada.",
    ingredientes: ["Patata", "Huevo", "Lechuga", "Tomate", "Cebolla"],
  },
  {
    id: "despensa",
    nombre: "Solo despensa",
    emoji: "🥫",
    descripcion: "Sin salir a comprar: arroz, pasta, atún y conservas.",
    ingredientes: ["Arroz", "Pasta", "Atún", "Frijoles", "Tomate", "Ajo"],
  },
];
