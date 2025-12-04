import { Product, CategoryInfo } from "@/types";

export const categories: CategoryInfo[] = [
  {
    slug: "honey",
    name: "Honey",
    description: "Raw, unfiltered honey from hives nestled in wildflower meadows.",
  },
  {
    slug: "oils",
    name: "Oils",
    description: "Cold-pressed oils that preserve every nutrient nature intended.",
  },
  {
    slug: "preserves",
    name: "Preserves",
    description: "Traditional recipes, small-batch production, seasonal fruits.",
  },
  {
    slug: "grains",
    name: "Grains",
    description: "Heritage grains stone-milled to preserve their living nutrition.",
  },
  {
    slug: "spices",
    name: "Spices",
    description: "Single-origin spices with full, undiminished aromatics.",
  },
];

export const products: Product[] = [
  {
    id: "1",
    slug: "wild-meadow-honey",
    name: "Wild Meadow Honey",
    category: "honey",
    price: 24,
    description: "Raw wildflower honey from our mountain apiaries. Unheated, unfiltered, untouched by industrial processing.",
    longDescription: `Our Wild Meadow Honey comes from hives placed in high-altitude meadows where wildflowers bloom undisturbed by agricultural chemicals. The bees forage on clover, buckwheat, and dozens of native wildflowers, creating a honey with remarkable depth and complexity.

Each jar is filled directly from the centrifuge — never heated, never filtered beyond a simple strain to remove wax. This preserves the natural enzymes, pollen, and propolis that make raw honey so valuable.

The flavor profile shifts with the seasons: lighter and more floral in spring, deeper and more amber by autumn. Every spoonful connects you to a specific place and time.`,
    image: "/images/honey.png",
    images: [
      "/images/honey.png",
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&q=80",
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?w=800&q=80",
    ],
    origin: "Blue Ridge Mountains, Virginia",
    weight: "16 oz",
    ingredients: ["Raw wildflower honey"],
    tastingNotes: ["Floral", "Vanilla", "Light Amber"],
    featured: true,
    inStock: true,
  },
  {
    id: "2",
    slug: "first-press-olive-oil",
    name: "First Press Olive Oil",
    category: "oils",
    price: 32,
    description: "Single-estate olive oil pressed within hours of harvest. Certified organic, cold-extracted.",
    longDescription: `This olive oil comes from a single family estate in the foothills of the Sierra Nevada. The olives — a blend of Arbequina and Mission varieties — are harvested by hand and pressed within four hours, preserving the volatile compounds that define truly exceptional oil.

Cold extraction at temperatures below 80°F ensures that the polyphenols, antioxidants, and delicate flavor compounds remain intact. The result is an oil with a peppery finish, notes of fresh grass, and a clean, fruity character.

Use it for finishing dishes, dipping bread, or anywhere you want the oil to be a featured ingredient rather than a background player.`,
    image: "/images/olive-oil.png",
    images: [
      "/images/olive-oil.png",
      "https://images.unsplash.com/photo-1510627489930-0c1b0bfb6785?w=800&q=80",
    ],
    origin: "California Central Coast",
    weight: "500 ml",
    ingredients: ["Organic extra virgin olive oil"],
    tastingNotes: ["Peppery", "Fresh Grass", "Green Apple"],
    featured: true,
    inStock: true,
  },
  {
    id: "3",
    slug: "stone-ground-mustard",
    name: "Stone Ground Mustard",
    category: "preserves",
    price: 14,
    description: "Whole grain mustard made from heirloom seeds, aged in oak. Complex, earthy, unforgettable.",
    longDescription: `We source heirloom mustard seeds from a single farm in the Willamette Valley — brown and yellow varieties that have been grown on the same land for four generations. The seeds are stone-ground, leaving the texture coarse and the flavor full.

Aged for three months in retired wine barrels, the mustard develops a mellow complexity that balances heat with depth. Apple cider vinegar from local orchards provides the acidic backbone, while a touch of wildflower honey rounds out the profile.

Perfect with charcuterie, roasted meats, or stirred into vinaigrettes.`,
    image: "/images/mustard.png",
    images: [
      "/images/mustard.png",
    ],
    origin: "Oregon",
    weight: "8 oz",
    ingredients: ["Brown mustard seeds", "Yellow mustard seeds", "Apple cider vinegar", "Honey", "Sea salt"],
    tastingNotes: ["Earthy", "Tangy", "Medium Heat"],
    featured: true,
    inStock: true,
  },
  {
    id: "4",
    slug: "buckwheat-flour",
    name: "Buckwheat Flour",
    category: "grains",
    price: 12,
    description: "Stone-milled buckwheat with a deep, nutty character. Perfect for pancakes, soba, and hearty breads.",
    longDescription: `Despite its name, buckwheat is not a grain at all — it is a seed related to rhubarb and sorrel. This makes it naturally gluten-free while offering a protein profile that rivals traditional grains.

Our buckwheat comes from small farms in the northern plains, where the short growing season produces seeds with concentrated flavor. Stone-milling at low speeds preserves the oils and nutrients that roller-milling destroys.

The result is a flour with a distinctly earthy, almost cocoa-like depth. Use it for traditional buckwheat pancakes, blend it with wheat flour for complex breads, or make authentic soba noodles.`,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
    ],
    origin: "North Dakota",
    weight: "2 lb",
    ingredients: ["Organic buckwheat"],
    tastingNotes: ["Nutty", "Cocoa", "Toasted"],
    featured: false,
    inStock: true,
  },
  {
    id: "5",
    slug: "smoked-paprika",
    name: "Smoked Paprika",
    category: "spices",
    price: 16,
    description: "La Vera paprika, oak-smoked for weeks. Deep, sweet, with haunting smoke notes.",
    longDescription: `True pimentón de la Vera can only come from one place: the Vera region of western Spain, where a unique tradition of oak-smoking has been perfected over centuries.

The peppers are harvested by hand, then slowly dried over smoldering oak fires for two weeks. This patient process infuses them with a smoke character that is complex rather than aggressive — sweet, earthy, with notes of dried fruit and campfire.

A small amount transforms eggs, potatoes, soups, and roasted vegetables. It is the secret ingredient in countless Spanish dishes, from patatas bravas to proper paella.`,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
    ],
    origin: "La Vera, Spain",
    weight: "4 oz",
    ingredients: ["Oak-smoked sweet paprika peppers"],
    tastingNotes: ["Smoky", "Sweet", "Wood Fire"],
    featured: false,
    inStock: true,
  },
  {
    id: "6",
    slug: "wildflower-preserves",
    name: "Wildflower Berry Preserves",
    category: "preserves",
    price: 18,
    description: "A blend of foraged berries — elderberry, blackberry, wild blueberry — preserved with minimal sugar.",
    longDescription: `Each summer, we partner with foragers in the Pacific Northwest who gather wild berries from forests and meadows far from agricultural land. These berries have a concentration of flavor that cultivated varieties simply cannot match.

We cook the berries in small batches with organic cane sugar — just enough to preserve, never enough to dominate. The result is a preserve that tastes intensely of fruit, with the complex notes that only wild berries provide.

Spread it on fresh bread, swirl it into yogurt, or use it as a glaze for roasted poultry.`,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80",
    ],
    origin: "Pacific Northwest",
    weight: "10 oz",
    ingredients: ["Wild elderberries", "Wild blackberries", "Wild blueberries", "Organic cane sugar", "Lemon juice"],
    tastingNotes: ["Tart", "Jammy", "Forest Floor"],
    featured: false,
    inStock: true,
  },
  {
    id: "7",
    slug: "avocado-oil",
    name: "Cold-Pressed Avocado Oil",
    category: "oils",
    price: 28,
    description: "Buttery avocado oil with a high smoke point. Perfect for high-heat cooking and finishing.",
    longDescription: `Our avocado oil comes from Hass avocados grown in the volcanic soils of central Mexico. The fruit is pressed when fully ripe, extracting an oil that is deeply green and wonderfully rich.

With a smoke point above 500°F, this oil is ideal for searing, roasting, and high-heat sautéing — applications where olive oil would break down. Yet it is refined enough to use cold in dressings and marinades.

The flavor is subtle and buttery, supporting rather than competing with other ingredients.`,
    image: "https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=800&q=80",
    ],
    origin: "Michoacán, Mexico",
    weight: "500 ml",
    ingredients: ["Cold-pressed avocado oil"],
    tastingNotes: ["Buttery", "Mild", "Nutty"],
    featured: false,
    inStock: true,
  },
  {
    id: "8",
    slug: "heritage-wheat-berries",
    name: "Heritage Wheat Berries",
    category: "grains",
    price: 10,
    description: "Whole wheat berries from heirloom Red Fife wheat. Mill fresh or cook whole.",
    longDescription: `Red Fife is Canada's oldest wheat variety, brought to the country in 1842 and nearly lost to industrial agriculture. We source it from small farms committed to preserving this heritage grain.

Unlike modern wheat bred for yield and uniformity, Red Fife has a complex, nutty flavor with subtle sweetness. The berries can be cooked whole like rice, sprouted for salads, or milled fresh for bread with character.

These grains connect you to a time before wheat was standardized — when every region had its distinctive varieties, and bread tasted of place.`,
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80",
    ],
    origin: "Saskatchewan, Canada",
    weight: "2 lb",
    ingredients: ["Organic Red Fife wheat berries"],
    tastingNotes: ["Sweet", "Cinnamon", "Robust"],
    featured: false,
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getAllCategories(): CategoryInfo[] {
  return categories;
}
