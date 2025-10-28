import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useEffect, useMemo } from "react";

export type FavoritesState = {
  ids: number[];
};

type FavoritesAction =
  | { type: "toggle"; productId: number }
  | { type: "set"; ids: number[] }
  | { type: "clear" };

export type FavoritesContextValue = {
  ids: number[];
  isFavorite: (productId: number) => boolean;
  toggleFavorite: (productId: number) => void;
  clearFavorites: () => void;
};

const initialState: FavoritesState = { ids: [] };

function favoritesReducer(
  state: FavoritesState,
  action: FavoritesAction
): FavoritesState {
  switch (action.type) {
    case "toggle": {
      const exists = state.ids.includes(action.productId);
      return {
        ids: exists
          ? state.ids.filter((id) => id !== action.productId)
          : [...state.ids, action.productId],
      };
    }
    case "set":
      return { ids: action.ids };
    case "clear":
      return initialState;
    default:
      return state;
  }
}

export const FavoritesContext = createContext<
  FavoritesContextValue | undefined
>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(favoritesReducer, initialState);

  const toggleFavorite = useCallback((productId: number) => {
    dispatch({ type: "toggle", productId });
  }, []);

  const isFavorite = useCallback(
    (productId: number) => state.ids.includes(productId),
    [state.ids]
  );

  const clearFavorites = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo(
    () => ({ ids: state.ids, isFavorite, toggleFavorite, clearFavorites }),
    [state.ids, isFavorite, toggleFavorite, clearFavorites]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

// persist and hydrate
export function FavoritesProviderWithPersistence({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = React.useReducer(favoritesReducer, initialState);

  // hydrate
  useEffect(() => {
    let mounted = true;
    const hydrate = async () => {
      try {
        const raw = await AsyncStorage.getItem("favorites_v1");
        if (raw && mounted) {
          const ids: number[] = JSON.parse(raw);
          dispatch({ type: "set", ids });
        }
      } catch (e: unknown) {
        console.warn("Failed to hydrate favorites", e);
      }
    };
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  // persist
  useEffect(() => {
    AsyncStorage.setItem("favorites_v1", JSON.stringify(state.ids)).catch(
      (e: unknown) => console.warn("Failed to persist favorites", e)
    );
  }, [state.ids]);

  const toggleFavorite = useCallback((productId: number) => {
    dispatch({ type: "toggle", productId });
  }, []);

  const isFavorite = useCallback(
    (productId: number) => state.ids.includes(productId),
    [state.ids]
  );

  const clearFavorites = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo(
    () => ({ ids: state.ids, isFavorite, toggleFavorite, clearFavorites }),
    [state.ids, isFavorite, toggleFavorite, clearFavorites]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
