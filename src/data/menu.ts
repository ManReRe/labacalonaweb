import { allergenOrder, type AllergenCode } from './allergens';

// Transcribed from the client's printed menu, "Carta La Bacalona 2026
// definitiva" (PDF in Menu/). Names, prices, portions, allergens and the
// V / SG / ◆ marks are copied as printed, except where a comment below notes
// a correction the client gave us.
//
// Still false: the printed list had errors and the kitchen has not signed off
// the whole of it yet. Flipping it switches the disclaimer on /menu and
// /vinos (AllergenLegend.astro).
export const ALLERGENS_VERIFIED = false;

export interface PriceOption {
  label?: { es: string; en: string };
  price: string;
}

export interface Dish {
  name: string; // Dish names stay in Spanish in every locale (CLAUDE.md 3.1).
  description?: { es: string; en: string };
  prices: PriceOption[];
  allergens: AllergenCode[];
  dietary?: Array<'vegetarian' | 'glutenFree'>;
  recommended?: boolean;
}

export interface MenuSection {
  id: string;
  title: { es: string; en: string };
  subtitle?: { es: string; en: string };
  dishes: Dish[];
}

// Takes the 1-14 numbers exactly as printed on the menu (same order as
// allergenOrder), so each dish can be checked against the PDF at a glance.
const nums = (...printed: number[]): AllergenCode[] => printed.map((n) => allergenOrder[n - 1]);

const single = (price: string): PriceOption[] => [{ price }];

const tapaRacion = (tapa: string, racion: string): PriceOption[] => [
  { label: { es: 'Tapa', en: 'Tapa' }, price: tapa },
  { label: { es: 'Ración', en: 'Full plate' }, price: racion },
];

