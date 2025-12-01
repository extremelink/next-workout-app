import { create } from 'zustand';
import { Gym, Slot, Trainer } from '../lib/database.types';

interface CartItem {
  slot: Slot;
  gym: Gym;
  trainer?: Trainer;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (slotId: string) => void;
  updateQuantity: (slotId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (item) =>
    set((state) => {
      const existingIndex = state.items.findIndex(
        (i) => i.slot.id === item.slot.id
      );
      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex].quantity += 1;
        return { items: newItems };
      }
      return { items: [...state.items, { ...item, quantity: 1 }] };
    }),

  removeItem: (slotId) =>
    set((state) => ({
      items: state.items.filter((item) => item.slot.id !== slotId),
    })),

  updateQuantity: (slotId, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return { items: state.items.filter((item) => item.slot.id !== slotId) };
      }
      return {
        items: state.items.map((item) =>
          item.slot.id === slotId ? { ...item, quantity } : item
        ),
      };
    }),

  clearCart: () => set({ items: [] }),

  getTotal: () => {
    const { items } = get();
    return items.reduce((total, item) => {
      const price = item.trainer?.hourly_rate || item.slot.price;
      return total + price * item.quantity;
    }, 0);
  },
}));
