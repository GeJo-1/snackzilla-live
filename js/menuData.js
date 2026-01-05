const menuData = [
    // --- MEALS ---
    {
        id: "meal_01",
        name: "Jollof with Chicken",
        category: "meals",
        price: 50, // Update price as needed
        description: "Smoky jollof served with a side of fresh salad and ripe fried plantain.",
        image: "assets/images/food/jollof.png", 
        tags: ["Bestseller", "Spicy"],
        available: true
    },
    {
        id: "meal_02",
        name: "Bang Bang Chicken Bowl",
        category: "meals",
        price: 65,
        description: "Spicy, crispy chicken pieces atop seasoned rice, complemented by sweet fried plantain.",
        image: "assets/images/food/bang.png",
        tags: ["Spicy", "Chef's Pick"],
        available: true
    },
    {
        id: "meal_03",
        name: "Honey Chipotle Chicken",
        category: "meals",
        price: 65,
        description: "Tender, smoky-sweet chicken cuts served with a hearty side of fried plantains.",
        image: "assets/images/food/honey.png",
        tags: ["Sweet & Smoky"],
        available: true
    },
    {
        id: "meal_04",
        name: "Chicken Wraps",
        category: "meals",
        price: 45,
        description: "Grilled chicken, crunchy vegetables, and savory sauces wrapped in soft tortillas.",
        image: "assets/images/food/wraps.png",
        tags: ["Light"],
        available: true
    },
    {
        id: "meal_05",
        name: "Orange Chicken Rice Bowl",
        category: "meals",
        price: 60,
        description: "Tender chicken glazed in zesty orange sauce, served over fluffy rice with stir-fried veggies.",
        image: "assets/images/food/orange.png",
        tags: ["Zesty"],
        available: true
    },

    // --- DRINKS ---
    {
        id: "drink_01",
        name: "Sobolo",
        category: "drinks",
        price: 15,
        description: "A refreshing hibiscus-based beverage, rich in antioxidants.",
        image: "assets/images/food/sobolo.png",
        tags: ["Natural"],
        available: true
    },
    {
        id: "drink_02",
        name: "Power Juice (Beet+Ginger)",
        category: "drinks",
        price: 20,
        description: "Beet + Apple + Carrot + Ginger. A nutrient-dense powerhouse.",
        image: "assets/images/food/beet.png",
        tags: ["Detox"],
        available: true
    },
    {
        id: "drink_03",
        name: "Vanilla Millet Shake",
        category: "drinks",
        price: 25,
        description: "Creamy, nourishing, and lactose-free. Made from millet and natural vanilla.",
        image: "assets/images/food/millet.png",
        tags: ["Lactose-Free", "Vegan"],
        available: true
    },
    {
        id: "drink_04",
        name: "Snackzilla Craft Ginger Ale",
        category: "drinks",
        price: 18,
        description: "Bold blend of real ginger and citrus. Naturally fizzy with a spicy kick.",
        image: "assets/images/food/ginger.png",
        tags: ["Fizzy", "Spicy"],
        available: true
    },

    // --- DESSERTS ---
    {
        id: "des_01",
        name: "Fudgy Brownies",
        category: "desserts",
        price: 25,
        description: "Moist, flavorful cakes cut into easy-to-serve portions.",
        image: "assets/images/food/brownies.png",
        tags: ["Chocolate"],
        available: true
    },
    {
        id: "des_02",
        name: "Choco Chip Cookies",
        category: "desserts",
        price: 20,
        description: "Classic cookies with a generous amount of rich chocolate chips.",
        image: "assets/images/food/cookies.png",
        tags: [],
        available: true
    },
    {
        id: "des_03",
        name: "Oatmeal Raisin Choco",
        category: "desserts",
        price: 20,
        description: "A wholesome twist blending oats, raisins, and chocolate.",
        image: "assets/images/food/oatcookie.png",
        tags: ["Fiber"],
        available: true
    },

    // --- COMBOS ---
    {
        id: "combo_01",
        name: "The Balanced Beast",
        category: "combos",
        price: 75, // Example discounted price
        description: "Meal + Drink Combo. Ideal for customers seeking a balanced, satisfying meal.",
        image: "assets/images/food/combo.png", // Make sure you have an image
        tags: ["Best Value", "Save GH₵5"],
        available: true
    },
    {
        id: "combo_02",
        name: "The Full Zilla Experience",
        category: "combos",
        price: 95, // Example discounted price
        description: "Meal + Drink + Dessert. Offers a full-course experience at a value-oriented price point.",
        image: "assets/images/food/combo.png",
        tags: ["Full Course", "Monster Deal"],
        available: true
    }
];