export const menuSections: MenuSection[] = [
  {
    id: 'entrantes',
    title: { es: 'Entrantes', en: 'Starters' },
    dishes: [
      { name: 'Aceitunas', prices: single('1,80 €'), allergens: nums(9, 10), dietary: ['vegetarian', 'glutenFree'] },
      {
        name: 'Gilda',
        description: { es: 'Piparra, anchoa, aceituna y boquerón.', en: 'Piparra pepper, anchovy, olive, and pickled anchovy.' },
        prices: single('2,50 €'),
        allergens: nums(4, 12),
        dietary: ['glutenFree'],
      },
      {
        name: 'Ensaladilla de langostinos',
        prices: tapaRacion('4,50 €', '11 €'),
        allergens: nums(2, 3),
        dietary: ['glutenFree'],
      },
      {
        name: 'Ensaladilla de ahumados',
        prices: tapaRacion('4,50 €', '11 €'),
        allergens: nums(3, 4, 10, 12),
        dietary: ['glutenFree'],
      },
      {
        name: 'Pincho de tortilla de patatas',
        prices: single('4,50 €'),
        allergens: nums(1, 3),
        dietary: ['vegetarian'],
        recommended: true,
      },
      { name: 'Tortilla bañada en salmorejo', prices: single('7,50 €'), allergens: nums(1, 3), recommended: true },
      {
        name: 'Salmorejo casero',
        description: { es: 'Con taquitos de jamón y AOVE.', en: 'With diced ham and extra virgin olive oil.' },
        prices: single('5,50 €'),
        allergens: nums(1),
      },
      { name: 'Tomate aliñado con ventresca', prices: single('9 €'), allergens: nums(4), dietary: ['glutenFree'] },
      {
        name: 'Ensalada caprese',
        // The PDF says "pesto", but it is basil oil with no nuts (client, 2026-12-16).
        description: { es: 'Tomate, mozzarella y aceite de albahaca.', en: 'Tomato, mozzarella, and basil oil.' },
        prices: single('9 €'),
        allergens: nums(7),
        dietary: ['vegetarian', 'glutenFree'],
      },
      {
        name: 'Tartar de atún',
        description: {
          es: 'Atún fresco de Petaca Chico aliñado con soja, teriyaki, mostaza antigua y pepinillo.',
          en: 'Fresh Petaca Chico tuna dressed with soy, teriyaki, wholegrain mustard, and gherkin.',
        },
        prices: single('12,50 €'),
        allergens: nums(1, 4, 6, 9, 10, 11),
      },
      { name: 'Patatas bravas', prices: single('8 €'), allergens: nums(1, 3, 10), dietary: ['vegetarian'] },
    ],
  },
  {
    id: 'tostas',
    title: { es: 'Tostas', en: 'Toasts' },
    dishes: [
      {
        name: 'Tosta de lomo mechado',
        description: { es: 'Con queso viejo y guacamole.', en: 'Larded pork loin with aged cheese and guacamole.' },
        prices: single('11,50 €'),
        allergens: nums(1, 7),
        recommended: true,
      },
      {
        name: 'Tosta de jamón ibérico',
        description: { es: 'Con queso viejo y salmorejo.', en: 'Iberian ham with aged cheese and salmorejo.' },
        prices: single('12 €'),
        allergens: nums(1, 7),
      },
      {
        name: 'Tosta de sardina anchoada',
        description: {
          es: 'Con tomate natural y guacamole. Ración de 6 unidades.',
          en: 'Anchovy-cured sardine with fresh tomato and guacamole. Full plate: 6 pieces.',
        },
        prices: [
          { label: { es: 'Unidad', en: 'Single' }, price: '2,50 €' },
          { label: { es: 'Ración', en: 'Full plate' }, price: '12,50 €' },
        ],
        allergens: nums(1, 4),
      },
    ],
  },
  {
    id: 'freidora',
    title: { es: 'De la freidora', en: 'From the fryer' },
    dishes: [
      { name: 'Tiras de pollo empanado casero', prices: single('12,50 €'), allergens: nums(1, 3, 5, 7) },
      { name: 'Buñuelos de wakame con gambas de cristal', prices: single('12,50 €'), allergens: nums(1, 2, 4, 5, 6, 12) },
      {
        name: 'Croquetas cremosas del chef',
        description: {
          es: '6 unidades. Pregunta por la variedad del día y sus alérgenos.',
          en: '6 pieces. Ask about today’s variety and its allergens.',
        },
        prices: single('12 €'),
        allergens: nums(1, 3, 7),
        recommended: true,
      },
    ],
  },
  {
    id: 'abaceria',
    title: { es: 'Abacería extremeña', en: 'From our Extremadura grocer' },
    subtitle: { es: 'Chacinas de bellota y quesos de Extremadura', en: 'Acorn-fed cured meats and cheeses from Extremadura' },
    dishes: [
      {
        name: 'Jamón ibérico al corte',
        description: { es: 'Media 60 g, entera 120 g.', en: 'Hand-carved Iberian ham. Half 60 g, full 120 g.' },
        prices: [
          { label: { es: 'Media', en: 'Half' }, price: '12 €' },
          { label: { es: 'Entera', en: 'Full' }, price: '19 €' },
        ],
        allergens: [],
        dietary: ['glutenFree'],
      },
      {
        name: 'Panceta, salchichón o chorizo',
        description: { es: 'Tapa 35 g, ración 120 g.', en: 'Cured pork belly, salchichón, or chorizo. Tapa 35 g, full plate 120 g.' },
        prices: tapaRacion('3,80 €', '9 €'),
        allergens: [],
        dietary: ['glutenFree'],
      },
      {
        name: 'Caña de lomo',
        description: { es: 'Tapa 35 g, ración 120 g.', en: 'Cured pork loin. Tapa 35 g, full plate 120 g.' },
        prices: tapaRacion('4,50 €', '14 €'),
        allergens: [],
        dietary: ['glutenFree'],
      },
      {
        name: 'Quesos',
        description: {
          es: 'Viejo, ahumado, al pimentón o en manteca de cerdo. Tapa 35 g, ración 150 g.',
          en: 'Aged, smoked, paprika-rubbed, or pork-lard-cured cheese. Tapa 35 g, full plate 150 g.',
        },
        prices: tapaRacion('4 €', '14 €'),
        allergens: nums(7),
        // Printed as V, but one of the cheeses is cured in pork lard (client,
        // 2026-12-16), so neither this nor Tabla de quesos is vegetarian.
        dietary: ['glutenFree'],
      },
      {
        name: 'Torta del Casar D.O.P.',
        description: { es: 'Un cuarto de torta para untar.', en: 'A quarter of this soft, spreadable sheep’s cheese.' },
        prices: single('8,50 €'),
        allergens: nums(7),
        dietary: ['vegetarian', 'glutenFree'],
      },
      {
        name: 'Tabla de quesos',
        description: {
          es: 'Queso viejo, ahumado, al pimentón y curado en manteca de cerdo.',
          en: 'Aged, smoked, paprika-rubbed, and pork-lard-cured cheese.',
        },
        prices: single('14,50 €'),
        allergens: nums(7, 8),
        dietary: ['glutenFree'], // Not vegetarian, see Quesos.
      },
      {
        name: 'Sabores de bellota',
        description: {
          es: 'Chorizo, salchichón, panceta y caña de lomo. 25 g de cada.',
          en: 'Chorizo, salchichón, cured pork belly, and cured pork loin. 25 g of each.',
        },
        prices: single('15,50 €'),
        allergens: [],
        dietary: ['glutenFree'],
      },
      {
        name: 'Selección de ibéricos y quesos',
        description: {
          es: 'Salchichón, caña de lomo, chorizo, queso en manteca y ahumado. 25 g de cada.',
          en: 'Salchichón, cured pork loin, chorizo, lard-cured cheese, and smoked cheese. 25 g of each.',
        },
        prices: single('17 €'),
        allergens: nums(7),
        dietary: ['glutenFree'],
      },
    ],
  },
  {
    id: 'guisos',
    title: { es: 'Guisos y platos calientes', en: 'Stews & hot dishes' },
    dishes: [
      { name: 'Huevos rotos con jamón ibérico', prices: single('14 €'), allergens: nums(1, 3) },
      {
        name: 'Revuelto de patatera',
        description: {
          es: 'Patatera (chorizo extremeño cremoso de bellota) con huevo y patatas fritas.',
          en: 'Patatera (creamy acorn-fed Extremadura chorizo) scrambled with egg and fries.',
        },
        prices: single('13 €'),
        allergens: nums(1, 3),
        recommended: true,
      },
      { name: 'Crema de calabaza y puerros', prices: single('5 €'), allergens: nums(1, 7, 9) },
      {
        name: 'Carrillada ibérica en salsa',
        description: { es: 'Sobre parmentier de patata.', en: 'Iberian pork cheek in sauce over potato parmentier.' },
        prices: tapaRacion('6 €', '14,50 €'),
        allergens: nums(1, 7, 12),
      },
      {
        name: 'Revuelto de verduras de temporada',
        prices: single('10,50 €'),
        allergens: nums(3),
        dietary: ['vegetarian', 'glutenFree'],
      },
    ],
  },
  {
    id: 'arroces',
    title: { es: 'Arroces', en: 'Rice dishes' },
    dishes: [
      {
        name: 'Arroz del día',
        // "y sus alérgenos" is ours: the menu prints no numbers for this dish,
        // and an empty list would otherwise read as allergen-free.
        description: {
          es: 'Disponible sábados y domingos. La variedad depende del día; pregunta a tu camarero por ella y por sus alérgenos.',
          en: 'Saturdays and Sundays only. The variety changes daily; ask your waiter about it and its allergens.',
        },
        prices: single('13,50 €'),
        allergens: [],
      },
      {
        name: 'Arroz al wok con abanico ibérico',
        description: {
          es: 'Fusión asiática con abanico ibérico de la dehesa extremeña, verduras, soja y aceite de sésamo.',
          en: 'Asian-style rice with Iberian pork abanico from the Extremadura dehesa, vegetables, soy, and sesame oil.',
        },
        prices: single('13 €'),
        allergens: nums(1, 6, 11),
        recommended: true,
      },
      { name: 'Risotto de setas y parmesano', prices: single('13,50 €'), allergens: nums(6, 7, 9), dietary: ['glutenFree'] },
      { name: 'Risotto de calabaza y parmesano', prices: single('14 €'), allergens: nums(6, 7, 9), dietary: ['glutenFree'] },
    ],
  },
  {
    id: 'plancha',
    title: { es: 'De la plancha', en: 'From the grill' },
    subtitle: { es: 'Carnes ibéricas de la dehesa extremeña', en: 'Iberian meats from the Extremadura dehesa' },
    dishes: [
      {
        name: 'Cigarritos de abanico ibérico',
        description: { es: 'Abanico ibérico de la dehesa, cortado en tiras.', en: 'Iberian pork abanico from the dehesa, cut into strips.' },
        prices: single('12 €'),
        allergens: nums(1),
      },
      {
        name: 'Solomillo ibérico al whisky o al mojo picón',
        description: { es: 'Con patatas fritas.', en: 'Iberian tenderloin in whisky sauce or spicy mojo, with fries.' },
        prices: single('11,50 €'),
        allergens: nums(1),
      },
      {
        name: 'Pluma ibérica de bellota',
        description: {
          es: 'De Fregenal de la Sierra (Extremadura), jugosa, con pimientos del piquillo y patatas fritas.',
          en: 'Juicy acorn-fed pork from Fregenal de la Sierra (Extremadura), with piquillo peppers and fries.',
        },
        prices: single('19,50 €'),
        allergens: nums(1),
        recommended: true,
      },
      {
        name: 'Lagartito ibérico al limón',
        description: { es: 'Con mayonesa de Tío Pepe.', en: 'Strips of Iberian pork with lemon and Tío Pepe sherry mayonnaise.' },
        prices: single('16,50 €'),
        allergens: nums(3, 12),
      },
    ],
  },
  {
    id: 'especialidades',
    title: { es: 'Especialidades de la casa', en: 'House specialities' },
    subtitle: { es: 'Pregunta por nuestros platos fuera de carta', en: 'Ask about our off-menu dishes' },
    dishes: [
      {
        name: 'Flamenquín Bacalona',
        description: {
          es: 'Tamaño generoso, ideal para compartir. Solomillo, caña de lomo, panceta y queso crema curado.',
          en: 'Generous size, ideal for sharing. Pork tenderloin, cured pork loin, pork belly, and cured cream cheese, breaded and fried.',
        },
        prices: single('19 €'),
        allergens: nums(1, 3, 7),
      },
      {
        name: 'Taco de chicharrón deshilachado',
        description: { es: 'Aliño de la casa, guacamole y lima rallada.', en: 'House dressing, guacamole, and grated lime.' },
        prices: single('5 €'),
        allergens: nums(1, 10),
      },
      {
        name: 'Mini brioche de pulled pork casero',
        description: {
          es: 'Cerdo a baja temperatura con miel y mostaza, bbq y alioli de piquillo.',
          en: 'Slow-cooked pork with honey and mustard, BBQ sauce, and piquillo pepper aioli.',
        },
        prices: single('5,50 €'),
        allergens: nums(1, 3, 6, 7, 10, 12),
      },
      {
        name: 'Bacalona fries',
        description: {
          es: 'Patatas con crema de Torta del Casar y cheddar, con tacos de jamón.',
          en: 'Fries with Torta del Casar and cheddar cream, topped with diced ham.',
        },
        prices: single('8,50 €'),
        allergens: nums(1, 7),
      },
      {
        name: 'Carpaccio de panceta de bellota',
        description: {
          es: 'Lima, parmesano, emulsión de pimentón y alcaparras.',
          en: 'Lime, parmesan, paprika emulsion, and capers.',
        },
        prices: single('12,50 €'),
        allergens: nums(7, 12),
        dietary: ['glutenFree'],
      },
      {
        name: 'Alcachofitas con jamón',
        description: { es: 'Parmesano y aceite de albahaca.', en: 'Baby artichokes with ham, parmesan, and basil oil.' },
        prices: single('15 €'),
        allergens: nums(1, 7),
      },
      {
        name: 'Huevos rotos con tartar de atún',
        description: { es: 'Con tartar de atún fresco de Petaca Chico.', en: 'Fried eggs and potatoes with fresh Petaca Chico tuna tartare.' },
        prices: single('17 €'),
        allergens: nums(1, 3, 4, 6, 9, 10, 11),
      },
      {
        name: 'Patatas arrieras',
        description: {
          es: 'Langostinos salteados con ajo, manzanilla y pimentón sobre patatas panaderas y alioli.',
          en: 'Prawns sautéed with garlic, manzanilla sherry, and paprika over pan-fried potatoes and aioli.',
        },
        prices: single('16 €'),
        allergens: nums(1, 2, 3, 4, 10, 12),
      },
      {
        name: 'Canelón de rabo de toro',
        description: {
          es: 'Relleno de rabo de toro guisado, con bechamel, queso gratinado y una reducción de su guiso.',
          en: 'Filled with stewed oxtail, with béchamel, gratinated cheese, and a reduction of its own stew.',
        },
        prices: single('14,50 €'),
        allergens: nums(1, 3, 7, 12),
      },
      {
        name: 'Solomillo ibérico en salsa Bacalona',
        description: {
          es: 'Crema de Torta del Casar y cheddar, con tacos de jamón y patatas fritas.',
          en: 'Iberian tenderloin in Torta del Casar and cheddar cream, with diced ham and fries.',
        },
        prices: single('13 €'),
        allergens: nums(1, 7),
      },
      {
        name: 'Cachopazo Bacalona',
        description: {
          es: 'Ternera, crema de queso curado y panceta embuchada de bellota. Para compartir, 1 kg aprox.',
          en: 'Breaded beef filled with cured cheese cream and acorn-fed cured pork belly. To share, approx. 1 kg.',
        },
        prices: single('27,50 €'),
        allergens: nums(1, 3, 7),
      },
      {
        name: 'Lomo de atún a la plancha',
        description: {
          es: 'De Petaca Chico, con alioli, aceite de albahaca y ralladura de lima.',
          en: 'Grilled Petaca Chico tuna loin with aioli, basil oil, and lime zest.',
        },
        prices: single('14,50 €'),
        allergens: nums(3, 4),
      },
    ],
  },
  {
    id: 'peques',
    title: { es: 'Para los más peques', en: 'For the little ones' },
    dishes: [
      // Gluten is missing from the PDF (client, 2026-12-16).
      { name: 'Solomillo con huevo frito y patatas', prices: single('10,50 €'), allergens: nums(1, 3) },
      { name: 'Pollo empanado con croquetas y patatas', prices: single('10,50 €'), allergens: nums(1, 3, 5, 7) },
    ],
  },
  {
    id: 'postres',
    title: { es: 'Postres', en: 'Desserts' },
    dishes: [
      { name: 'Coulant de chocolate', prices: single('6,50 €'), allergens: nums(1, 3, 7), dietary: ['vegetarian'] },
      { name: 'Tarta de queso casera', prices: single('6,50 €'), allergens: nums(1, 3, 7), dietary: ['vegetarian'] },
      { name: 'Tarta de galleta Lotus casera', prices: single('6,50 €'), allergens: nums(1, 3, 6, 7), dietary: ['vegetarian'] },
      {
        name: 'Torrija de brioche casera',
        description: { es: 'Con helado de vainilla.', en: 'Brioche torrija (Spanish-style French toast) with vanilla ice cream.' },
        prices: single('6,50 €'),
        allergens: nums(1, 3, 7),
        dietary: ['vegetarian'],
      },
    ],
  },
];

