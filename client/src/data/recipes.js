// src/data/recipes.js
export let recipes = [
  {
    id: "garlic-herb-lamb-chops",
    title: "Garlic Herb Lamb Chops",
    diet: "Keto",
    dietaryTags: ["Keto"],
    timeMinutes: 25,
    popular: true,
    summary: "Keto - 25 min",
    ingredients: [
      "Lamb chops: 8 rib or loin lamb chops (about 1.5-2 lbs total, roughly 1 inch thick)",
      "Garlic: 3-4 cloves, finely minced",
      "Fresh rosemary: 1-2 teaspoons, finely chopped",
      "Fresh thyme: 1-2 teaspoons, finely chopped (or fresh parsley for garnish)",
      "Olive oil: 2 tablespoons (for searing and coating the chops)",
      "Lemon juice or zest: 1 tablespoon lemon juice (or zest of half a lemon) to brighten the richness",
      "Kosher salt & freshly cracked black pepper: to taste"
    ],
    instructions: [
      "Prep and season the chops: Pat the lamb dry with paper towels, coat them with olive oil, and season both sides with kosher salt, black pepper, minced garlic, rosemary, and thyme.",
      "Heat the skillet: Warm a heavy skillet over medium-high heat until hot so the lamb gets a good crust without overcooking the center.",
      "Sear the lamb chops: Place the chops in the skillet and sear for about 3-4 minutes per side (adjusting slightly by thickness for medium-rare).",
      "Butter-baste and finish: Lower the heat slightly, add a knob of butter if using, spoon the melted herb butter and pan juices over the chops for the final minute, and add lemon juice right before removing.",
      "Rest before serving: Transfer the chops to a cutting board and let them rest for 5 minutes so the juices redistribute."
    ]
  },
  {
    id: "crispy-chickpeas-herb-bowl",
    title: "Crispy Chickpeas & Herb Bowl",
    diet: "Vegetarian",
    dietaryTags: ["Vegetarian", "Dairy-Free"],
    timeMinutes: 15,
    popular: true,
    summary: "Vegetarian - 15 min",
    ingredients: [
      "Chickpeas: 1 can (15 oz), drained, rinsed, and patted dry",
      "Fresh herbs: 1/2 cup mixed parsley, cilantro, and dill, chopped",
      "Olive oil: 2 tablespoons",
      "Lemon juice: 1 tablespoon",
      "Seasoning: 1/2 teaspoon cumin, salt, and black pepper to taste"
    ],
    instructions: [
      "Crisp the chickpeas: Heat olive oil in a skillet over medium-high heat and toast the chickpeas with cumin, salt, and pepper until golden and crisp.",
      "Toss with herbs and lemon: Remove from heat, stir in fresh chopped herbs and a squeeze of lemon juice.",
      "Serve warm: Spoon into a bowl and serve right away."
    ]
  }
];

export let dietaryFilters = ["Vegetarian", "Gluten-Free", "Dairy-Free", "Keto"];