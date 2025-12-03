import React from 'react';
import { render, waitFor, fireEvent } from '../../test-utils/test-utils';
import { FavoritesScreen } from '../FavoritesScreen';

// Mock navigation
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

// Mock useFavorites hook
const mockUseFavorites = {
  favorites: [],
  addToFavorites: jest.fn(),
  removeFromFavorites: jest.fn(),
  isFavorite: jest.fn(),
  refreshFavorites: jest.fn(),
};

jest.mock('../../context/FavoritesContext', () => ({
  useFavorites: () => mockUseFavorites,
  FavoritesProvider: ({ children }: { children: React.ReactNode }) => children,
}));

describe('FavoritesScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseFavorites.favorites = [];
  });

  it('renders empty state when no favorites', async () => {
    const { getByTestId, getByText } = render(<FavoritesScreen />);

    await waitFor(() => {
      expect(getByTestId('empty-favorites')).toBeTruthy();
      expect(getByText('No Favorites Yet')).toBeTruthy();
      expect(getByText('Start exploring recipes and add your favorites here')).toBeTruthy();
    });
  });

  it('renders favorites list when favorites exist', async () => {
    mockUseFavorites.favorites = [
      {
        id: 1,
        name: 'Test Recipe',
        image: 'https://example.com/image.jpg',
        dateAdded: '2023-01-01T00:00:00.000Z',
      },
    ];

    const { getByTestId, queryByTestId } = render(<FavoritesScreen />);

    await waitFor(() => {
      expect(getByTestId('favorites-list')).toBeTruthy();
      expect(queryByTestId('empty-favorites')).toBeFalsy();
    });
  });

  it('navigates to Home when explore button is pressed', async () => {
    const { getByTestId } = render(<FavoritesScreen />);

    await waitFor(() => {
      const exploreButton = getByTestId('explore-recipes-button');
      fireEvent.press(exploreButton);

      expect(mockNavigate).toHaveBeenCalledWith('Home');
    });
  });
});
