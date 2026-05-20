export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category:
    | "burgers"
    | "pizza"
    | "jollof"
    | "shawarma"
    | "chicken"
    | "sides"
    | "drinks"
    | "desserts";
  rating: number;
  reviews: number;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  discount: number;
  image: string;
  validUntil: string;
  code?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  subtotal: number;
  tax: number;
  deliveryFee: number;
}

export interface OrderInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
}
