import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test-utils/test-utils';
import { SearchBar } from '../SearchBar';

describe('SearchBar', () => {
  it('renders with placeholder text', () => {
    const mockOnSearch = jest.fn();
    const mockOnChangeText = jest.fn();

    const { getByPlaceholderText } = render(
      <SearchBar
        value=""
        onSearch={mockOnSearch}
        onChangeText={mockOnChangeText}
        placeholder="Search recipes..."
      />
    );

    expect(getByPlaceholderText('Search recipes...')).toBeTruthy();
  });

  it('calls onChangeText when text is entered', () => {
    const mockOnSearch = jest.fn();
    const mockOnChangeText = jest.fn();

    const { getByTestId } = render(
      <SearchBar
        value=""
        onSearch={mockOnSearch}
        onChangeText={mockOnChangeText}
      />
    );

    const input = getByTestId('search-input');
    fireEvent.changeText(input, 'pasta');

    expect(mockOnChangeText).toHaveBeenCalledWith('pasta');
  });

  it('calls onSearch when search is submitted', () => {
    const mockOnSearch = jest.fn();
    const mockOnChangeText = jest.fn();

    const { getByTestId } = render(
      <SearchBar
        value="chicken"
        onSearch={mockOnSearch}
        onChangeText={mockOnChangeText}
      />
    );

    const input = getByTestId('search-input');
    fireEvent(input, 'submitEditing');

    expect(mockOnSearch).toHaveBeenCalledWith('chicken');
  });

  it('shows clear button when there is text', () => {
    const mockOnSearch = jest.fn();
    const mockOnChangeText = jest.fn();

    const { getByTestId } = render(
      <SearchBar
        value="test"
        onSearch={mockOnSearch}
        onChangeText={mockOnChangeText}
      />
    );

    expect(getByTestId('clear-search')).toBeTruthy();
  });

  it('hides clear button when there is no text', () => {
    const mockOnSearch = jest.fn();
    const mockOnChangeText = jest.fn();

    const { queryByTestId } = render(
      <SearchBar
        value=""
        onSearch={mockOnSearch}
        onChangeText={mockOnChangeText}
      />
    );

    expect(queryByTestId('clear-search')).toBeFalsy();
  });

  it('clears text when clear button is pressed', () => {
    const mockOnSearch = jest.fn();
    const mockOnChangeText = jest.fn();

    const { getByTestId } = render(
      <SearchBar
        value="test"
        onSearch={mockOnSearch}
        onChangeText={mockOnChangeText}
      />
    );

    const clearButton = getByTestId('clear-search');
    fireEvent.press(clearButton);

    expect(mockOnChangeText).toHaveBeenCalledWith('');
    expect(mockOnSearch).toHaveBeenCalledWith('');
  });
});
