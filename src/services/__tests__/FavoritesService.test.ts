import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoritesService } from '../FavoritesService';
import { Recipe, FavoriteRecipe } from '../../types/Recipe';

// Mock AsyncStorage
const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

describe('FavoritesService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getFavorites', () => {
    it('should return empty array when no favorites exist', async () => {
      mockAsyncStorage.getItem.mockResolvedValueOnce(null);

      const result = await FavoritesService.getFavorites();

      expect(result).toEqual([]);
      expect(mockAsyncStorage.getItem).toHaveBeenCalledWith('mindera_eats_favorites');
    });

    it('should return parsed favorites when they exist', async () => {
      const mockFavorites: FavoriteRecipe[] = [
        {
          id: 1,
          name: 'Test Recipe',
          image: 'https://example.com/image.jpg',
          dateAdded: '2023-01-01T00:00:00.000Z',
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(mockFavorites));

      const result = await FavoritesService.getFavorites();

      expect(result).toEqual(mockFavorites);
    });

    it('should return empty array on error', async () => {
      mockAsyncStorage.getItem.mockRejectedValueOnce(new Error('Storage error'));

      const result = await FavoritesService.getFavorites();

      expect(result).toEqual([]);
    });
  });

  describe('addToFavorites', () => {
    it('should add new recipe to favorites', async () => {
      const mockRecipe: Recipe = {
        id: 1,
        name: 'Test Recipe',
        image: 'https://example.com/image.jpg',
      };

      mockAsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify([]));
      mockAsyncStorage.setItem.mockResolvedValueOnce();

      await FavoritesService.addToFavorites(mockRecipe);

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        'mindera_eats_favorites',
        expect.stringContaining('"id":1')
      );

      // Parse the stored data to verify structure
      const storedData = JSON.parse(
        (mockAsyncStorage.setItem as jest.Mock).mock.calls[0][1]
      );
      expect(storedData).toHaveLength(1);
      expect(storedData[0]).toMatchObject({
        id: 1,
        name: 'Test Recipe',
        image: 'https://example.com/image.jpg',
      });
      expect(storedData[0].dateAdded).toBeDefined();
    });

    it('should replace existing favorite with same id', async () => {
      const existingFavorites: FavoriteRecipe[] = [
        {
          id: 1,
          name: 'Old Recipe',
          image: 'https://example.com/old.jpg',
          dateAdded: '2023-01-01T00:00:00.000Z',
        },
        {
          id: 2,
          name: 'Other Recipe',
          image: 'https://example.com/other.jpg',
          dateAdded: '2023-01-02T00:00:00.000Z',
        },
      ];

      const newRecipe: Recipe = {
        id: 1,
        name: 'Updated Recipe',
        image: 'https://example.com/updated.jpg',
      };

      mockAsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(existingFavorites));
      mockAsyncStorage.setItem.mockResolvedValueOnce();

      await FavoritesService.addToFavorites(newRecipe);

      const storedData = JSON.parse(
        (mockAsyncStorage.setItem as jest.Mock).mock.calls[0][1]
      );
      expect(storedData).toHaveLength(2);
      expect(storedData.find((f: FavoriteRecipe) => f.id === 1).name).toBe('Updated Recipe');
      expect(storedData.find((f: FavoriteRecipe) => f.id === 2).name).toBe('Other Recipe');
    });
  });

  describe('removeFromFavorites', () => {
    it('should remove recipe from favorites', async () => {
      const existingFavorites: FavoriteRecipe[] = [
        {
          id: 1,
          name: 'Recipe 1',
          image: 'https://example.com/1.jpg',
          dateAdded: '2023-01-01T00:00:00.000Z',
        },
        {
          id: 2,
          name: 'Recipe 2',
          image: 'https://example.com/2.jpg',
          dateAdded: '2023-01-02T00:00:00.000Z',
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(existingFavorites));
      mockAsyncStorage.setItem.mockResolvedValueOnce();

      await FavoritesService.removeFromFavorites(1);

      const storedData = JSON.parse(
        (mockAsyncStorage.setItem as jest.Mock).mock.calls[0][1]
      );
      expect(storedData).toHaveLength(1);
      expect(storedData[0].id).toBe(2);
    });
  });

  describe('isFavorite', () => {
    it('should return true if recipe is in favorites', async () => {
      const existingFavorites: FavoriteRecipe[] = [
        {
          id: 1,
          name: 'Recipe 1',
          image: 'https://example.com/1.jpg',
          dateAdded: '2023-01-01T00:00:00.000Z',
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(existingFavorites));

      const result = await FavoritesService.isFavorite(1);

      expect(result).toBe(true);
    });

    it('should return false if recipe is not in favorites', async () => {
      mockAsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify([]));

      const result = await FavoritesService.isFavorite(1);

      expect(result).toBe(false);
    });

    it('should return false on error', async () => {
      mockAsyncStorage.getItem.mockRejectedValueOnce(new Error('Storage error'));

      const result = await FavoritesService.isFavorite(1);

      expect(result).toBe(false);
    });
  });
});
