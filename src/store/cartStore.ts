import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, MenuItem, Cart } from "@/src/types";

const DELIVERY_FEE = 4.99;
const TAX_RATE = 0.08;

interface CartState {
  items: CartItem[];
  addItem: (menuItem: MenuItem, quantity: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getCart: () => Cart;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (menuItem: MenuItem, quantity: number) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.menuItem.id === menuItem.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.menuItem.id === menuItem.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: menuItem.id,
                menuItem,
                quantity,
              },
            ],
          };
        });
      },

      removeItem: (id: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.menuItem.id !== id),
        }));
      },

      updateQuantity: (id: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.menuItem.id === id ? { ...item, quantity } : item,
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getCart: () => {
        const state = get();
        const subtotal = state.items.reduce(
          (sum, item) => sum + item.menuItem.price * item.quantity,
          0,
        );
        const tax = subtotal * TAX_RATE;
        const total = subtotal + tax + DELIVERY_FEE;

        return {
          items: state.items,
          subtotal: Math.round(subtotal * 100) / 100,
          tax: Math.round(tax * 100) / 100,
          deliveryFee: DELIVERY_FEE,
          total: Math.round(total * 100) / 100,
        };
      },
    }),
    {
      name: "cart-storage",
    },
  ),
);
