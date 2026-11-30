import type { Product, ProductCategory, RoastLevel, WeightOption } from '@/types'

/**
 * Centralised sample catalogue for the NOIRÉ storefront demo.
 * Ratings, review counts and stock levels are clearly labelled sample data.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'noire-ethiopia-yirgacheffe',
    slug: 'ethiopia-yirgacheffe',
    name: 'Ethiopia Yirgacheffe',
    origin: 'Yirgacheffe, Ethiopia',
    country: 'Ethiopia',
    category: ['Single Origin', 'Filter'],
    description:
      'From the birthplace of coffee, this heirloom lot from the Gedeo zone is a study in clarity. Meticulously washed and dried on raised beds, it pours like tea — luminous, floral and weightless — before unfolding into bergamot and stone-fruit sweetness. A benchmark cup for anyone curious about what light-roast specialty coffee can be.',
    shortDescription: 'Jasmine, bergamot and lemon zest in a delicate, tea-like cup.',
    flavorNotes: ['Jasmine', 'Bergamot', 'Lemon'],
    process: 'Washed',
    roast: 'Light',
    altitude: '1,900–2,200 masl',
    varietal: 'Heirloom (74110, 74112)',
    prices: { '250g': 22, '1kg': 76 },
    image: '/images/pexels-1693952-sq.jpg',
    imageAlt: 'Bag of Ethiopia Yirgacheffe whole bean specialty coffee beside scattered roasted beans',
    stock: 24,
    rating: 4.9,
    reviewCount: 182,
    featured: true,
    isNew: true,
    addedAt: '2026-10-18',
  },
  {
    id: 'noire-colombia-huila',
    slug: 'colombia-huila',
    name: 'Colombia Huila',
    origin: 'Huila, Colombia',
    country: 'Colombia',
    category: ['Single Origin', 'Filter', 'Espresso'],
    description:
      'Grown on steep Andean terraces in the Pitalito district, this Caturra and Castillo lot delivers the reassuring balance Huila is famous for. Ripe red apple acidity rounds into caramel sweetness with a soft chocolate finish. Versatile enough for filter, espresso or a milky morning cup — this is the house everyday coffee we drink most.',
    shortDescription: 'Red apple, caramel and cocoa in a perfectly balanced cup.',
    flavorNotes: ['Red Apple', 'Caramel', 'Chocolate'],
    process: 'Washed',
    roast: 'Medium',
    altitude: '1,500–1,800 masl',
    varietal: 'Caturra, Castillo',
    prices: { '250g': 19, '1kg': 66 },
    image: '/images/pexels-304871-sq.jpg',
    imageAlt: 'Colombia Huila coffee bag on a wooden table with a ceramic pour-over cup',
    stock: 40,
    rating: 4.7,
    reviewCount: 214,
    featured: true,
    isNew: false,
    addedAt: '2026-06-02',
  },
  {
    id: 'noire-brazil-cerrado',
    slug: 'brazil-cerrado',
    name: 'Brazil Cerrado',
    origin: 'Cerrado Mineiro, Brazil',
    country: 'Brazil',
    category: ['Single Origin', 'Espresso'],
    description:
      'Sun-dried on the patios of a family farm in the Cerrado Mineiro plateau, this Yellow Bourbon lot is low-acid, dense and deeply comforting. Hazelnut and milk chocolate lead, with a brown-sugar sweetness that carries through a syrupy body. Our go-to base for espresso and the backbone of every milk drink on the menu.',
    shortDescription: 'Hazelnut, milk chocolate and brown sugar — soft, sweet, syrupy.',
    flavorNotes: ['Hazelnut', 'Chocolate', 'Brown Sugar'],
    process: 'Natural',
    roast: 'Medium',
    altitude: '1,100–1,250 masl',
    varietal: 'Yellow Bourbon',
    prices: { '250g': 17, '1kg': 58 },
    image: '/images/pexels-2121210-sq.jpg',
    imageAlt: 'Brazil Cerrado coffee bag next to an espresso glass with rich crema',
    stock: 55,
    rating: 4.6,
    reviewCount: 167,
    featured: true,
    isNew: false,
    addedAt: '2026-04-15',
  },
  {
    id: 'noire-kenya-aa',
    slug: 'kenya-aa',
    name: 'Kenya AA',
    origin: 'Nyeri, Kenya',
    country: 'Kenya',
    category: ['Single Origin', 'Filter'],
    description:
      'Hand-sorted to AA grade at a Nyeri washing station fed by the Tana river tributaries, this SL28 and SL34 lot is intensity in a cup. Blackcurrant burst gives way to vivid citrus and a hibiscus-like floral finish, underpinned by the juicy, structured acidity Kenyan coffees are coveted for. Best brewed as filter to let the clarity speak.',
    shortDescription: 'Blackcurrant, bright citrus and hibiscus with juicy structure.',
    flavorNotes: ['Blackcurrant', 'Citrus', 'Hibiscus'],
    process: 'Washed',
    roast: 'Light',
    altitude: '1,700–1,950 masl',
    varietal: 'SL28, SL34',
    prices: { '250g': 24, '1kg': 84 },
    image: '/images/pexels-1693953-sq.jpg',
    imageAlt: 'Kenya AA specialty coffee bag surrounded by fresh coffee cherries',
    stock: 12,
    rating: 4.8,
    reviewCount: 98,
    featured: true,
    isNew: true,
    addedAt: '2026-09-27',
  },
  {
    id: 'noire-guatemala-antigua',
    slug: 'guatemala-antigua',
    name: 'Guatemala Antigua',
    origin: 'Antigua Valley, Guatemala',
    country: 'Guatemala',
    category: ['Single Origin', 'Filter', 'Espresso'],
    description:
      'Sheltered between three volcanoes in the Antigua valley, this honey-processed Bourbon ripens slowly in cool mountain air. The result is a cup of rare symmetry: cocoa depth, orange-bright acidity and a marzipan-almond sweetness that lingers. Volcanic soil and careful drying on partial shade give it a rounded, velvety texture.',
    shortDescription: 'Cocoa, orange peel and almond in a velvety, well-rounded cup.',
    flavorNotes: ['Cocoa', 'Orange', 'Almond'],
    process: 'Honey',
    roast: 'Medium',
    altitude: '1,550–1,700 masl',
    varietal: 'Bourbon, Pacamara',
    prices: { '250g': 21, '1kg': 72 },
    image: '/images/pexels-1292502-sq.jpg',
    imageAlt: 'Guatemala Antigua coffee bag with a slow-pour kettle brewing coffee',
    stock: 30,
    rating: 4.7,
    reviewCount: 141,
    featured: false,
    isNew: false,
    addedAt: '2026-07-11',
  },
  {
    id: 'noire-sumatra-mandheling',
    slug: 'sumatra-mandheling',
    name: 'Sumatra Mandheling',
    origin: 'North Sumatra, Indonesia',
    country: 'Indonesia',
    category: ['Single Origin', 'Espresso'],
    description:
      'From smallholder plots around Lintong, wet-hulled in the traditional Giling Basah method that gives Sumatran coffee its legendary depth. Dark chocolate and cedar open the cup, layered with warm spice and an earthy, full-bodied weight that stands up boldly to milk. For those who take their coffee low, slow and intense.',
    shortDescription: 'Dark chocolate, cedar and baking spice — full-bodied and earthy.',
    flavorNotes: ['Dark Chocolate', 'Cedar', 'Spice'],
    process: 'Wet Hulled',
    roast: 'Dark',
    altitude: '1,300–1,500 masl',
    varietal: 'Ateng, Jember, Bourbon',
    prices: { '250g': 20, '1kg': 69 },
    image: '/images/pexels-1373965-sq.jpg',
    imageAlt: 'Sumatra Mandheling coffee bag on dark stone with freshly ground coffee',
    stock: 0,
    rating: 4.5,
    reviewCount: 122,
    featured: false,
    isNew: false,
    addedAt: '2026-03-08',
  },
]

/* ── Derived constants & helpers (single source of truth) ───────────── */

export const WEIGHT_OPTIONS: WeightOption[] = ['250g', '1kg']
export const ROAST_LEVELS: RoastLevel[] = ['Light', 'Medium', 'Dark']
export const CATEGORIES: ProductCategory[] = ['Single Origin', 'Filter', 'Espresso']

export const PRICE_MIN = Math.min(...PRODUCTS.map((p) => p.prices['250g']))
export const PRICE_MAX = Math.max(...PRODUCTS.map((p) => p.prices['1kg']))

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}
