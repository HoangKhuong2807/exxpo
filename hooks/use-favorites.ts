import { FavoritesContext } from "@/context/favorites-context";
import { useContext } from "react";

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }

  return ctx;
}
