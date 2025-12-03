import React, { useState } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { FavoriteCard } from '../components/FavoriteCard';
import { useFavorites } from '../context/FavoritesContext';
import { FavoriteRecipe } from '../types/Recipe';
import { BottomTabParamList } from '../navigation/types';

type FavoritesScreenNavigationProp = BottomTabNavigationProp<BottomTabParamList, 'Favorites'>;

export const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation<FavoritesScreenNavigationProp>();
  const { favorites, removeFromFavorites } = useFavorites();

  const [toastVisible, setToastVisible] = useState(false);
  const [toastOpacity] = useState(new Animated.Value(0));

  const handleRecipePress = (recipe: FavoriteRecipe) => {
    // Navigate to the parent stack to access RecipeDetail
    navigation.getParent()?.navigate('RecipeDetail', { recipeId: recipe.id });
  };

  const handleRemoveFavorite = async (recipeId: number) => {
    try {
      await removeFromFavorites(recipeId);
      showToast();
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const showToast = () => {
    setToastVisible(true);

    Animated.sequence([
      Animated.timing(toastOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(2000),
      Animated.timing(toastOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setToastVisible(false);
    });
  };

  const renderFavorite = ({ item }: { item: FavoriteRecipe }) => (
    <FavoriteCard
      recipe={item}
      onPress={handleRecipePress}
      onRemove={handleRemoveFavorite}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer} testID="empty-favorites">
      <Icon name="favorite-border" size={64} color="#CCCCCC" />
      <Text style={styles.emptyTitle}>No Favorites Yet</Text>
      <Text style={styles.emptySubtitle}>
        Start exploring recipes and add your favorites here
      </Text>
      <TouchableOpacity
        style={styles.exploreButton}
        onPress={() => navigation.navigate('Home')}
        testID="explore-recipes-button"
      >
        <Text style={styles.exploreButtonText}>Explore Recipes</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container} testID="favorites-screen">
      {favorites.length === 0 ? (
        renderEmptyState()
      ) : (
        <>
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderFavorite}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            testID="favorites-list"
          />

          {/* Toast notification */}
          {toastVisible && (
            <Animated.View
              style={[
                styles.toast,
                { opacity: toastOpacity }
              ]}
            >
              <Text style={styles.toastText}>Favourite removed</Text>
            </Animated.View>
          )}
        </>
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
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  exploreButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  toast: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    backgroundColor: '#333333',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
