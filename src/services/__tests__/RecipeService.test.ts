import { RecipeService } from '../RecipeService';
import { Recipe, RecipeListResponse } from '../../types/Recipe';

// Mock fetch
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe('RecipeService', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  describe('getRecipes', () => {
    it('should fetch recipes successfully', async () => {
      const mockResponse: RecipeListResponse = {
        recipes: [
          {
            id: 1,
            name: 'Test Recipe',
            image: 'https://example.com/image.jpg',
          },
        ],
        total: 1,
        skip: 0,
        limit: 10,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await RecipeService.getRecipes(10, 0);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://dummyjson.com/recipes?limit=10&skip=0&select=name,image'
      );
      expect(result).toEqual(mockResponse);
    });

    it('should throw error on failed request', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
      } as Response);

      await expect(RecipeService.getRecipes()).rejects.toThrow('Failed to fetch recipes');
    });

    it('should throw error on network failure', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(RecipeService.getRecipes()).rejects.toThrow('Network error');
    });
  });

  describe('searchRecipes', () => {
    it('should search recipes successfully', async () => {
      const mockResponse: RecipeListResponse = {
        recipes: [
          {
            id: 1,
            name: 'Chicken Recipe',
            image: 'https://example.com/chicken.jpg',
          },
        ],
        total: 1,
        skip: 0,
        limit: 10,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await RecipeService.searchRecipes('chicken', 10, 0);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://dummyjson.com/recipes/search?q=chicken&limit=10&skip=0&select=name,image'
      );
      expect(result).toEqual(mockResponse);
    });

    it('should encode search query properly', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ recipes: [], total: 0, skip: 0, limit: 10 }),
      } as Response);

      await RecipeService.searchRecipes('pasta & cheese', 10, 0);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://dummyjson.com/recipes/search?q=pasta%20%26%20cheese&limit=10&skip=0&select=name,image'
      );
    });
  });

  describe('getRecipeById', () => {
    it('should fetch recipe details successfully', async () => {
      const mockRecipe: Recipe = {
        id: 1,
        name: 'Test Recipe',
        image: 'https://example.com/image.jpg',
        ingredients: ['ingredient 1', 'ingredient 2'],
        instructions: ['step 1', 'step 2'],
        prepTimeMinutes: 30,
        cookTimeMinutes: 45,
        servings: 4,
        difficulty: 'Easy',
        cuisine: 'Italian',
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockRecipe,
      } as Response);

      const result = await RecipeService.getRecipeById(1);

      expect(mockFetch).toHaveBeenCalledWith('https://dummyjson.com/recipes/1');
      expect(result).toEqual(mockRecipe);
    });

    it('should throw error on failed request', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
      } as Response);

      await expect(RecipeService.getRecipeById(1)).rejects.toThrow(
        'Failed to fetch recipe details'
      );
    });
  });
});
