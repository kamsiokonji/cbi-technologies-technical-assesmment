/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useReducer, useMemo } from "react";
import type { Product, CartItem } from "../types";

const ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  UPDATE_QUANTITY: "UPDATE_QUANTITY",
  CLEAR_CART: "CLEAR_CART",
} as const;

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  updateQuantity: (id: number, quantity: number) => void;
  isInCart: (id: number) => boolean;
}

type Action =
  | {
      type: typeof ACTIONS.ADD_ITEM;
      payload: Product;
    }
  | {
      type: typeof ACTIONS.REMOVE_ITEM;
      payload: { id: number };
    }
  | {
      type: typeof ACTIONS.UPDATE_QUANTITY;
      payload: { id: number; quantity: number };
    }
  | {
      type: typeof ACTIONS.CLEAR_CART;
    };

const initialState: CartItem[] = [];

const cartReducer = (state: CartItem[], action: Action) => {
  switch (action.type) {
    case ACTIONS.ADD_ITEM: {
      const existingItem = state.find((item) => item.id === action.payload.id);

      if (existingItem) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }

    case ACTIONS.REMOVE_ITEM: {
      return state.filter((item) => item.id !== action.payload.id);
    }

    case ACTIONS.UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;

      if (quantity <= 0) {
        return state.filter((item) => item.id !== id);
      }

      return state.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
    }

    case ACTIONS.CLEAR_CART: {
      return [];
    }

    default: {
      return state;
    }
  }
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const cartData = useMemo(() => {
    const totalItems = state.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    return {
      cart: state,
      totalItems,
      totalPrice,
    };
  }, [state]);

  const addToCart = (product: Product) => {
    dispatch({ type: ACTIONS.ADD_ITEM, payload: product });
  };

  const removeFromCart = (id: number) => {
    dispatch({ type: ACTIONS.REMOVE_ITEM, payload: { id } });
  };

  const updateQuantity = (id: number, quantity: number) => {
    dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { id, quantity } });
  };

  const isInCart = (id: number) => {
    return state.some((item) => item.id === id);
  };

  const clearCart = () => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  };

  const value = {
    ...cartData,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
