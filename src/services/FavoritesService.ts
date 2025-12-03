import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoriteRecipe, Recipe } from '../types/Recipe';

const FAVORITES_KEY = 'mindera_eats_favorites';

export class FavoritesService {
  static async getFavorites(): Promise<FavoriteRecipe[]> {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  }

  static async addToFavorites(recipe: Recipe): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const favorite: FavoriteRecipe = {
        id: recipe.id,
        name: recipe.name,
        image: recipe.image,
        dateAdded: new Date().toISOString(),
      };

      const updatedFavorites = [...favorites.filter(f => f.id !== recipe.id), favorite];
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw error;
    }
  }

  static async removeFromFavorites(recipeId: number): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const updatedFavorites = favorites.filter(f => f.id !== recipeId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  }

  static async isFavorite(recipeId: number): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(f => f.id === recipeId);
    } catch (error) {
      console.error('Error checking if favorite:', error);
      return false;
    }
  }
}
