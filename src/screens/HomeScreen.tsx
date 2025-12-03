import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  Text,
  SectionList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { RecipeCard } from '../components/RecipeCard';
import { SearchBar } from '../components/SearchBar';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { useRecipes } from '../hooks/useRecipes';
import { Recipe } from '../types/Recipe';
import { RootStackParamList } from '../navigation/types';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface CategorySection {
  title: string;
  data: Recipe[];
}

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const {
    recipes,
    loading,
    error,
    hasMore,
    search,
    refresh,
    loadMore,
    searchQuery,
  } = useRecipes();

  const [searchValue, setSearchValue] = useState('');

  // Debounced search effect - removed search dependency to prevent infinite loop
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      search(searchValue);
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]); // Only depend on searchValue to prevent infinite re-renders

  // Memoized handlers to prevent re-creation on every render
  const handleRecipePress = useCallback((recipe: Recipe) => {
    navigation.navigate('RecipeDetail', { recipeId: recipe.id });
  }, [navigation]);

  const handleSearchSubmit = useCallback((query: string) => {
    search(query);
  }, [search]);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !loading) {
      loadMore();
    }
  }, [hasMore, loading, loadMore]);

  // Memoized function to group recipes by category
  const sections = useMemo((): CategorySection[] => {
    if (searchQuery) {
      // If searching, just return all results without categories
      return recipes.length > 0 ? [{
        title: 'Search Results',
        data: recipes,
      }] : [];
    }

    const categories: { [key: string]: Recipe[] } = {};

    recipes.forEach(recipe => {
      const mealTypes = recipe.mealType || ['Popular'];
      mealTypes.forEach(mealType => {
        if (!categories[mealType]) {
          categories[mealType] = [];
        }
        // Avoid duplicates
        if (!categories[mealType].find(r => r.id === recipe.id)) {
          categories[mealType].push(recipe);
        }
      });
    });

    // Convert to section format and sort
    const sectionsArray = Object.entries(categories).map(([title, data]) => ({
      title,
      data,
    }));

    // Sort sections by priority
    const sectionOrder = ['Popular', 'Lunch', 'Dinner', 'Breakfast', 'Snack', 'Dessert'];
    sectionsArray.sort((a, b) => {
      const aIndex = sectionOrder.indexOf(a.title);
      const bIndex = sectionOrder.indexOf(b.title);
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });

    return sectionsArray;
  }, [recipes, searchQuery]);

  // Memoized render functions
  const renderRecipe = useCallback(({ item, index }: { item: Recipe; index: number }) => (
    <View style={[styles.recipeContainer, index % 2 === 1 && styles.recipeContainerRight]}>
      <RecipeCard recipe={item} onPress={handleRecipePress} />
    </View>
  ), [handleRecipePress]);

  const renderSectionHeader = useCallback(({ section }: { section: CategorySection }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
    </View>
  ), []);

  const renderSection = useCallback(({ section }: { section: CategorySection }) => (
    <FlatList
      data={section.data}
      keyExtractor={(item) => `${section.title}-${item.id}`}
      renderItem={renderRecipe}
      numColumns={2}
      scrollEnabled={false}
      contentContainerStyle={styles.sectionContent}
    />
  ), [renderRecipe]);

  // Memoized empty state
  const emptyState = useMemo(() => {
    if (loading) return null;

    if (searchQuery && recipes.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No recipes found for "{searchQuery}"
          </Text>
          <Text style={styles.emptySubtext}>
            Try searching with different keywords
          </Text>
        </View>
      );
    }

    return null;
  }, [loading, searchQuery, recipes.length]);

  // Memoized refresh control
  const refreshControl = useMemo(() => (
    <RefreshControl refreshing={loading && recipes.length > 0} onRefresh={refresh} />
  ), [loading, recipes.length, refresh]);

  if (loading && recipes.length === 0) {
    return <LoadingState message="Loading delicious recipes..." />;
  }

  if (error && recipes.length === 0) {
    return <ErrorState message={error} onRetry={refresh} />;
  }

  return (
    <View style={styles.container} testID="home-screen">
      <SearchBar
        value={searchValue}
        onChangeText={setSearchValue}
        onSearch={handleSearchSubmit}
        placeholder="Search by name or meal type"
      />

      {sections.length === 0 ? (
        emptyState
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={() => null}
          renderSectionHeader={renderSectionHeader}
          renderSectionFooter={renderSection}
          contentContainerStyle={styles.listContent}
          refreshControl={refreshControl}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.1}
          showsVerticalScrollIndicator={false}
          testID="recipes-list"
          stickySectionHeadersEnabled={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  sectionHeader: {
    marginTop: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
  sectionContent: {
    paddingBottom: 8,
  },
  recipeContainer: {
    flex: 1,
    paddingRight: 8,
  },
  recipeContainerRight: {
    paddingRight: 0,
    paddingLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
});
