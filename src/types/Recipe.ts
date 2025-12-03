export interface Recipe {
  id: number;
  name: string;
  image: string;
  prepTimeMinutes?: number;
  cookTimeMinutes?: number;
  servings?: number;
  difficulty?: string;
  cuisine?: string;
  caloriesPerServing?: number;
  tags?: string[];
  userId?: number;
  ingredients?: string[];
  instructions?: string[];
  rating?: number;
  reviewCount?: number;
  mealType?: string[];
}

export interface RecipeListResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

export interface FavoriteRecipe {
  id: number;
  name: string;
  image: string;
  dateAdded: string;
}
