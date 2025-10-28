import { useContext, useMemo } from "react";

import { CartContext } from "@/context/cart-context";

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  const { items, addItem, removeItem, updateQuantity, clearCart } = context;

  const summary = useMemo(() => {
    return items.reduce(
      (acc, { product, quantity }) => {
        acc.totalItems += quantity;
        acc.totalPrice += product.price * quantity;
        return acc;
      },
      { totalItems: 0, totalPrice: 0 }
    );
  }, [items]);

  const getQuantity = (productId: number) => {
    return items.find((line) => line.product.id === productId)?.quantity ?? 0;
  };

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems: summary.totalItems,
    totalPrice: summary.totalPrice,
    getQuantity,
    isEmpty: summary.totalItems === 0,
  };
}
