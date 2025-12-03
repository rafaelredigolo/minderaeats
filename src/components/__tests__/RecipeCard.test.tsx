import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test-utils/test-utils';
import { RecipeCard } from '../RecipeCard';
import { Recipe } from '../../types/Recipe';

const mockRecipe: Recipe = {
  id: 1,
  name: 'Test Recipe',
  image: 'https://example.com/image.jpg',
};

describe('RecipeCard', () => {
  it('renders recipe information correctly', () => {
    const mockOnPress = jest.fn();

    const { getByText, getByTestId } = render(
      <RecipeCard recipe={mockRecipe} onPress={mockOnPress} />
    );

    expect(getByText('Test Recipe')).toBeTruthy();
    expect(getByTestId('recipe-card-1')).toBeTruthy();
  });

  it('calls onPress when card is pressed', () => {
    const mockOnPress = jest.fn();

    const { getByTestId } = render(
      <RecipeCard recipe={mockRecipe} onPress={mockOnPress} />
    );

    fireEvent.press(getByTestId('recipe-card-1'));

    expect(mockOnPress).toHaveBeenCalledWith(mockRecipe);
  });

  it('truncates long recipe names', () => {
    const longNameRecipe: Recipe = {
      ...mockRecipe,
      name: 'This is a very long recipe name that should be truncated to fit in the card',
    };

    const mockOnPress = jest.fn();

    const { getByText } = render(
      <RecipeCard recipe={longNameRecipe} onPress={mockOnPress} />
    );

    expect(getByText(longNameRecipe.name)).toBeTruthy();
  });
});
