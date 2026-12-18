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
    description: "Handheld street food for spectators and visitors eating between events.",
    order: 1,
    categories: [
      {
        id: "burgers",
        title: "Burgers",
        description: "Beef and chicken options for a busy food counter.",
        image: { src: "/pexels-enginakyurt-5374420.jpg", alt: "Freshly prepared burgers ready to serve", width: 1400, height: 1000 },
        order: 1,
        items: [
          { name: "Classic Beef Burger" },
          { name: "Cheeseburger", description: "A classic burger with melted cheese." },
          { name: "Bacon Cheeseburger", description: "A familiar favourite with bacon and cheese." },
          { name: "Chicken Burger" },
        ],
      },
      {
        id: "hot-dogs",
        title: "Hot dogs",
        description: "Easy to carry around the showground.",
        order: 2,
        items: [
          { name: "Classic Hot Dog" },
          { name: "Hot Dog with Onions", description: "Finished with a generous helping of onions." },
        ],
      },
      {
        id: "sides",
        title: "Sides",
        description: "To go with a burger or hot dog.",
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
    description: "Breakfast ideas for an early shift or the first race of the day.",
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
        description: "Breakfast combinations in a soft bap.",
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
    description: "Meat-free street food ideas for staff and visitors.",
    order: 3,
    categories: [
      {
        id: "meat-free-options",
        title: "Meat-free options",
        description: "Alternatives to the beef and chicken burgers.",
        order: 1,
        items: [
          { name: "Halloumi Burger" },
          { name: "Vegetable Burger" },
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
    description: "Hot and cold drinks for a day on site.",
    order: 4,
    categories: [
      {
        id: "hot-drinks",
        title: "Hot drinks",
        description: "Comforting cups for early starts and cooler days.",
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
