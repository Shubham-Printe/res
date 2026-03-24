import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { CartItem, Product, User, ShippingAddress } from '../types';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItemQuantity: (productId: string) => number;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
}

interface UserStore {
  user: User | null;
  shippingAddress: ShippingAddress | null;
  setUser: (user: User | null) => void;
  setShippingAddress: (address: ShippingAddress) => void;
}

interface ProductStore {
  products: Product[];
  setProducts: (products: Product[]) => void;
  updateProductStock: (productId: string, newStock: number) => void;
  getProduct: (productId: string) => Product | undefined;
}

export const useCartStore = create<CartStore>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],
        addItem: (product, quantity = 1) =>
          set((state) => {
            const existingItem = state.items.find(
              (item) => item.product.id === product.id
            );
            if (existingItem) {
              return {
                items: state.items.map((item) =>
                  item.product.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
                ),
              };
            }
            return {
              items: [...state.items, { product, quantity }],
            };
          }),
        removeItem: (productId) =>
          set((state) => ({
            items: state.items.filter((item) => item.product.id !== productId),
          })),
        updateQuantity: (productId, quantity) =>
          set((state) => ({
            items: state.items.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item
            ),
          })),
        clearCart: () => set({ items: [] }),
        getTotalItems: () => {
          const { items } = get();
          return items.reduce((total, item) => total + item.quantity, 0);
        },
        getTotalPrice: () => {
          const { items } = get();
          return items.reduce(
            (total, item) => total + item.product.price * item.quantity,
            0
          );
        },
        getItemQuantity: (productId) => {
          const { items } = get();
          const item = items.find((item) => item.product.id === productId);
          return item ? item.quantity : 0;
        },
        incrementItem: (productId) =>
          set((state) => {
            const existingItem = state.items.find(
              (item) => item.product.id === productId
            );
            if (existingItem) {
              return {
                items: state.items.map((item) =>
                  item.product.id === productId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                ),
              };
            }
            return state;
          }),
        decrementItem: (productId) =>
          set((state) => {
            const existingItem = state.items.find(
              (item) => item.product.id === productId
            );
            if (existingItem) {
              if (existingItem.quantity <= 1) {
                return {
                  items: state.items.filter((item) => item.product.id !== productId),
                };
              } else {
                return {
                  items: state.items.map((item) =>
                    item.product.id === productId
                      ? { ...item, quantity: item.quantity - 1 }
                      : item
                  ),
                };
              }
            }
            return state;
          }),
      }),
      {
        name: 'cart-storage',
      }
    ),
    {
      name: 'cart-store',
    }
  )
);

export const useUserStore = create<UserStore>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        shippingAddress: null,
        setUser: (user) => set({ user }),
        setShippingAddress: (address) => set({ shippingAddress: address }),
      }),
      {
        name: 'user-storage',
      }
    ),
    {
      name: 'user-store',
    }
  )
);

export const useProductStore = create<ProductStore>()(
  devtools(
    persist(
      (set, get) => ({
        products: [],
        setProducts: (products) => set({ products }),
        updateProductStock: (productId, newStock) =>
          set((state) => ({
            products: state.products.map((product) =>
              product.id === productId ? { ...product, stock: newStock } : product
            ),
          })),
        getProduct: (productId) => {
          const { products } = get();
          return products.find((product) => product.id === productId);
        },
      }),
      {
        name: 'product-storage',
      }
    ),
    {
      name: 'product-store',
    }
  )
);
