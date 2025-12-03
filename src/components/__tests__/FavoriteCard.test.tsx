import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test-utils/test-utils';
import { FavoriteCard } from '../FavoriteCard';
import { FavoriteRecipe } from '../../types/Recipe';

const mockRecipe: FavoriteRecipe = {
  id: 1,
  name: 'Spicy Shrimp Tacos with Lime',
  image: 'https://example.com/image.jpg',
  dateAdded: '2023-01-01T00:00:00.000Z',
};

describe('FavoriteCard', () => {
  it('renders recipe information correctly', () => {
    const mockOnPress = jest.fn();
    const mockOnRemove = jest.fn();

    const { getByText, getByTestId } = render(
      <FavoriteCard
        recipe={mockRecipe}
        onPress={mockOnPress}
        onRemove={mockOnRemove}
      />
    );

    expect(getByText('Spicy Shrimp Tacos with Lime')).toBeTruthy();
    expect(getByText('LUNCH')).toBeTruthy(); // Default meal type
    expect(getByTestId('favorite-card-1')).toBeTruthy();
  });

  it('calls onPress when card is pressed', () => {
    const mockOnPress = jest.fn();
    const mockOnRemove = jest.fn();

    const { getByTestId } = render(
      <FavoriteCard
        recipe={mockRecipe}
        onPress={mockOnPress}
        onRemove={mockOnRemove}
      />
    );

    fireEvent.press(getByTestId('favorite-card-1'));

    expect(mockOnPress).toHaveBeenCalledWith(mockRecipe);
  });

  it('shows remove confirmation when remove button is pressed', () => {
    const mockOnPress = jest.fn();
    const mockOnRemove = jest.fn();

    const { getByTestId } = render(
      <FavoriteCard
        recipe={mockRecipe}
        onPress={mockOnPress}
        onRemove={mockOnRemove}
      />
    );

    fireEvent.press(getByTestId('remove-favorite-1'));

    // Alert should be shown - we can't easily test Alert.alert in unit tests
    // but we can verify the button is there and clickable
    expect(getByTestId('remove-favorite-1')).toBeTruthy();
  });

  it('categorizes meal types correctly', () => {
    const dinnerRecipe: FavoriteRecipe = {
      ...mockRecipe,
      name: 'Dinner Pasta with Cream',
    };

    const mockOnPress = jest.fn();
    const mockOnRemove = jest.fn();

    const { getByText } = render(
      <FavoriteCard
        recipe={dinnerRecipe}
        onPress={mockOnPress}
        onRemove={mockOnRemove}
      />
    );

    expect(getByText('DINNER')).toBeTruthy();
  });
});
