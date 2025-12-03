import { useState, useEffect } from 'react';
import { Recipe } from '../types/Recipe';
import { RecipeService } from '../services/RecipeService';

export const useRecipeDetail = (recipeId: number) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        setLoading(true);
        setError(null);
        const recipeData = await RecipeService.getRecipeById(recipeId);
        setRecipe(recipeData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load recipe');
      } finally {
        setLoading(false);
      }
    };

    if (recipeId) {
      loadRecipe();
    }
  }, [recipeId]);

  return { recipe, loading, error };
};
