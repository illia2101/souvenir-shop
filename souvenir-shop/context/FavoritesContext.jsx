import { useEffect, useState } from "react";
import FavoritesContext from "./FavoritesContextObject";

function getSavedFavorites() {
  try {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  } catch (error) {
    console.error("Error loading favorites:", error);
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(getSavedFavorites);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(product) {
    setFavorites((prevFavorites) => {
      const exists = prevFavorites.some((item) => item.id === product.id);

      if (exists) {
        return prevFavorites.filter((item) => item.id !== product.id);
      }

      return [...prevFavorites, product];
    });
  }

  function isFavorite(productId) {
    return favorites.some((item) => item.id === productId);
  }

  function removeFavorite(productId) {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((item) => item.id !== productId),
    );
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        removeFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
