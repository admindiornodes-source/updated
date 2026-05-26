import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { createElement } from "react";
import { PRODUCTS, type Product } from "./data";

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productSlug: string;
  productImageUrl: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
}

export interface StoredOrder {
  id: number;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  status: string;
  createdAt: string;
}

interface StoreCtx {
  cart: Cart;
  wishlistIds: number[];
  addToCart: (productId: number, quantity?: number) => void;
  updateCartItem: (itemId: number, quantity: number) => void;
  removeCartItem: (itemId: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => boolean;
  getWishlistProducts: () => Product[];
  placeOrder: (data: { customerName: string; customerEmail: string; shippingAddress: string }) => StoredOrder;
  getOrder: (id: number) => StoredOrder | undefined;
}

const StoreContext = createContext<StoreCtx>({} as StoreCtx);

function loadCart(): CartItem[] {
  try { return JSON.parse(localStorage.getItem("ph_cart") || "[]"); } catch { return []; }
}
function saveCart(items: CartItem[]) {
  localStorage.setItem("ph_cart", JSON.stringify(items));
}
function loadWishlist(): number[] {
  try { return JSON.parse(localStorage.getItem("ph_wishlist") || "[]"); } catch { return []; }
}
function saveWishlist(ids: number[]) {
  localStorage.setItem("ph_wishlist", JSON.stringify(ids));
}

function buildCart(items: CartItem[]): Cart {
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.subtotal, 0);
  return { items, itemCount, subtotal: Math.round(subtotal * 100) / 100 };
}

let orderIdCounter = Number(localStorage.getItem("ph_order_id") || "1000");

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadCart());
  const [wishlistIds, setWishlistIds] = useState<number[]>(() => loadWishlist());

  const addToCart = useCallback((productId: number, quantity = 1) => {
    setItems(prev => {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return prev;
      const existing = prev.find(i => i.productId === productId);
      let next: CartItem[];
      if (existing) {
        next = prev.map(i => i.productId === productId
          ? { ...i, quantity: i.quantity + quantity, subtotal: Math.round((i.price * (i.quantity + quantity)) * 100) / 100 }
          : i
        );
      } else {
        const newItem: CartItem = {
          id: Date.now(),
          productId,
          productName: product.name,
          productSlug: product.slug,
          productImageUrl: product.imageUrl,
          price: product.price,
          quantity,
          subtotal: Math.round(product.price * quantity * 100) / 100,
        };
        next = [...prev, newItem];
      }
      saveCart(next);
      return next;
    });
  }, []);

  const updateCartItem = useCallback((itemId: number, quantity: number) => {
    setItems(prev => {
      const next = prev.map(i => i.id === itemId
        ? { ...i, quantity, subtotal: Math.round(i.price * quantity * 100) / 100 }
        : i
      );
      saveCart(next);
      return next;
    });
  }, []);

  const removeCartItem = useCallback((itemId: number) => {
    setItems(prev => {
      const next = prev.filter(i => i.id !== itemId);
      saveCart(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    saveCart([]);
  }, []);

  const toggleWishlist = useCallback((productId: number): boolean => {
    let added = false;
    setWishlistIds(prev => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter(id => id !== productId) : [...prev, productId];
      added = !exists;
      saveWishlist(next);
      return next;
    });
    return added;
  }, []);

  const getWishlistProducts = useCallback((): Product[] => {
    return PRODUCTS.filter(p => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  const placeOrder = useCallback((data: { customerName: string; customerEmail: string; shippingAddress: string }): StoredOrder => {
    orderIdCounter++;
    localStorage.setItem("ph_order_id", String(orderIdCounter));
    const cart = buildCart(items);
    const shipping = cart.subtotal >= 40 ? 0 : 5.99;
    const order: StoredOrder = {
      id: orderIdCounter,
      ...data,
      items: [...items],
      subtotal: cart.subtotal,
      total: Math.round((cart.subtotal + shipping) * 100) / 100,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(`ph_order_${orderIdCounter}`, JSON.stringify(order));
    return order;
  }, [items]);

  const getOrder = useCallback((id: number): StoredOrder | undefined => {
    try {
      const raw = localStorage.getItem(`ph_order_${id}`);
      return raw ? JSON.parse(raw) : undefined;
    } catch { return undefined; }
  }, []);

  const cart = buildCart(items);

  return createElement(StoreContext.Provider, {
    value: { cart, wishlistIds, addToCart, updateCartItem, removeCartItem, clearCart, toggleWishlist, getWishlistProducts, placeOrder, getOrder },
    children,
  });
}

export function useStore() {
  return useContext(StoreContext);
}
