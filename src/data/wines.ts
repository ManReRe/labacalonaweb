import type { AllergenCode } from './allergens';

// Transcribed from the client's 2026 wine list
// (Menu/Carta_Vinos_La_Bacalona_2026.pdf). Tasting notes the PDF prints only
// in English are translated here.
//
// "Rioja de la Casa" is back (client-confirmed 2026-12-16) after having been
// removed in an earlier version of the list.
//
// Everything declares sulphites, as the PDF states.
const SULPHITES: AllergenCode[] = ['sulphites'];

export interface WineGlassBottle {
  glass?: string;
  bottle?: string;
}

export interface Wine {
  name: string;
  grape?: { es: string; en: string };
  origin?: { es: string; en: string };
  aging?: { es: string; en: string };
  notes?: { es: string; en: string };
  prices: WineGlassBottle;
  allergens: AllergenCode[];
}

export interface WineSection {
  id: string;
  title: { es: string; en: string };
  wines: Wine[];
}

export const wineSections: WineSection[] = [
  {
    id: 'ribera-guadiana',
    title: { es: 'Tintos D.O. Ribera del Guadiana', en: 'Reds, D.O. Ribera del Guadiana' },
    wines: [
      {
        name: 'Palacio Quemado Crianza',
        grape: { es: 'Tempranillo y Petit Verdot', en: 'Tempranillo and Petit Verdot' },
        aging: { es: '9 meses en barrica de roble americano', en: '9 months in American oak barrel' },
        prices: { glass: '4,30 €', bottle: '27 €' },
        allergens: SULPHITES,
      },
      {
        name: 'La Zarcita «Vino de Autor»',
        grape: { es: 'Garnacha Tintorera y Syrah', en: 'Garnacha Tintorera and Syrah' },
        aging: { es: '8 meses en fudres de roble francés de 500 y 5.000 L', en: '8 months in 500 L and 5,000 L French oak vats' },
        prices: { bottle: '29 €' },
        allergens: SULPHITES,
      },
      {
        name: 'La Raya',
        grape: { es: 'Trincadeira Preta', en: 'Trincadeira Preta' },
        origin: { es: 'V.T. Extremadura', en: 'V.T. Extremadura' },
        aging: { es: '14 meses en fudre de roble francés', en: '14 months in a French oak vat' },
        prices: { bottle: '42 €' },
        allergens: SULPHITES,
      },
    ],
  },
  {
    id: 'ribera-duero',
    title: { es: 'Tintos D.O. Ribera del Duero', en: 'Reds, D.O. Ribera del Duero' },
    wines: [
      {
        name: 'Rippa Dorii Roble',
        grape: { es: 'Tempranillo', en: 'Tempranillo' },
        aging: { es: '7 meses en barrica de roble', en: '7 months in oak barrel' },
        prices: { glass: '3,60 €', bottle: '19 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Celeste Roble',
        grape: { es: 'Tinto Fino', en: 'Tinto Fino (Tempranillo)' },
        aging: { es: '3 meses en barrica de roble', en: '3 months in oak barrel' },
        prices: { glass: '3,90 €', bottle: '21 €' },
        allergens: SULPHITES,
      },
    ],
  },
  {
    id: 'rioja',
    title: { es: 'Tintos D.O.Ca. Rioja', en: 'Reds, D.O.Ca. Rioja' },
    wines: [
      {
        name: 'Rioja de la Casa',
        notes: { es: 'Tinto de la casa', en: 'House red wine' },
        prices: { glass: '2,70 €', bottle: '14 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Ontañón Crianza',
        grape: { es: '90% Tempranillo, 10% Garnacha', en: '90% Tempranillo, 10% Garnacha' },
        aging: { es: '12 meses en roble americano (60%) y francés (40%)', en: '12 months in American (60%) and French (40%) oak' },
        prices: { glass: '3,60 €', bottle: '20 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Ontañón Antología',
        grape: { es: '75% Tempranillo, 15% Graciano, 10% Garnacha', en: '75% Tempranillo, 15% Graciano, 10% Garnacha' },
        aging: { es: 'Edición limitada. Larga crianza en barrica de roble.', en: 'Limited edition. Long oak ageing.' },
        prices: { bottle: '27 €' },
        allergens: SULPHITES,
      },
    ],
  },
  {
    id: 'blancos',
    title: { es: 'Vinos blancos', en: 'White wines' },
    wines: [
      {
        name: 'Pámpano Verdejo',
        grape: { es: '100% Verdejo', en: '100% Verdejo' },
        origin: { es: 'D.O. Rueda', en: 'D.O. Rueda' },
        notes: { es: 'Fresco y afrutado', en: 'Fresh and fruity' },
        prices: { glass: '3,50 €', bottle: '18 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Rippa Dorii Verdejo',
        grape: { es: '100% Verdejo', en: '100% Verdejo' },
        origin: { es: 'D.O. Rueda', en: 'D.O. Rueda' },
        notes: { es: 'Vivo y aromático', en: 'Crisp and aromatic' },
        prices: { glass: '3,80 €', bottle: '21 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Semidulce «La Mona»',
        grape: { es: 'Moscatel y Verdejo', en: 'Moscatel and Verdejo' },
        origin: { es: 'Ciudad Real', en: 'Ciudad Real' },
        notes: { es: 'Ecológico, semidulce', en: 'Organic, semi-sweet' },
        prices: { glass: '3,50 €', bottle: '18 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Albariño',
        notes: { es: 'Fresco y aromático', en: 'Fresh and aromatic' },
        prices: { glass: '3,80 €', bottle: '24 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Frizzante Quinto Pino',
        notes: { es: 'Blanco de aguja', en: 'Lightly sparkling white' },
        prices: { glass: '3,50 €', bottle: '18 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Triana Spritz 5,5º',
        grape: { es: 'Manzanilla La Gitana', en: 'Manzanilla La Gitana' },
        notes: { es: 'Con aromas de hierbabuena y notas cítricas', en: 'Sherry spritz with mint and citrus' },
        prices: { glass: '4 €', bottle: '18 €' },
        allergens: SULPHITES,
      },
    ],
  },
  {
    id: 'generosos',
    title: { es: 'Generosos', en: 'Sherry & fortified wines' },
    wines: [
      {
        name: 'Manzanilla Elías',
        notes: { es: 'Seca, viva y salina', en: 'Dry, crisp and salty' },
        prices: { glass: '2,50 €', bottle: '15 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Fino Tío Pepe',
        notes: { es: 'Seco, pálido y ligero', en: 'Dry, pale and light' },
        prices: { glass: '3 €', bottle: '17 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Oloroso Seco',
        notes: { es: 'Seco, con notas de frutos secos y mucho cuerpo', en: 'Dry, nutty and full-bodied' },
        prices: { glass: '3,20 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Palo Cortado',
        notes: { es: 'Seco, complejo y elegante', en: 'Dry, complex and elegant' },
        prices: { glass: '4,20 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Solera 1847 Cream',
        notes: { es: 'Cream semidulce', en: 'Medium-sweet cream sherry' },
        prices: { glass: '3,20 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Canasta Cream',
        notes: { es: 'Cream dulce', en: 'Sweet cream sherry' },
        prices: { glass: '3 €', bottle: '18,50 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Pedro Ximénez',
        notes: { es: 'Vino dulce de postre', en: 'Sweet dessert wine' },
        prices: { glass: '2,80 €' },
        allergens: SULPHITES,
      },
      {
        name: 'Vermut de bodega',
        notes: { es: 'Vermut tradicional de barril', en: 'Traditional cask vermouth' },
        prices: { glass: '3,60 €' },
        allergens: SULPHITES,
      },
    ],
  },
];

export const wineNotes = {
  es: 'IVA incluido en todos nuestros precios. Bebe con moderación.',
  en: 'VAT included in all our prices. Please drink responsibly.',
};
