import { MenuItem, SpecialOffer, Testimonial } from "@/src/types";

export const restaurantInfo = {
  name: "Prime Bites",
  tagline: "Taste the Prime Flavor",
  description:
    "Experience culinary excellence with every bite. From gourmet burgers to authentic jollof rice, we bring world-class flavors to your table.",
  email: "hello@primebites.com",
  phone: "+1 (555) 123-4567",
  address: "123 Food Street, Flavor City, FC 12345",
  hours: {
    weekdays: "11:00 AM - 11:00 PM",
    weekends: "10:00 AM - 12:00 AM",
  },
};

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Classic Prime Burger",
    description:
      "Juicy beef patty with crispy bacon, aged cheddar, and special prime sauce",
    price: 12.99,
    image: "/images/food/burger-classic.jpg",
    category: "burgers",
    rating: 4.8,
    reviews: 342,
  },
  {
    id: "2",
    name: "Spicy Pepper Burger",
    description:
      "Bold and fiery with jalapeños, pepper jack cheese, and chipotle mayo",
    price: 13.99,
    image: "/images/food/burger-spicy.jpg",
    category: "burgers",
    rating: 4.7,
    reviews: 198,
  },
  {
    id: "3",
    name: "Truffle Mushroom Burger",
    description:
      "Premium beef with sautéed mushrooms, Swiss cheese, and black truffle aioli",
    price: 16.99,
    image: "/images/food/burger-truffle.jpg",
    category: "burgers",
    rating: 4.9,
    reviews: 287,
  },
  {
    id: "4",
    name: "Margherita Pizza",
    description:
      "Fresh mozzarella, basil, San Marzano tomatoes on hand-tossed dough",
    price: 14.99,
    image: "/images/food/pizza-margherita.jpg",
    category: "pizza",
    rating: 4.6,
    reviews: 412,
  },
  {
    id: "5",
    name: "Pepperoni Feast",
    description: "Loaded with premium pepperoni and mozzarella cheese",
    price: 15.99,
    image: "/images/food/pizza-pepperoni.jpg",
    category: "pizza",
    rating: 4.7,
    reviews: 523,
  },
  {
    id: "6",
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce, grilled chicken, red onion, and cilantro",
    price: 16.99,
    image: "/images/food/pizza-bbq.jpg",
    category: "pizza",
    rating: 4.8,
    reviews: 345,
  },
  {
    id: "7",
    name: "Jollof Rice Platter",
    description:
      "Authentic West African jollof rice with perfectly seasoned spices and veggies",
    price: 11.99,
    image: "/images/food/jollof-rice.jpg",
    category: "jollof",
    rating: 4.9,
    reviews: 567,
  },
  {
    id: "8",
    name: "Spiced Jollof Bowl",
    description:
      "Premium jollof rice with fried chicken and special spice blend",
    price: 14.99,
    image: "/images/food/jollof-spiced.jpg",
    category: "jollof",
    rating: 4.8,
    reviews: 439,
  },
  {
    id: "9",
    name: "Shawarma Wrap",
    description:
      "Succulent shawarma meat with tahini sauce, fresh veggies in pita bread",
    price: 10.99,
    image: "/images/food/shawarma-wrap.jpg",
    category: "shawarma",
    rating: 4.7,
    reviews: 289,
  },
  {
    id: "10",
    name: "Premium Shawarma Platter",
    description:
      "Generous shawarma meat with rice, hummus, and all the fixings",
    price: 15.99,
    image: "/images/food/shawarma-platter.jpg",
    category: "shawarma",
    rating: 4.8,
    reviews: 401,
  },
  {
    id: "11",
    name: "Crispy Fried Chicken",
    description:
      "Golden-fried chicken pieces with crispy coating and special seasoning",
    price: 11.99,
    image: "/images/food/chicken-fried.jpg",
    category: "chicken",
    rating: 4.9,
    reviews: 621,
  },
  {
    id: "12",
    name: "Grilled Chicken Breast",
    description:
      "Herb-marinated grilled chicken breast served with fresh sides",
    price: 13.99,
    image: "/images/food/chicken-grilled.jpg",
    category: "chicken",
    rating: 4.6,
    reviews: 234,
  },
  {
    id: "13",
    name: "Golden Fries",
    description: "Crispy hand-cut fries with sea salt and herb seasoning",
    price: 4.99,
    image: "/images/food/fries-golden.jpg",
    category: "sides",
    rating: 4.7,
    reviews: 892,
  },
  {
    id: "14",
    name: "Loaded Nachos",
    description:
      "Crispy tortilla chips with cheese, jalapeños, sour cream, and salsa",
    price: 8.99,
    image: "/images/food/nachos-loaded.jpg",
    category: "sides",
    rating: 4.5,
    reviews: 345,
  },
  {
    id: "15",
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with molten center, topped with vanilla ice cream",
    price: 7.99,
    image: "/images/food/dessert-lava.jpg",
    category: "desserts",
    rating: 4.9,
    reviews: 512,
  },
  {
    id: "16",
    name: "Strawberry Cheesecake",
    description:
      "Creamy cheesecake with fresh strawberry topping and graham cracker crust",
    price: 7.99,
    image: "/images/food/dessert-cheesecake.jpg",
    category: "desserts",
    rating: 4.8,
    reviews: 378,
  },
  {
    id: "17",
    name: "Fresh Lemonade",
    description:
      "Refreshing homemade lemonade with fresh lemon juice and a touch of honey",
    price: 4.99,
    image: "/images/food/drink-lemonade.jpg",
    category: "drinks",
    rating: 4.6,
    reviews: 201,
  },
  {
    id: "18",
    name: "Iced Coffee",
    description: "Cold brew espresso with ice, cream, and a hint of vanilla",
    price: 5.99,
    image: "/images/food/drink-coffee.jpg",
    category: "drinks",
    rating: 4.7,
    reviews: 567,
  },
];

