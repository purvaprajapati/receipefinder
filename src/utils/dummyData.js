export const MOCK_RECIPES = [
  {
    id: "rec_1",
    title: "Classic Butter Chicken (Murgh Makhani)",
    category: "Dinner",
    cuisine: "Indian",
    difficulty: "Medium",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    calories: 480,
    rating: 4.9,
    popularity: 98,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/a03U45jFxOI",
    authorName: "Chef Ranveer",
    tags: ["High Protein", "Indian", "Dinner"],
    diets: ["High Protein"],
    nutrients: {
      calories: "480 kcal",
      protein: "38g",
      carbs: "12g",
      fat: "32g"
    },
    ingredients: [
      { name: "Chicken breast, cubed", quantity: 800, unit: "g" },
      { name: "Yogurt", quantity: 1, unit: "cup" },
      { name: "Lemon juice", quantity: 2, unit: "tbsp" },
      { name: "Garam Masala", quantity: 2, unit: "tsp" },
      { name: "Butter", quantity: 50, unit: "g" },
      { name: "Heavy Cream", quantity: 0.5, unit: "cup" },
      { name: "Tomato Puree", quantity: 2, unit: "cups" },
      { name: "Ginger-Garlic Paste", quantity: 2, unit: "tbsp" },
      { name: "Kashmiri Red Chili", quantity: 1.5, unit: "tsp" },
      { name: "Dried Fenugreek Leaves (Kasuri Methi)", quantity: 1, unit: "tsp" }
    ],
    instructions: [
      "Marinate chickens in yogurt, lemon juice, ginger-garlic paste, garam masala, and chili powder for at least 30 minutes.",
      "Heat a large skillet, cook the marinated chicken cubes in batches until golden brown, then remove and set aside.",
      "In the same skillet, melt butter and add tomato puree, ginger-garlic paste, Kashmiri chili, and cook for 10 minutes until oil separates.",
      "Reduce heat, pour in heavy cream and stir well to form a silky, smooth orange gravy.",
      "Add cooked chicken back into the gravy and simmer on low heat for an additional 10 minutes.",
      "Rub dried fenugreek leaves (kasuri methi) between palms and sprinkle on top to finish."
    ],
    tips: [
      "Let the chicken marinate overnight for maximum flavor penetration.",
      "Adjust cream level to customize rich gravy thickness."
    ],
    reviews: [
      { id: "rev_1", username: "Alice_K", rating: 5, comment: "Absolutely marvelous! Better than restaurant quality.", date: "2026-05-20" },
      { id: "rev_2", username: "GourmetGuru", rating: 4.8, comment: "Gravy is perfectly rich. Highly recommended.", date: "2026-05-22" }
    ]
  },
  {
    id: "rec_2",
    title: "Tuscan Garlic Cream Pasta",
    category: "Dinner",
    cuisine: "Italian",
    difficulty: "Easy",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    calories: 550,
    rating: 4.8,
    popularity: 92,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/5a0U7e54F2E",
    authorName: "Chef Marco",
    tags: ["Italian", "Dinner", "Vegetarian"],
    diets: ["Vegetarian"],
    nutrients: {
      calories: "550 kcal",
      protein: "14g",
      carbs: "62g",
      fat: "28g"
    },
    ingredients: [
      { name: "Penne or Fettuccine", quantity: 250, unit: "g" },
      { name: "Heavy Cream", quantity: 1, unit: "cup" },
      { name: "Parmesan Cheese, grated", quantity: 0.5, unit: "cup" },
      { name: "Garlic, minced", quantity: 4, unit: "cloves" },
      { name: "Sun-dried tomatoes", quantity: 0.5, unit: "cup" },
      { name: "Fresh Baby Spinach", quantity: 2, unit: "cups" },
      { name: "Olive oil", quantity: 2, unit: "tbsp" },
      { name: "Salt and Black Pepper", quantity: 1, unit: "pinch" }
    ],
    instructions: [
      "Boil salted water in a large pot and cook pasta according to package directions (al dente). Save 1 cup of pasta water.",
      "Heat olive oil in a pan, sauté minced garlic and sun-dried tomatoes for about 2 minutes until fragrant.",
      "Add baby spinach and cook until wilted, then pour in heavy cream and bring to a light simmer.",
      "Stir in grated parmesan cheese and cook on low heat until sauce thickens into a rich, creamy consistency.",
      "Toss the cooked pasta into the creamy sauce. Pour in splashes of saved pasta water to reach silky texture if needed.",
      "Season with salt and generous cracked black pepper, serve hot."
    ],
    tips: [
      "Grate fresh Parmesan instead of pre-packaged cheese for a smooth melt.",
      "You can add chicken strips or shrimp for extra protein."
    ],
    reviews: [
      { id: "rev_3", username: "PastaLover", rating: 5, comment: "Extremely simple and delicious! Ready in 20 minutes.", date: "2026-05-24" }
    ]
  },
  {
    id: "rec_3",
    title: "Keto Avocado Chicken Salad Bowl",
    category: "Lunch",
    cuisine: "Mexican",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    calories: 410,
    rating: 4.7,
    popularity: 88,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/5a0U7e54F2E",
    authorName: "Chef Sally",
    tags: ["Keto", "Low Carb", "Gluten Free", "Mexican", "Lunch"],
    diets: ["Keto", "Low Carb", "Gluten Free", "Dairy Free"],
    nutrients: {
      calories: "410 kcal",
      protein: "32g",
      carbs: "6g",
      fat: "29g"
    },
    ingredients: [
      { name: "Cooked Chicken Breast, shredded", quantity: 300, unit: "g" },
      { name: "Ripe Avocado, diced", quantity: 1, unit: "piece" },
      { name: "Red Onion, finely chopped", quantity: 0.25, unit: "cup" },
      { name: "Cherry Tomatoes, halved", quantity: 0.5, unit: "cup" },
      { name: "Cilantro, chopped", quantity: 2, unit: "tbsp" },
      { name: "Lime juice", quantity: 2, unit: "tbsp" },
      { name: "Olive oil", quantity: 1, unit: "tbsp" },
      { name: "Salt and Pepper", quantity: 1, unit: "pinch" }
    ],
    instructions: [
      "In a large bowl, place the shredded chicken, diced avocado, red onion, cherry tomatoes, and fresh cilantro.",
      "Drizzle fresh lime juice and premium extra virgin olive oil over the ingredients.",
      "Gently toss the mixture so the avocado lightly coats the chicken without getting completely mashed.",
      "Season with salt and pepper to taste. Best served chilled immediately."
    ],
    tips: [
      "Squeeze fresh lime juice immediately onto avocado to prevent it from turning brown.",
      "Add a splash of hot sauce or sliced jalapeños for a spicy Mexican kick."
    ],
    reviews: [
      { id: "rev_4", username: "KetoKing", rating: 5, comment: "This is my weekly lunch staple! Creamy, satisfying, and low carb.", date: "2026-05-25" }
    ]
  },
  {
    id: "rec_4",
    title: "Vegan Chickpea & Spinach Curry",
    category: "Lunch",
    cuisine: "Indian",
    difficulty: "Easy",
    prepTime: 10,
    cookTime: 20,
    servings: 3,
    calories: 320,
    rating: 4.6,
    popularity: 85,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/5a0U7e54F2E",
    authorName: "Chef Ranveer",
    tags: ["Vegan", "Vegetarian", "Gluten Free", "Indian", "Lunch"],
    diets: ["Vegan", "Vegetarian", "Gluten Free", "Dairy Free"],
    nutrients: {
      calories: "320 kcal",
      protein: "12g",
      carbs: "45g",
      fat: "10g"
    },
    ingredients: [
      { name: "Canned Chickpeas, rinsed and drained", quantity: 400, unit: "g" },
      { name: "Spinach leaves", quantity: 3, unit: "cups" },
      { name: "Coconut Milk", quantity: 1, unit: "can" },
      { name: "Crushed Tomatoes", quantity: 1, unit: "can" },
      { name: "Onion, diced", quantity: 1, unit: "piece" },
      { name: "Garlic, minced", quantity: 3, unit: "cloves" },
      { name: "Ginger, grated", quantity: 1, unit: "tbsp" },
      { name: "Curry Powder", quantity: 1.5, unit: "tbsp" },
      { name: "Cumin Powder", quantity: 1, unit: "tsp" },
      { name: "Olive oil", quantity: 1, unit: "tbsp" }
    ],
    instructions: [
      "Heat olive oil in a deep pot. Sauté chopped onion, minced garlic, and grated ginger until onions are translucent.",
      "Add curry powder and cumin powder, stirring quickly for 1 minute to toast spices and release essential oils.",
      "Pour in rinsed chickpeas, crushed tomatoes, and stir to coat chickpea grains with hot spice base.",
      "Pour in smooth coconut milk and bring to a simmer. Cook uncovered on medium-low for 15 minutes so flavors meld.",
      "Stir in fresh spinach leaves, cooking for 2-3 minutes until completely wilted and tender.",
      "Serve warm alongside brown rice, quinoa, or flatbread."
    ],
    tips: [
      "Mash a handful of chickpeas with a spoon to thicken the coconut curry gravy naturally.",
      "Top with fresh squeezed lime juice and fresh coriander leaves."
    ],
    reviews: [
      { id: "rev_5", username: "PlantPowered", rating: 4.5, comment: "Lovely curry, fast to cook and very filling.", date: "2026-05-26" }
    ]
  },
  {
    id: "rec_5",
    title: "Sichuan Spicy Mapo Tofu",
    category: "Dinner",
    cuisine: "Chinese",
    difficulty: "Hard",
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    calories: 290,
    rating: 4.8,
    popularity: 90,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/5a0U7e54F2E",
    authorName: "Chef Chen",
    tags: ["Chinese", "Dinner", "Low Carb"],
    diets: ["Low Carb", "Vegetarian"],
    nutrients: {
      calories: "290 kcal",
      protein: "18g",
      carbs: "10g",
      fat: "19g"
    },
    ingredients: [
      { name: "Soft/Silken Tofu, cubed", quantity: 450, unit: "g" },
      { name: "Minced Shiitake Mushrooms (or beef)", quantity: 100, unit: "g" },
      { name: "Sichuan Doubanjiang (chili bean paste)", quantity: 2, unit: "tbsp" },
      { name: "Sichuan Peppercorn Powder", quantity: 1, unit: "tsp" },
      { name: "Garlic, minced", quantity: 3, unit: "cloves" },
      { name: "Ginger, minced", quantity: 1, unit: "tbsp" },
      { name: "Soy sauce", quantity: 1, unit: "tbsp" },
      { name: "Chili Oil", quantity: 2, unit: "tbsp" },
      { name: "Green onions, chopped", quantity: 2, unit: "stalks" },
      { name: "Cornstarch slurry (slurry)", quantity: 2, unit: "tbsp" }
    ],
    instructions: [
      "Bring water to a gentle boil, slide in tofu cubes and simmer with a pinch of salt for 2 minutes to strengthen texture. Drain gently.",
      "Heat chili oil in a wok. Fry minced mushrooms, ginger, and garlic until lightly browned and dry.",
      "Stir in Doubanjiang (chili bean paste) and sauté until oil becomes red and aromatic.",
      "Pour in 1 cup of vegetable broth, soy sauce, and slide in the blanched tofu cubes. Simmer gently on low heat for 5 minutes.",
      "Drizzle cornstarch slurry in three small batches to thicken sauce without crushing fragile tofu.",
      "Transfer to deep bowl, sprinkle generous Sichuan peppercorn powder and fresh green scallions for a hot numbing finish."
    ],
    tips: [
      "Be gentle when tossing the tofu to prevent it from crumbling.",
      "The blanched tofu trick prevents the cubes from breaking during cooking."
    ],
    reviews: [
      { id: "rev_6", username: "WokMaster", rating: 5, comment: "Numbing and spicy! Perfect execution of authentic Sichuan cuisine.", date: "2026-05-27" }
    ]
  },
  {
    id: "rec_6",
    title: "Gluten-Free Berry Avocado Smoothie",
    category: "Breakfast",
    cuisine: "American",
    difficulty: "Easy",
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    calories: 240,
    rating: 4.5,
    popularity: 76,
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/5a0U7e54F2E",
    authorName: "Chef Sally",
    tags: ["Gluten Free", "Breakfast", "Vegan", "Vegetarian", "Low Carb"],
    diets: ["Gluten Free", "Vegan", "Vegetarian", "Low Carb", "Dairy Free"],
    nutrients: {
      calories: "240 kcal",
      protein: "4g",
      carbs: "18g",
      fat: "16g"
    },
    ingredients: [
      { name: "Frozen Mixed Berries", quantity: 1, unit: "cup" },
      { name: "Half Avocado", quantity: 0.5, unit: "piece" },
      { name: "Unsweetened Almond Milk", quantity: 1.5, unit: "cups" },
      { name: "Chia Seeds", quantity: 1, unit: "tbsp" },
      { name: "Maple Syrup or Stevia", quantity: 1, unit: "tbsp" }
    ],
    instructions: [
      "Place all ingredients (frozen berries, avocado flesh, almond milk, chia seeds, and sweetener) in a high-speed blender.",
      "Blend on high speed for 1-2 minutes until thick, velvety, and completely lump-free.",
      "Adjust consistency by pouring more almond milk if preferred, or add ice to freeze further.",
      "Pour into tall glass, garnish with a couple of fresh raspberries or chia seeds on top."
    ],
    tips: [
      "Use very ripe avocado to get a rich texture with no raw green taste.",
      "Add a scoop of plant protein powder for an energizing breakfast boost."
    ],
    reviews: [
      { id: "rev_7", username: "BerryBoost", rating: 4, comment: "Super rich and not too sweet. Ideal morning kickstart.", date: "2026-05-28" }
    ]
  },
  {
    id: "rec_7",
    title: "Gluten-Free Chocolate Lava Cake",
    category: "Dessert",
    cuisine: "American",
    difficulty: "Medium",
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    calories: 420,
    rating: 4.9,
    popularity: 95,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/5a0U7e54F2E",
    authorName: "Chef Sally",
    tags: ["Gluten Free", "Dessert", "Vegetarian"],
    diets: ["Gluten Free", "Vegetarian"],
    nutrients: {
      calories: "420 kcal",
      protein: "6g",
      carbs: "38g",
      fat: "26g"
    },
    ingredients: [
      { name: "Dark Chocolate Chips (60%+)", quantity: 100, unit: "g" },
      { name: "Butter", quantity: 4, unit: "tbsp" },
      { name: "Egg", quantity: 1, unit: "whole" },
      { name: "Egg Yolk", quantity: 1, unit: "piece" },
      { name: "Sugar", quantity: 2, unit: "tbsp" },
      { name: "Almond Flour", quantity: 2, unit: "tbsp" },
      { name: "Cocoa Powder", quantity: 1, unit: "tsp" },
      { name: "Salt", quantity: 1, unit: "pinch" }
    ],
    instructions: [
      "Preheat oven to 400°F (200°C). Grease two small ramekins and dust inside with dark cocoa powder.",
      "Melt dark chocolate chips and butter together in microwave in 30-second bursts until completely smooth.",
      "In a separate bowl, whisk whole egg, egg yolk, sugar, and a pinch of salt using hand mixer until fluffy and pale.",
      "Gently fold the melted chocolate mixture and almond flour into egg base using spatula until fully incorporated.",
      "Divide batter equally between rams. Bake for 10-12 minutes until edges are set but centers are soft.",
      "Let cool for 1 minute, invert onto dessert plates, dust with powdered sugar, and serve with vanilla ice cream."
    ],
    tips: [
      "Do not overbake, or the center will solidify and lose its signature liquid lava flow.",
      "Dusting ramekins with cocoa powder instead of flour prevents white spots on the finished cake."
    ],
    reviews: [
      { id: "rev_8", username: "Chocoholic", rating: 5, comment: "Incredibly molten and decadent. Can't believe it's gluten-free!", date: "2026-05-28" }
    ]
  }
];

export const MOCK_CHEFS = [
  { id: "chef_1", name: "Chef Ranveer", bio: "Traditional Indian culinary artist with 15 years experience.", followers: 12400, recipesCount: 42, avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=150&q=80" },
  { id: "chef_2", name: "Chef Marco", bio: "Gourmet Italian master specializing in hand-rolled pasta.", followers: 8900, recipesCount: 28, avatar: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=150&q=80" },
  { id: "chef_3", name: "Chef Sally", bio: "Health expert developing nutritious keto and vegan recipes.", followers: 15100, recipesCount: 35, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" },
  { id: "chef_4", name: "Chef Chen", bio: "Spicy Sichuan food pioneer teaching wok secrets.", followers: 9400, recipesCount: 19, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" }
];
