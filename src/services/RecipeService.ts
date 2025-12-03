import { Recipe, RecipeListResponse } from '../types/Recipe';

const BASE_URL = 'https://dummyjson.com';

export class RecipeService {
  static async getRecipes(limit = 10, skip = 0): Promise<RecipeListResponse> {
    try {
      const response = await fetch(
        `${BASE_URL}/recipes?limit=${limit}&skip=${skip}&select=name,image`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch recipes');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching recipes:', error);
      throw error;
    }
  }

  static async searchRecipes(
    query: string,
    limit = 10,
    skip = 0
  ): Promise<RecipeListResponse> {
    try {
      const response = await fetch(
        `${BASE_URL}/recipes/search?q=${encodeURIComponent(
          query
        )}&limit=${limit}&skip=${skip}&select=name,image`
      );

      if (!response.ok) {
        throw new Error('Failed to search recipes');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching recipes:', error);
      throw error;
    }
  }

  static async getRecipeById(id: number): Promise<Recipe> {
    try {
      const response = await fetch(`${BASE_URL}/recipes/${id}`);

      if (!response.ok) {
        throw new Error('Failed to fetch recipe details');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching recipe details:', error);
      throw error;
    }
  }
}