export const specialOffers: SpecialOffer[] = [
  {
    id: "1",
    title: "30% Off Burgers",
    description:
      "Get your favorite burgers at an amazing discount this weekend",
    discount: 30,
    image: "/images/food/burger-special.jpg",
    validUntil: "2024-12-31",
    code: "BURGER30",
  },
  {
    id: "2",
    title: "Free Delivery on Orders Above $25",
    description: "Enjoy free delivery when you order above $25",
    discount: 0,
    image: "/images/food/delivery-special.jpg",
    validUntil: "2024-12-15",
    code: "FREEDEL25",
  },
  {
    id: "3",
    title: "Buy One Pizza, Get One 50% Off",
    description: "Share the joy of pizza with our special BOGO offer",
    discount: 50,
    image: "/images/food/pizza-special.jpg",
    validUntil: "2024-12-22",
    code: "PIZZABOGO",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Food Enthusiast",
    content:
      "Prime Bites has completely changed my takeout experience. The quality is unmatched, and the delivery is always fast. Highly recommend!",
    avatar: "/images/avatars/avatar-1.jpg",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Regular Customer",
    content:
      "The flavors are authentic, the portions are generous, and the prices are fair. This is my go-to place for weekend meals.",
    avatar: "/images/avatars/avatar-2.jpg",
    rating: 5,
  },
  {
    id: "3",
    name: "Emma Williams",
    role: "Family",
    content:
      "Our kids love the crispy fries and the chicken. The customer service is fantastic. We order at least twice a week!",
    avatar: "/images/avatars/avatar-3.jpg",
    rating: 5,
  },
  {
    id: "4",
    name: "David Martinez",
    role: "Professional",
    content:
      "Perfect for busy days. Quality food delivered hot and on time. Prime Bites is now essential to my weekly routine.",
    avatar: "/images/avatars/avatar-4.jpg",
    rating: 5,
  },
];

export const categories = [
  { id: "burgers", name: "Burgers", emoji: "🍔" },
  { id: "pizza", name: "Pizza", emoji: "🍕" },
  { id: "jollof", name: "Jollof Rice", emoji: "🍚" },
  { id: "shawarma", name: "Shawarma", emoji: "🌯" },
  { id: "chicken", name: "Chicken", emoji: "🍗" },
  { id: "sides", name: "Sides", emoji: "🍟" },
  { id: "desserts", name: "Desserts", emoji: "🍰" },
  { id: "drinks", name: "Drinks", emoji: "🥤" },
];
