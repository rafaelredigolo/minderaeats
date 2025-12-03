import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useRecipes } from '../useRecipes';
import { RecipeService } from '../../services/RecipeService';

// Mock the RecipeService
jest.mock('../../services/RecipeService');

const mockRecipeService = RecipeService as jest.Mocked<typeof RecipeService>;

describe('useRecipes Hook - Search Functionality', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockRecipeService.getRecipes.mockResolvedValue({
      recipes: [
        { id: 1, name: 'Test Recipe 1', image: 'image1.jpg' },
        { id: 2, name: 'Test Recipe 2', image: 'image2.jpg' },
      ],
      total: 2,
      skip: 0,
      limit: 10,
    });
    mockRecipeService.searchRecipes.mockResolvedValue({
      recipes: [
        { id: 3, name: 'Search Result', image: 'search.jpg' },
      ],
      total: 1,
      skip: 0,
      limit: 10,
    });
  });

  it('should perform search correctly', async () => {
    const { result } = renderHook(() => useRecipes());

    // Wait for initial load
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Perform search
    await act(async () => {
      await result.current.search('chicken');
    });

    // Check that search was called with correct parameters
    expect(mockRecipeService.searchRecipes).toHaveBeenCalledWith('chicken', 10, 0);

    // Check that searchQuery state is updated
    expect(result.current.searchQuery).toBe('chicken');
  });

  it('should clear recipes before searching', async () => {
    const { result } = renderHook(() => useRecipes());

    // Wait for initial load
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Initial recipes should be loaded
    expect(result.current.recipes.length).toBeGreaterThan(0);

    // Perform search
    await act(async () => {
      await result.current.search('test');
    });

    // Check that recipes were replaced with search results
    await waitFor(() => {
      expect(result.current.recipes).toEqual([
        { id: 3, name: 'Search Result', image: 'search.jpg' },
      ]);
    });
  });

  it('should handle empty search query', async () => {
    const { result } = renderHook(() => useRecipes());

    await act(async () => {
      await result.current.search('');
    });

    // Should call getRecipes instead of searchRecipes for empty query
    expect(mockRecipeService.getRecipes).toHaveBeenCalled();
    expect(mockRecipeService.searchRecipes).not.toHaveBeenCalled();
  });
});