export const menuNotes = {
  es: [
    'Freímos en aceite común: los platos fritos pueden contener trazas de cacahuete y gluten. Ante cualquier alergia o intolerancia, consúltanos.',
    'IVA incluido en todos nuestros precios.',
    'Servicio de pan y picos: 1 € por comensal.',
    'Consúltanos para celebraciones y menús de grupo: 683 37 33 39.',
  ],
  en: [
    'We fry in shared oil: fried dishes may contain traces of peanut and gluten. If you have any allergy or intolerance, please ask us.',
    'VAT included in all our prices.',
    'Bread and picos service: €1 per guest.',
    'Ask us about celebrations and group menus: +34 683 37 33 39.',
  ],
};

// First price found in a "X,XX€" style string, as a plain number for Offer.price.
function parsePrice(raw: string): string | undefined {
  const match = raw.match(/(\d+(?:,\d+)?)/);
  return match ? match[1].replace(',', '.') : undefined;
}

// Schema.org Menu/MenuSection/MenuItem/Offer JSON-LD for the /menu page
// (CLAUDE.md 3: "Implement structured data — Menu and Offer where relevant").
export function buildMenuJsonLd(locale: 'es' | 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: locale === 'es' ? 'Carta' : 'Menu',
    hasMenuSection: menuSections.map((section) => ({
      '@type': 'MenuSection',
      name: section.title[locale],
      hasMenuItem: section.dishes.map((dish) => {
        const price = parsePrice(dish.prices[0]?.price ?? '');
        return {
          '@type': 'MenuItem',
          name: dish.name,
          ...(dish.description ? { description: dish.description[locale] } : {}),
          ...(price
            ? { offers: { '@type': 'Offer', price, priceCurrency: 'EUR' } }
            : {}),
        };
      }),
    })),
  } as const;
}
