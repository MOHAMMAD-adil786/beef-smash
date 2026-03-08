import { addMenuItem } from './src/firebase/menu.js';

const initialMenu = [
    // Smash Burgers
    {
        name: "Oklahoma Onion Smash",
        description: "Beef smashed with paper-thin white onions for a sweet, caramelized, charred flavor. Served with double cheese.",
        price: "$9.99",
        category: "Smash Burgers",
        image: "/oklahoma_onion_smash.png",
        inStock: true,
        badge: "Must Try"
    },
    {
        name: "Firehouse Smash",
        description: "Spicy fried chicken burger with fiery hot mayo and crisp lettuce. A local favorite.",
        price: "$10.49",
        category: "Smash Burgers",
        image: "/hero_burger_1769985453618.png",
        inStock: true,
        badge: "Spicy"
    },
    {
        name: "Old School Smash",
        description: "Smashed beef with caramelized onions, tomatoes, lettuce, smoked mayo, and jalapeno sauce.",
        price: "$9.49",
        category: "Smash Burgers",
        image: "/classic_smash_burger_1769985467683.png",
        inStock: true
    },
    {
        name: "All American Double",
        description: "Classic double smashed beef patties with melted American cheese and pickles.",
        price: "$11.99",
        category: "Smash Burgers",
        image: "/double_smash_burger_1769985483236.png",
        inStock: true
    },
    
    // Premium Burgers
    {
        name: "The Big Bang",
        description: "Smashed beef patty, flavorful pepperonis, crispy onion rings, and fresh toppings.",
        price: "$14.99",
        category: "Premium Burgers",
        image: "/loaded_burger_1769985500210.png",
        inStock: true,
        badge: "Extreme"
    },
    {
        name: "Quadra Smash",
        description: "Four smashed beef patties topped with melted cheese and crispy onion rings. For the ultimate hunger.",
        price: "$18.99",
        category: "Premium Burgers",
        image: "/loaded_burger_1769985500210.png",
        inStock: true
    },
    {
        name: "The Boss",
        description: "Premium beef blend with luxury toppings and our secret house sauce.",
        price: "$15.49",
        category: "Premium Burgers",
        image: "/mushroom_swiss_burger_1769990842886.png",
        inStock: true
    },
    {
        name: "Nuker Beef",
        description: "Beef patty with a fried cheese portion, fries, and animal sauce inside the burger.",
        price: "$13.99",
        category: "Premium Burgers",
        image: "/mushroom_swiss_burger_1769990842886.png",
        inStock: true
    },

    // Fries & Sides
    {
        name: "Animal Style Fries",
        description: "Crispy fries smothered in our signature smash sauce, melted cheese, and caramelized onions.",
        price: "$6.99",
        category: "Fries & Sides",
        image: "/loaded_fries.png",
        inStock: true,
        badge: "Fan Favorite"
    },
    {
        name: "Gourmet Fries",
        description: "Thin-cut fries served with choice of Smokey Mayo or BBQ Hickory sauce.",
        price: "$4.99",
        category: "Fries & Sides",
        image: "/crispy_fries_1769985517280.png",
        inStock: true
    },
    {
        name: "Jalapeno Cheese Bites",
        description: "Crispy delights filled with a creamy blend of mozzarella and jalapenos.",
        price: "$5.99",
        category: "Fries & Sides",
        image: "/loaded_fries.png",
        inStock: true
    },
    {
        name: "Chicken Tenders",
        description: "Tender, boneless chicken pieces, perfectly seasoned and breaded.",
        price: "$7.99",
        category: "Fries & Sides",
        image: "/loaded_fries.png",
        inStock: true
    },

    // Drinks
    {
        name: "Hand-Spun Shake",
        description: "Thick creamy milkshake made with real vanilla beans or chocolate.",
        price: "$5.99",
        category: "Drinks",
        image: "/milkshake.png",
        inStock: true
    },
    {
        name: "Peach Iced Tea",
        description: "Refreshing cold brewed tea with a hint of natural peach flavor.",
        price: "$3.99",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=400&auto=format&fit=crop",
        inStock: true
    },

    // Add-ons
    {
        name: "Extra Cheese",
        description: "Add a slice of melted American or Swiss cheese.",
        price: "$1.00",
        category: "Add-ons",
        image: "https://images.unsplash.com/photo-1552763127-4c8d335020e0?q=80&w=400&auto=format&fit=crop",
        inStock: true
    },
    {
        name: "Extra Beef Patty",
        description: "Add one extra smashed beef patty to your burger.",
        price: "$3.50",
        category: "Add-ons",
        image: "/classic_smash_burger_1769985467683.png",
        inStock: true
    },
    {
        name: "Turkey Bacon",
        description: "Crispy halal turkey bacon strips for extra crunch.",
        price: "$2.50",
        category: "Add-ons",
        image: "https://images.unsplash.com/photo-1606851682841-940716617684?q=80&w=400&auto=format&fit=crop",
        inStock: true
    },
    {
        name: "Jalapenos",
        description: "Extra spicy jalapeno slices.",
        price: "$0.50",
        category: "Add-ons",
        image: "https://images.unsplash.com/photo-1597362868123-d5d44283329f?q=80&w=400&auto=format&fit=crop",
        inStock: true
    }
];

async function seed() {
    console.log("🚀 Seeding menu items...");
    for (const item of initialMenu) {
        const { id, error } = await addMenuItem(item);
        if (error) {
            console.error(`❌ Failed to add ${item.name}:`, error);
        } else {
            console.log(`✅ Added ${item.name} with ID: ${id}`);
        }
    }
    console.log("✨ Seeding complete!");
}

seed();
