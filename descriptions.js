// Descripciones por producto base, parafraseadas del catálogo PDF FuXion
// (ingredientes factuales del PDF; Limitlex no está en el PDF: solo datos de su presentación).
// Edita aquí los textos. corta = visible; larga/ingredientes/uso = "Ver más detalles".
const DESCRIPCIONES = {
 "rexet": {
  "corta": "Bebida efervescente de extractos vegetales pensada para apoyar el funcionamiento normal del hígado. Ideal si buscas empezar tu rutina con algo ligero y refrescante.",
  "larga": "Combina tuna roja, alcachofa, hierba luisa y otros extractos con vitaminas y minerales. Según el catálogo, su consumo habitual ayuda a mantener en equilibrio las funciones metabólicas del hígado y a apoyar los procesos naturales de depuración desde el sistema digestivo.",
  "ingredientes": "Mix de extractos vegetales (tuna roja, alcachofa, hierba luisa, perejil, acerola, clorofila), bicarbonato de sodio, mix de minerales (zinc, magnesio), taurina, vitaminas del complejo B, vitamina C y D, acetilcisteína",
  "uso": ""
 },
 "liquid-fiber": {
  "corta": "Bebida sabor a limón con fibras prebióticas para apoyar una digestión más regular. Pensada para quienes sienten que su tránsito intestinal no es puntual.",
  "larga": "Aporta inulina y oligofructuosa de raíz de achicoria, fibras de cadena corta y larga, junto con micronutrientes. Ayuda a nutrir y mantener en balance la flora intestinal y a apoyar la frecuencia natural de las evacuaciones.",
  "ingredientes": "Fibras prebióticas (inulina y oligofructuosa, extraídas de raíz de achicoria), micronutrientes",
  "uso": ""
 },
 "flora-liv": {
  "corta": "Bebida con probióticos y fibra prebiótica para cuidar tu flora intestinal desde adentro. Un apoyo diario para tu digestión y tus defensas.",
  "larga": "Las bacterias probióticas trabajan junto a la fibra prebiótica, la granadilla y el aguaymanto. Ayuda a mantener equilibrada la flora intestinal, importante para aprovechar bien los nutrientes, y a apoyar el sistema natural de defensa.",
  "ingredientes": "Cultivos probióticos, fibra prebiótica, pulpa de granadilla, aguaymanto",
  "uso": ""
 },
 "prunex1": {
  "corta": "Té herbal con fibras solubles para apoyar un tránsito intestinal más cómodo. Para cuando te sientes pesado o hinchado.",
  "larga": "Mezcla psyllium, inulina de achicoria y linaza con guindón, kelp y anís estrella. Ayuda a mantener un tránsito intestinal adecuado y a sentirte más liviano dentro de una alimentación equilibrada.",
  "ingredientes": "Mix de fibras (psyllium, inulina de achicoria, mucílago de linaza), extracto de guindón, kelp, anís estrella",
  "uso": ""
 },
 "obalance": {
  "corta": "Bebida verde con alfalfa, algas y vegetales para apoyar el equilibrio de tu cuerpo. Una forma práctica de sumar verdes a tu día.",
  "larga": "Reúne chlorella, espirulina, pasto de trigo, espinaca, manzana verde, limón y jengibre, con magnesio y zinc. El catálogo la presenta como apoyo para mantener el organismo balanceado y con energía para el día a día.",
  "ingredientes": "Alfalfa, algas (chlorella, espirulina), pasto de trigo (libre de gluten), espinaca, manzana verde, limón, jengibre, minerales (magnesio, zinc)",
  "uso": ""
 },
 "berry-balance": {
  "corta": "Concentrado de berries y cranberry con antioxidantes para apoyar el bienestar del tracto urinario. Sabor frutal y fácil de tomar.",
  "larga": "Combina cranberry, berries, frutas tropicales y piña con probióticos, calcio orgánico y vitaminas C y E. Ayuda a mantener el equilibrio del pH de la flora que protege el tracto urinario y a apoyar una buena hidratación.",
  "ingredientes": "Cranberry, concentrado de berries y frutas tropicales, infusión de piña, bacterias probióticas, antocianina, calcio orgánico, vitaminas C y E",
  "uso": ""
 },
 "detox-5": {
  "corta": "Programa de 5 días con productos FuXion y un plan de alimentación para ordenar tus hábitos. Un punto de partida para retomar una rutina más saludable.",
  "larga": "Se organiza en cinco pilares: oxigenación, hidratación, nutrición equilibrada, revitalización y sueño. Incluye un plan nutricional reforzado con productos del Sistema Base y de control de peso, para ayudarte a crear hábitos positivos y sentirte con más vitalidad.",
  "ingredientes": "Rexet, Prunex1, Flora Liv, Berry Balance, OBalance, Liquid Fiber, Thermo T3, Protein Active Fit, Protein Xoup",
  "uso": "Programa de 5 días, siguiendo el plan nutricional y la propuesta de estilo de vida que incluye la caja."
 },
 "biopro-tect": {
  "corta": "Batido de proteína con colostrum para complementar tu nutrición diaria y apoyar tus defensas. Práctico para desayuno o merienda.",
  "larga": "Su fórmula Bioprotein+ con Colostrum aporta lactoferrina, aminoácidos esenciales, calcio lácteo y micronutrientes. Ayuda a mejorar el aporte de proteína de tu dieta, a apoyar la regeneración de tejidos y a mantener saludables huesos y defensas.",
  "ingredientes": "Bioprotein+ con Colostrum®, Bioferrín®, aminoácidos, calcio lácteo, DHA y ARA",
  "uso": ""
 },
 "protein-active": {
  "corta": "Proteína 100% vegetal de quinua, arroz, arveja y algas para sumar proteína sin origen animal. En vainilla y canela o chocolate con avellanas.",
  "larga": "Las proteínas germinadas se procesan a bajas temperaturas y se combinan con aminoácidos, vitaminas, DHA, ARA y aceite de coco. Ayuda a cubrir mejor tu proteína diaria, a apoyar la renovación de tejidos y a aportar antioxidantes a tu alimentación.",
  "ingredientes": "Bioprotein Active® (proteína de quinua germinada, de arroz integral germinado, de arveja, de algas), aminoácidos, vitaminas, DHA y ARA, aceite de coco",
  "uso": ""
 },
 "nutraday": {
  "corta": "Refresco sabor a fresa con vitaminas, minerales y antioxidantes para toda la familia. Con moringa, camu camu y quinua germinada.",
  "larga": "Aporta 12 vitaminas y 5 minerales orgánicos desde fuentes como moringa, guayaba, limón, albahaca, acai y acerola. Ayuda a complementar la nutrición diaria, a apoyar las defensas y a acompañar un buen desarrollo físico y mental.",
  "ingredientes": "Extracto de moringa, guayaba, limón, albahaca, camu camu, acai berry, acerola, quinua germinada (fuentes naturales de antioxidantes, 12 vitaminas y 5 minerales orgánicos)",
  "uso": ""
 },
 "vita-xtra": {
  "corta": "Bebida sabor a maíz morado con guayusa, té verde y maca para apoyar tu energía del día. Para mantenerte activo y de buen ánimo.",
  "larga": "Combina extractos frutales y vegetales como acai, goji, cordyceps, ginseng y antocianina de maíz morado. Ayuda a mantenerte alerta, a apoyar tu rendimiento físico diario y a aportar antioxidantes frente al desgaste celular.",
  "ingredientes": "Guayusa, té verde, acai berry, goji berry, micelio de cordyceps, maca, ginseng, antocianina de maíz morado",
  "uso": ""
 },
 "vitaenergia": {
  "corta": "Bebida multivitamínica sabor a maíz morado con minerales y fibra prebiótica. Un refuerzo nutritivo para tus jornadas largas.",
  "larga": "Mezcla aminoácidos, vitaminas, minerales, acai, camu camu y luteína de marigold. Ayuda a disminuir la sensación de cansancio, a apoyar el aprovechamiento de las proteínas y a aportar antioxidantes a tu día.",
  "ingredientes": "Aminoácidos, vitaminas, minerales, fibra prebiótica, antocianina de maíz morado, acai berry, camu camu, luteína (extracto de marigold)",
  "uso": ""
 },
 "xpeed": {
  "corta": "Bebida energizante lista para tomar, sabor a guaraná y con un burbujeo suave. Con maca, guaraná y teína para llevar a donde quieras.",
  "larga": "Su mix de maca, guaraná y teína se acompaña de taurina, acetil tirosina y vitaminas C y B5. Está pensada para apoyar tu energía y ayudarte a contrarrestar la sensación de fatiga en el día a día.",
  "ingredientes": "Mix energético ancestral (maca, guaraná, teína), taurina, acetil tirosina, vitamina C, vitamina B5",
  "uso": ""
 },
 "vera": {
  "corta": "Bebida herbal con aloe vera y beta glucanos para apoyar tus defensas naturales. Un aliado diario para mantenerte protegido.",
  "larga": "Combina aloe vera, hoja de oliva y amalaki, fuente de vitamina C, con aminoácidos como glicina y L-glutamina. Ayuda a mantener activo el sistema inmunológico y a aportar antioxidantes frente al daño oxidativo.",
  "ingredientes": "Extracto de aloe vera, beta glucanos, mix de aminoácidos (N-acetilcisteína, glicina, L-glutamina), extracto de hoja de oliva, amalaki (vitamina C)",
  "uso": ""
 },
 "gano-t": {
  "corta": "Té sabor a naranja con ganoderma y té blanco para apoyar tu sistema de protección. Ligero y fácil de sumar a tu rutina.",
  "larga": "El ganoderma lucidum, hongo usado desde hace siglos, se combina con té blanco y vitaminas C y D. Ayuda a mantener activas las defensas naturales y a aportar antioxidantes frente a los radicales libres.",
  "ingredientes": "Ganoderma lucidum, extracto de té blanco, vitamina C y D",
  "uso": ""
 },
 "gano-cappuccino": {
  "corta": "Café cappuccino con ganoderma para disfrutar tu café y apoyar tus defensas. Cremoso, con micronutrientes.",
  "larga": "El extracto de ganoderma lucidum se combina con quillay y micronutrientes en una bebida tipo cappuccino. Sus antioxidantes ayudan a apoyar el funcionamiento normal de las defensas naturales.",
  "ingredientes": "Extracto de ganoderma lucidum, quillay, micronutrientes",
  "uso": ""
 },
 "cafe-ganomax": {
  "corta": "Café premium colombiano con ganoderma y uña de gato. Para quienes no dejan su café y quieren apoyar su sistema inmune.",
  "larga": "Une café tostado gourmet con ganoderma lucidum, muy usado en la tradición oriental, y uña de gato de la Amazonía. Ayuda a apoyar el funcionamiento del sistema inmunológico y a mantener tu actividad diaria.",
  "ingredientes": "Café tostado, ganoderma lucidum, uña de gato",
  "uso": ""
 },
 "thermo-t3": {
  "corta": "Mix de tres tés con limón para acompañar tu plan de control de peso y tu entrenamiento. Con L-carnitina, café verde y garcinia.",
  "larga": "Combina té verde, negro y rojo con cetonas de frambuesa, cromo y vitamina B6. Junto a una dieta balanceada y ejercicio, ayuda a apoyar el metabolismo, tu resistencia y tus objetivos de medidas.",
  "ingredientes": "Mix de tés (verde, negro y rojo), cetonas de frambuesa, garcinia cambogia, L-carnitina, café verde, ácido alfa lipoico, vitamina B6, cromo",
  "uso": "El catálogo recomienda consumirlo antes de una rutina de ejercicio."
 },
 "nocarb-t": {
  "corta": "Té con fibras solubles, canela y cromo para acompañar comidas con carbohidratos. Un apoyo para cuidar tu alimentación diaria.",
  "larga": "Su fórmula reúne fibra de yacón, acacia, inulina y pectina de manzana con verdolaga y té verde. Junto a una dieta balanceada y ejercicio, ayuda a mantener normales los niveles de glucosa y a apoyar el control de peso y medidas.",
  "ingredientes": "Fibras solubles (fibra de yacón, fibra de acacia, inulina de achicoria, pectina de manzana), verdolaga, canela, té verde, cromo",
  "uso": ""
 },
 "chocolate-fit": {
  "corta": "Chocolate caliente de cacao amazónico, 100% vegetal, para darte un gusto cuidando tu plan. Con café verde, CLA y cromo.",
  "larga": "El cacao puro aporta antioxidantes y se combina con proteína vegetal, crema no láctea y especias. Junto a una dieta balanceada y ejercicio, ayuda a apoyar tus objetivos de medidas y a sentir mayor satisfacción después de tomarlo.",
  "ingredientes": "Cacao puro del Amazonas, proteína vegetal, café verde, CLA, cromo orgánico",
  "uso": "El catálogo menciona el consumo de 2 tazas diarias."
 },
 "cafe-fit": {
  "corta": "Café gourmet tostado con extracto de café verde, ideal para una dieta baja en calorías. Tu café de siempre, con un plus.",
  "larga": "Los ácidos clorogénicos del café verde se asocian al metabolismo de la glucosa y la grasa. Junto a una dieta balanceada y ejercicio, ayuda a apoyar un programa de control de peso y a reducir la sensación de cansancio y apetito.",
  "ingredientes": "Café tostado liofilizado, extracto de café verde",
  "uso": ""
 },
 "cafe-fit-cappuccino": {
  "corta": "Cappuccino gourmet con café verde y crema baja en calorías. Cremoso y pensado para acompañar tu control de medidas.",
  "larga": "Combina café tostado, café verde Svetol®, leche descremada y crema para café. Junto a una dieta balanceada y ejercicio, ayuda a apoyar tu programa de peso y a disminuir la sensación de fatiga y apetito.",
  "ingredientes": "Café tostado liofilizado, café verde (Svetol®), leche descremada, crema para café",
  "uso": ""
 },
 "matcha-pep-t": {
  "corta": "Bebida de matcha y chía con péptidos bioactivos y fibra, para tomar antes de comer. Pensada para ayudarte a sentirte más satisfecho.",
  "larga": "Su fórmula con péptidos de colágeno, fibra, chía y cromo busca apoyar la sensación natural de saciedad y de llenura al comer. También ayuda a mantener normales los niveles de glucosa, dentro de una dieta balanceada y con ejercicio.",
  "ingredientes": "Colágeno hidrolizado (péptidos de proteína de colágeno - Nextida® GC), fibra de maíz, crema de coco, mix de té matcha y chía, isomaltulosa (disacáridos obtenidos de la betarraga - Palatinose™), tapioca, saborizantes naturales (crema caramelo y leche de coco), espesante (goma xantana), antiaglutinante (dióxido de silicio), estevia (glicósidos de esteviol de Stevia rebaudiana Bertoni - edulcorante), emulsionante (lecitina de girasol), cromo",
  "uso": "Mézclalo con 180 ml de agua fría (si deseas, un chorro de leche fresca o bebida de almendra, soya o coco). Tómalo de 30 a 60 min antes de tus comidas."
 },
 "pack-514-keto": {
  "corta": "Programa nutricional de 14 días con Biopro+ Fit y dieta keto de ayuno intermitente parcial. Incluye recetas y sugerencias de ejercicios.",
  "larga": "Ordena tu alimentación en 5 comidas al día con proteína, bebidas de energía y de control de carbohidratos. La dieta keto que incluye es muy baja en carbohidratos, con proteína moderada y grasas saludables, para apoyar la saciedad dentro del programa.",
  "ingredientes": "4 Prunex1, 28 Biopro+ Fit, 14 Vita Xtra T+, 14 Thermo T3, 14 Nocarb-T",
  "uso": "Programa 5/14: alimentarte 5 veces al día siguiendo la dieta 5/14 Keto, las recetas y las sugerencias de ejercicios incluidas."
 },
 "pack-514-active": {
  "corta": "Programa de 14 días 100% vegetal con Protein Active Fit y dieta mito de ayuno intermitente parcial. Incluye recetas y sugerencias de ejercicios.",
  "larga": "Es la versión con proteína vegetal del 5/14, con 5 comidas al día para ordenar tus hábitos. Su dieta mito prioriza proteínas de calidad, grasas saludables, antioxidantes y carbohidratos de bajo índice glicémico, junto a ejercicio.",
  "ingredientes": "4 Prunex1, 28 Protein Active Fit vainilla y canela, 14 Vita Xtra T+, 14 Thermo T3, 14 Nocarb-T",
  "uso": "Programa 5/14 Active: alimentarte 5 veces al día siguiendo la dieta 5/14 Mito, las recetas y las sugerencias de ejercicios incluidas."
 },
 "biopro-fit": {
  "corta": "Batido de proteína bajo en calorías con colostrum y Prolibra® para tu plan de medidas. Ayuda a cuidar tu masa muscular mientras te alimentas mejor.",
  "larga": "Bioprotein+ con Colostrum se combina con Prolibra®, tamarindo malabar, vitaminas, DHA y ARA. Junto a dieta balanceada y ejercicio, apoya la nutrición muscular, el metabolismo y una menor sensación de apetito.",
  "ingredientes": "Bioprotein+ con Colostrum®, Prolibra®, aminoácidos, tamarindo malabar, vitaminas, DHA y ARA",
  "uso": ""
 },
 "protein-active-fit": {
  "corta": "Proteína 100% vegetal baja en calorías, con L-carnitina y tamarindo malabar. En vainilla y canela o chocolate con avellanas.",
  "larga": "Reúne quinua y arroz germinados, arveja y algas con aminoácidos esenciales, vitaminas del complejo B, calcio, cromo y zinc. Junto a dieta balanceada y ejercicio, ayuda a apoyar tu control de peso, tu tonicidad y una menor sensación de apetito.",
  "ingredientes": "Bioprotein Active® (proteína de quinua germinada, de arveja, de arroz integral germinado y de algas), aminoácidos esenciales, L-carnitina, tamarindo malabar, vitaminas, calcio, cromo y zinc en molécula orgánica",
  "uso": ""
 },
 "protein-xoup": {
  "corta": "Sopas instantáneas con proteína vegetal para una comida ligera y saciante. En espárragos y alcachofa, brócoli parmesano o crema criolla.",
  "larga": "La proteína vegetal Bioprotein Active se potencia con Slendesta®, péptido de la papa asociado a la sensación de saciedad, y CLA. Junto a una dieta balanceada y ejercicio, ayuda a nutrirte, a apoyar tu metabolismo y a controlar el hambre entre comidas.",
  "ingredientes": "Bioprotein Active® (proteína de arveja, de quinua germinada, de arroz germinado, de algas), Slendesta® (péptido extraído de la papa), CLA (ácido linoléico conjugado), mix de minerales (hierro, zinc, magnesio)",
  "uso": ""
 },
 "beauty-in": {
  "corta": "Refresco de guayaba con péptidos de colágeno bioactivo, vitaminas y zinc para nutrir piel, cabello y uñas desde adentro.",
  "ingredientes": "Péptidos de colágeno bioactivo optimizado, coenzima Q10, sesbania (biotina natural), concentrado de súper frutas exóticas (vitaminas C y E), zinc.",
  "larga": "Aporta péptidos de colágeno bioactivo optimizado junto a coenzima Q10, biotina natural de sesbania, vitaminas C y E de súper frutas y zinc. Esta combinación apoya la firmeza y elasticidad de la piel y ayuda a mantener cabello y uñas fuertes, con antioxidantes frente a los radicales libres.",
  "uso": "Consumo diario, según el catálogo."
 },
 "biopro-sport": {
  "corta": "Batido proteico con Bioprotein+ con Colostrum® y Actinos® para nutrir los músculos de quienes entrenan.",
  "ingredientes": "Bioprotein+ con Colostrum®, Actinos®, aminoácidos, calcio lácteo, DHA y ARA.",
  "larga": "Fórmula proteica patentada de FuXion enriquecida con Actinos®, aminoácidos, calcio lácteo y DHA y ARA. Apoya el desarrollo y mantenimiento de la masa muscular y la recuperación, siempre junto a una dieta balanceada y ejercicio.",
  "uso": ""
 },
 "golden-flx": {
  "corta": "Té de especias con cúrcuma y leche de coco que apoya la flexibilidad y movilidad de las articulaciones.",
  "ingredientes": "Extracto de cúrcuma, jengibre, cardamomo, leche de coco, pimienta negra, canela.",
  "larga": "Bebida cálida de cúrcuma orgánica certificada con jengibre, cardamomo, pimienta negra, canela y leche de coco. Sus curcuminoides y especias aportan antioxidantes y ayudan a mantener articulaciones flexibles y cómodas en la actividad diaria y el ejercicio.",
  "uso": ""
 },
 "limitlex-iq": {
  "corta": "Limitlex IQ+ Memoria en sticks, pensado para acompañar tu rutina de memoria y aprendizaje.",
  "factual": true,
  "ingredientes": "",
  "larga": "Producto de la línea Limitlex by FuXion orientado a la memoria, en caja de 28 sticks de 2 g. Un formato individual y práctico para sumar a tus días de estudio o trabajo.",
  "uso": ""
 },
 "limitlex-recharge": {
  "corta": "Limitlex Recharge+ Energía Mental: snack extruido en bolsas individuales para tus pausas del día.",
  "factual": true,
  "ingredientes": "",
  "larga": "Snack extruido de la línea Limitlex by FuXion orientado a la energía mental, en pack de 7 bolsas de 30 g. Porciones individuales listas para llevar a la oficina, la universidad o el entrenamiento.",
  "uso": ""
 },
 "limitlex-rezzt": {
  "corta": "Limitlex Rezzt+ Sueño en sticks de consumo directo, pensado para acompañar tu rutina de descanso.",
  "factual": true,
  "ingredientes": "",
  "larga": "Presentación práctica de la línea Limitlex by FuXion orientada al sueño: caja de 28 sticks de 2 g que se consumen directamente, sin preparar bebida. Ideal para llevar y usar en tu rutina nocturna.",
  "uso": "Consumo directo. Caja de 28 sticks x 2 g."
 },
 "limitlex-smart": {
  "corta": "Limitlex Smart+ Agilidad Mental: galletas con melena de león en bolsas individuales.",
  "factual": true,
  "ingredientes": "Melena de león.",
  "larga": "Galletas con melena de león de la línea Limitlex by FuXion, orientadas a la agilidad mental. Vienen en caja de 14 bolsas de 32 g, un snack práctico para acompañar tu jornada.",
  "uso": ""
 },
 "limitlex-spray": {
  "corta": "Limitlex Zoom-In en spray oral, el formato de enfoque de Limitlex para llevar a todos lados.",
  "factual": true,
  "ingredientes": "",
  "larga": "Frasco de spray oral de 19.6 ml de la línea Limitlex by FuXion, orientado al enfoque. Rinde 28 raciones de 11 puffs cada una, en un formato compacto y fácil de usar.",
  "uso": "Spray oral: 11 puffs por ración, 28 raciones por frasco de 19.6 ml."
 },
 "limitlex-zoom": {
  "corta": "Limitlex Zoom-In Enfoque en sticks de consumo directo, para acompañar tus momentos de concentración.",
  "factual": true,
  "ingredientes": "",
  "larga": "De la línea Limitlex by FuXion orientada al enfoque: caja de 28 sticks de 2 g de consumo directo, sin necesidad de agua ni preparación. Un formato práctico para el estudio o el trabajo.",
  "uso": "Consumo directo. Caja de 28 sticks x 2 g."
 },
 "no-stress": {
  "corta": "Bebida con L-teanina, ashwagandha y magnesio para ayudar a mantener el equilibrio y el enfoque en días de presión.",
  "ingredientes": "Aminoácidos (L-teanina, glicina, triptófano), extracto de súper frutas (ashwagandha, amalaki y limón), magnesio en molécula orgánica, vitaminas del complejo B.",
  "larga": "Combina L-teanina, glicina y triptófano con ashwagandha, amalaki y limón, magnesio orgánico y vitaminas del complejo B. Busca apoyar la sensación de calma y la concentración en momentos de tensión, sin producir somnolencia según el catálogo.",
  "uso": ""
 },
 "on": {
  "corta": "Bebida nutritiva con GABA, taurina y yerba mate para ayudar a mantener la mente activa y alerta.",
  "ingredientes": "GABA, taurina, extracto de yerba mate, acai berry, camu camu, vitamina C, vitaminas del complejo B, minerales en molécula orgánica (magnesio, hierro, zinc), DHA, ARA.",
  "larga": "Reúne aminoácidos como taurina y GABA con yerba mate, acai berry y camu camu, además de vitaminas, minerales y ácidos grasos DHA y ARA. Está orientada a apoyar la función cognitiva y la concentración en jornadas de estudio o trabajo.",
  "uso": ""
 },
 "passion": {
  "corta": "Bebida con aminoácidos, maca, ginseng y jalea real para acompañar tu energía y vitalidad diaria.",
  "ingredientes": "Aminoácidos, extracto de jalea real, maca, ginseng, zinc orgánico.",
  "larga": "Combina aminoácidos como L-arginina, isoleucina y glutamina con maca, ginseng, té negro, jalea real y zinc orgánico. Está pensada para quienes buscan apoyar su nivel de energía y sentirse más activos en su jornada, dentro de una alimentación equilibrada.",
  "uso": ""
 },
 "post-sport": {
  "corta": "Bebida deportiva con BCAAs, glutamina y agua de coco para apoyar la recuperación después de entrenar.",
  "ingredientes": "Aminoácidos (BCAAs y glutamina), acerola, granada, agua de coco.",
  "larga": "Aporta aminoácidos de cadena ramificada y glutamina, con agua de coco y antioxidantes de acerola y granada. Ayuda a reponer electrolitos y a nutrir las fibras musculares tras el esfuerzo, como parte de una buena recuperación.",
  "uso": "Después del ejercicio."
 },
 "pre-sport": {
  "corta": "Bebida isotónica y energizante para antes de entrenar, con electrolitos, citrulina y beta-alanina.",
  "ingredientes": "Aminoácidos (citrulina de sandía, β-alanina de beterraga, L-creatina nitrato), mix isotónico (dextrosa, potasio, sodio y zinc), hierba mate.",
  "larga": "Pensada para preparar el cuerpo antes de una actividad intensa: aporta citrulina de sandía, beta-alanina de beterraga y L-creatina nitrato, junto a un mix isotónico y hierba mate. Ayuda a mantener la hidratación, la resistencia y el desempeño durante el ejercicio.",
  "uso": "Antes de la actividad física."
 },
 "probal": {
  "corta": "Té herbal pensado para la mujer, con extractos vegetales, aminoácidos y minerales. Apoya el bienestar y la sensación de equilibrio en distintas etapas.",
  "ingredientes": "Extracto de aguaje, extracto de dong quai, extracto de orégano, triptófano, magnesio, extracto de camu-camu, extracto de marigold (luteína).",
  "larga": "Bebida herbal en sticks que combina aguaje, dong quai, orégano, camu-camu y marigold, junto a triptófano y magnesio. Está orientada a acompañar la rutina femenina durante el periodo y la menopausia, ayudando a mantener la sensación de balance en el día a día. Es un complemento nutricional, no un medicamento.",
  "uso": ""
 },
 "protein-active-sport": {
  "corta": "Proteína 100% vegetal de arveja, quinua y arroz germinados y algas, para deportistas que buscan una opción vegetal.",
  "ingredientes": "Bioprotein Active® (proteína de arveja, de quinua germinada, de arroz germinado, de algas), aminoácidos esenciales, vitaminas, L-glutamina, BCAAs.",
  "larga": "Bioprotein Active® con aminoácidos esenciales, L-glutamina, BCAAs y vitaminas, orientada a apoyar la recuperación muscular y mantener un buen aporte de proteína en la dieta deportiva. Viene en vainilla y canela y en chocolate con avellanas, para usar junto a alimentación balanceada y ejercicio.",
  "uso": ""
 },
 "xtra-mile": {
  "corta": "Bebida isotónica de resistencia con Palatinose® y agua de coco, para energía sostenida durante el ejercicio.",
  "ingredientes": "Palatinose®, agua de coco amazónico, sal de Maras, mix de electrolitos (potasio, sodio, calcio y magnesio), minerales (zinc y cromo).",
  "larga": "Su carbohidrato de bajo índice glicémico, obtenido de la beterraga, aporta energía de forma gradual. El agua de coco amazónico, la sal de Maras y los minerales apoyan una hidratación eficiente y ayudan a mantener el rendimiento en entrenamientos largos.",
  "uso": "Durante el ejercicio."
 },
 "youth-elixir": {
  "corta": "Bebida con aminoácidos y antioxidantes como resveratrol y súper frutas, para apoyar la vitalidad y el cuidado de la piel.",
  "ingredientes": "Aminoácidos, antioxidantes, resveratrol, Optiberry®.",
  "larga": "Su fórmula reúne aminoácidos con resveratrol de la uva y Optiberry®, con frutas como blueberries, saúco y amalaki. Los antioxidantes ayudan a proteger las células frente a los radicales libres y a mantener la elasticidad de la piel y una buena rutina de descanso, como parte de hábitos saludables.",
  "uso": ""
 }
};
// Clave de descripción por id de producto (mismo orden que DATOS; Mini/pote/sabor usan su base)
const DESC_POR_ID = ["rexet", "rexet", "liquid-fiber", "flora-liv", "prunex1", "prunex1", "obalance", "berry-balance", "detox-5", "biopro-tect", "biopro-tect", "protein-active", "protein-active", "nutraday", "vita-xtra", "vita-xtra", "vitaenergia", "xpeed", "vera", "gano-t", "gano-cappuccino", "cafe-ganomax", "thermo-t3", "thermo-t3", "nocarb-t", "chocolate-fit", "cafe-fit", "cafe-fit-cappuccino", "matcha-pep-t", "pack-514-keto", "pack-514-active", "biopro-fit", "protein-active-fit", "protein-active-fit", "protein-xoup", "protein-xoup", "protein-xoup", "probal", "passion", "youth-elixir", "golden-flx", "beauty-in", "on", "on", "no-stress", "no-stress", "limitlex-rezzt", "limitlex-zoom", "limitlex-spray", "limitlex-iq", "limitlex-recharge", "limitlex-smart", "pre-sport", "pre-sport", "xtra-mile", "xtra-mile", "post-sport", "post-sport", "biopro-sport", "biopro-sport", "protein-active-sport", "protein-active-sport"];
const descripcionDe = p => DESCRIPCIONES[DESC_POR_ID[p.id]] || null;
