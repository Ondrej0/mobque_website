export type MenuItem = {
  name: string;
  description?: string;
  price?: string;
  dietaryLabels?: readonly string[];
};

export type MenuCategory = {
  id: string;
  title: string;
  description?: string;
  image?: { src: string; alt: string; width: number; height: number };
  items: readonly MenuItem[];
  order: number;
};

export type CateringMenu = {
  id: string;
  name: string;
  description: string;
  categories: readonly MenuCategory[];
  order: number;
};

/**
 * Provisional menu content only. Replace this configuration as offerings are
 * confirmed; the selector and presentation adapt to its menus and categories.
 */
export const cateringMenus = [
  {
    id: "main",
    name: "Main menu",
    description: "A generous, crowd-pleasing starting point for gatherings of all kinds.",
    order: 1,
    categories: [
      {
        id: "burgers",
        title: "Burgers",
        description: "Made to order and served simply, with plenty of room to tailor the final selection around your event.",
        image: { src: "/pexels-enginakyurt-5374420.jpg", alt: "Freshly prepared burgers ready to serve", width: 1400, height: 1000 },
        order: 1,
        items: [
          { name: "Classic Beef Burger", description: "A straightforward, generously filled burger." },
          { name: "Cheeseburger", description: "A classic burger with melted cheese." },
          { name: "Bacon Cheeseburger", description: "A familiar favourite with bacon and cheese." },
          { name: "Chicken Burger", description: "A chicken option for a varied crowd." },
        ],
      },
      {
        id: "hot-dogs",
        title: "Hot dogs",
        description: "Easy-going favourites for informal events and busy service periods.",
        order: 2,
        items: [
          { name: "Classic Hot Dog", description: "A simple event-day staple." },
          { name: "Hot Dog with Onions", description: "Finished with a generous helping of onions." },
        ],
      },
      {
        id: "sides",
        title: "Sides",
        description: "The additions that make a menu feel complete.",
        order: 3,
        items: [
          { name: "Chips" },
          { name: "Loaded Fries", description: "Fries with a choice of suitable toppings." },
        ],
      },
    ],
  },
  {
    id: "breakfast",
    name: "Breakfast menu",
    description: "A relaxed way to get an early start off to a good one.",
    order: 2,
    categories: [
      {
        id: "breakfast-rolls",
        title: "Breakfast rolls",
        description: "Warm, straightforward breakfast options for mornings on site.",
        image: { src: "/pexels-sheelu-cyriac-1146481451-25068361.jpg", alt: "A hearty breakfast plate prepared for guests", width: 1400, height: 1000 },
        order: 1,
        items: [
          { name: "Bacon Roll" },
          { name: "Sausage Roll" },
          { name: "Egg Roll" },
        ],
      },
      {
        id: "breakfast-baps",
        title: "Breakfast baps",
        description: "A little more to hold onto before the day gets moving.",
        order: 2,
        items: [
          { name: "Breakfast Bap" },
          { name: "Bacon and Egg Bap" },
        ],
      },
    ],
  },
  {
    id: "vegetarian",
    name: "Vegetarian menu",
    description: "Meat-free choices to discuss and shape around your guest list.",
    order: 3,
    categories: [
      {
        id: "meat-free-options",
        title: "Meat-free options",
        description: "Satisfying choices designed to sit naturally alongside the rest of your catering.",
        image: { src: "/pexels-zubephotography-40864108.jpg", alt: "Freshly prepared vegetarian dish ready to serve", width: 1400, height: 1000 },
        order: 1,
        items: [
          { name: "Halloumi Burger", description: "A meat-free burger option." },
          { name: "Vegetable Burger", description: "A vegetable-based burger option." },
        ],
      },
      {
        id: "vegetarian-sides",
        title: "Sides",
        order: 2,
        items: [
          { name: "Chips" },
          { name: "Seasonal Salad", description: "A fresh side option, subject to the final menu." },
        ],
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks menu",
    description: "A concise drinks selection to complement the food and the occasion.",
    order: 4,
    categories: [
      {
        id: "hot-drinks",
        title: "Hot drinks",
        description: "Comforting cups for early starts and cooler days.",
        image: { src: "/pexels-thisismitchhere-17201458.jpg", alt: "Close-up of freshly served food at a catering event", width: 1400, height: 1000 },
        order: 1,
        items: [
          { name: "Tea" },
          { name: "Coffee" },
        ],
      },
      {
        id: "cold-drinks",
        title: "Cold drinks",
        order: 2,
        items: [
          { name: "Soft Drinks" },
          { name: "Bottled Water" },
        ],
      },
    ],
  },
] as const satisfies readonly CateringMenu[];

export const orderedCateringMenus = [...cateringMenus].sort((first, second) => first.order - second.order);

export function findCateringMenu(id: string | undefined) {
  return orderedCateringMenus.find((menu) => menu.id === id) ?? orderedCateringMenus[0];
}
