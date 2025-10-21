"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { toast } from "@/hooks/use-toast";

export type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  quantity?: number;
};

type CartContextType = {
  cart: Product[];
  addToCart: (product: Product) => void;
  clearCart: () => void;
  removeFromCart: (index: number) => void;
  increaseQuantity: (index: number) => void;
  decreaseQuantity: (index: number) => void;
  totalItems: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Product[]>([]);
  const [lastAction, setLastAction] = useState<{
    type: string;
    product?: Product;
    name?: string;
  } | null>(null);

  // 🧠 Recuperar carrito del localStorage
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  // 💾 Guardar carrito cada vez que cambia
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Mostrar toast después del render
  useEffect(() => {
    if (!lastAction) return;
    const { type, product, name } = lastAction;

    if (type === "add" && product) {
      toast({
        title: "Producto agregado",
        description: `✅ ${product.name} agregado exitosamente`,
      });
    } else if (type === "remove" && name) {
      toast({
        title: "Producto eliminado",
        description: `❌ ${name} eliminado del carrito`,
        variant: "destructive",
      });
    } else if (type === "clear") {
      toast({
        title: "Carrito vaciado",
        description: "🗑️ Carrito vaciado",
      });
    }

    setLastAction(null);
  }, [lastAction]);

  // 🟢 Agregar producto
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setLastAction({ type: "add", product });
  };

  const removeFromCart = (index: number) => {
    const productName = cart[index]?.name;
    setCart((prev) => prev.filter((_, i) => i !== index));
    if (productName) setLastAction({ type: "remove", name: productName });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
    setLastAction({ type: "clear" });
  };

  const increaseQuantity = (index: number) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      )
    );
  };

  const decreaseQuantity = (index: number) => {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === index && item.quantity && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity !== 0)
    );
  };

  const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        clearCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
