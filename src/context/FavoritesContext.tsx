import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FavoriteRecipe, Recipe } from '../types/Recipe';
import { FavoritesService } from '../services/FavoritesService';

interface FavoritesContextType {
  favorites: FavoriteRecipe[];
  addToFavorites: (recipe: Recipe) => Promise<void>;
  removeFromFavorites: (recipeId: number) => Promise<void>;
  isFavorite: (recipeId: number) => boolean;
  refreshFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ children }) => {
  const [favorites, setFavorites] = useState<FavoriteRecipe[]>([]);

  const refreshFavorites = async () => {
    try {
      const favs = await FavoritesService.getFavorites();
      setFavorites(favs);
    } catch (error) {
      console.error('Error refreshing favorites:', error);
    }
  };

  const addToFavorites = async (recipe: Recipe) => {
    try {
      await FavoritesService.addToFavorites(recipe);
      await refreshFavorites();
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw error;
    }
  };

  const removeFromFavorites = async (recipeId: number) => {
    try {
      await FavoritesService.removeFromFavorites(recipeId);
      await refreshFavorites();
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  };

  const isFavorite = (recipeId: number): boolean => {
    return favorites.some(f => f.id === recipeId);
  };

  useEffect(() => {
    refreshFavorites();
  }, []);

  const value: FavoritesContextType = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    refreshFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
