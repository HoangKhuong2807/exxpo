import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from "react";

import type { Product } from "@/types/product";

export type CartLine = {
  product: Product;
  quantity: number;
};

type CartState = {
  items: CartLine[];
};

type CartAction =
  | { type: "add"; product: Product; quantity: number }
  | { type: "remove"; productId: number }
  | { type: "update"; productId: number; quantity: number }
  | { type: "clear" }
  | { type: "set"; items: CartLine[] };

export type CartContextValue = {
  items: CartLine[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
};

const initialState: CartState = {
  items: [],
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const existingItem = state.items.find(
        (line) => line.product.id === action.product.id
      );

      if (existingItem) {
        return {
          items: state.items.map((line) =>
            line.product.id === action.product.id
              ? { ...line, quantity: line.quantity + action.quantity }
              : line
          ),
        };
      }

      return {
        items: [
          ...state.items,
          { product: action.product, quantity: action.quantity },
        ],
      };
    }
    case "remove": {
      return {
        items: state.items.filter(
          (line) => line.product.id !== action.productId
        ),
      };
    }
    case "update": {
      return {
        items: state.items
          .map((line) =>
            line.product.id === action.productId
              ? { ...line, quantity: action.quantity }
              : line
          )
          .filter((line) => line.quantity > 0),
      };
    }
    case "clear": {
      return initialState;
    }
    case "set": {
      return { items: action.items };
    }
    default:
      return state;
  }
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined
);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((product: Product, quantity = 1) => {
    dispatch({ type: "add", product, quantity });
  }, []);

  const removeItem = useCallback((productId: number) => {
    dispatch({ type: "remove", productId });
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    dispatch({ type: "update", productId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "clear" });
  }, []);

  // persist cart on change
  useEffect(() => {
    AsyncStorage.setItem("cart_v1", JSON.stringify(state.items)).catch(
      (e: unknown) => console.warn("Failed to persist cart", e)
    );
  }, [state.items]);

  // hydrate cart on mount
  useEffect(() => {
    let mounted = true;
    const hydrate = async () => {
      try {
        const raw = await AsyncStorage.getItem("cart_v1");
        if (raw && mounted) {
          const parsed: CartLine[] = JSON.parse(raw);
          dispatch({ type: "set", items: parsed });
        }
      } catch (e: unknown) {
        console.warn("Failed to hydrate cart", e);
      }
    };
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [state.items, addItem, removeItem, updateQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
