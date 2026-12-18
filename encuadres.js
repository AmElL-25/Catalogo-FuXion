// Encuadres especiales de imágenes (ids = índice en DATOS de products.js)

// Foto exacta limpia/recortada que reemplaza la de Supabase:
// Sport sin rectángulo negro ni letterbox (PDF) y minis con su cajita protagonista.
// 53/55/57 (minis Sport) y 61 reusan la escena de su base: la fuente no trae
// cajita mini Sport distinta ni caja Protein Active Sport de chocolate.
// 10 (Biopro+ Tect Pote) no va: ni Supabase ni el PDF muestran el pote.
const FOTO_EXACTA = {
  1: "assets/prod/rexet-mini.svg",
  5: "assets/prod/prunex-mini.svg",
  15: "assets/prod/vita-xtra-mini.svg",
  23: "assets/prod/thermo-t3-mini.svg",
  43: "assets/prod/on-mini.svg",
  45: "assets/prod/no-stress-mini.svg",
  41: "assets/prod/beauty-in.svg",
  52: "assets/prod/pre-sport.svg",
  53: "assets/prod/pre-sport.svg",
  54: "assets/prod/xtra-mile.svg",
  55: "assets/prod/xtra-mile.svg",
  56: "assets/prod/post-sport.svg",
  57: "assets/prod/post-sport.svg",
  58: "assets/prod/biopro-sport-caja.svg",
  59: "assets/prod/biopro-sport-pote.svg",
  60: "assets/prod/protein-active-sport.svg",
  61: "assets/prod/protein-active-sport.svg"
};

// Referenciales de bebida/packshot sobre blanco o de baja resolución
// (335-900px, mucho aire blanco): mostrar en marco con color de línea,
// sin estirar a pantalla completa. Personas y contexto ancho no van aquí.
// 4/5 Prunex, 16 Vitaenergía, 20 Gano Cappuccino, 21 Café Ganomax,
// 25 Chocolate Fit, 26 Café Fit, 27 Café Fit Cappuccino, 28 Matcha,
// 37 Probal, 38 Passion, 39 Youth Elixir.
const REF_MARCO = [4, 5, 16, 20, 21, 25, 26, 27, 28, 37, 38, 39];
