import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { useRecipeDetail } from '../hooks/useRecipeDetail';
import { useFavorites } from '../context/FavoritesContext';
import { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');

type RecipeDetailRouteProp = RouteProp<RootStackParamList, 'RecipeDetail'>;

export const RecipeDetailScreen: React.FC = () => {
  const route = useRoute<RecipeDetailRouteProp>();
  const { recipeId } = route.params;

  const { recipe, loading, error } = useRecipeDetail(recipeId);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  const [isRecipeFavorite, setIsRecipeFavorite] = useState(false);

  useEffect(() => {
    if (recipe) {
      setIsRecipeFavorite(isFavorite(recipe.id));
    }
  }, [recipe, isFavorite]);

  const getTagColor = (tag: string): string => {
    const tagLower = tag.toLowerCase();

    // Define colors for different tag types like in the design
    if (tagLower.includes('protein') || tagLower.includes('high protein')) return '#4CAF50'; // Green
    if (tagLower.includes('family') || tagLower.includes('favourite')) return '#2196F3'; // Blue
    if (tagLower.includes('freezable') || tagLower.includes('not freezable')) return '#FF9800'; // Orange
    if (tagLower.includes('easy') || tagLower.includes('quick')) return '#9C27B0'; // Purple
    if (tagLower.includes('healthy') || tagLower.includes('low fat')) return '#4CAF50'; // Green
    if (tagLower.includes('spicy') || tagLower.includes('hot')) return '#F44336'; // Red
    if (tagLower.includes('vegetarian') || tagLower.includes('vegan')) return '#8BC34A'; // Light Green

    // Default colors for other tags
    return '#4CAF50'; // Default green
  };

  const handleFavoriteToggle = async () => {
    if (!recipe) return;

    try {
      if (isRecipeFavorite) {
        await removeFromFavorites(recipe.id);
        setIsRecipeFavorite(false);
      } else {
        await addToFavorites(recipe);
        setIsRecipeFavorite(true);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to update favorites. Please try again.');
    }
  };

  if (loading) {
    return <LoadingState message="Loading recipe details..." />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  if (!recipe) {
    return <ErrorState message="Recipe not found" />;
  }

  return (
    <ScrollView style={styles.container} testID="recipe-detail-screen">
      <Image
        source={{ uri: recipe.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{recipe.name}</Text>
            {recipe.cuisine && (
              <Text style={styles.category}>{recipe.cuisine}</Text>
            )}
          </View>

          <TouchableOpacity
            style={[styles.favoriteButton, isRecipeFavorite && styles.favoriteButtonActive]}
            onPress={handleFavoriteToggle}
            testID="favorite-button"
          >
            <Icon
              name={isRecipeFavorite ? 'favorite' : 'favorite-border'}
              size={24}
              color={isRecipeFavorite ? '#FFFFFF' : '#FF6B6B'}
            />
          </TouchableOpacity>
        </View>

        {/* Tags Section */}
        {recipe.tags && recipe.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {recipe.tags.map((tag, index) => (
              <View
                key={index}
                style={[
                  styles.tag,
                  { backgroundColor: getTagColor(tag) }
                ]}
              >
                <Text style={styles.tagText}>{tag.toUpperCase()}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Recipe Info */}
        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Servings</Text>
            <Text style={styles.infoValue}>
              {recipe.servings ? `${recipe.servings} people` : '2 people'}
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Cook time</Text>
            <Text style={styles.infoValue}>
              {recipe.cookTimeMinutes ? `${recipe.cookTimeMinutes}' min` : "25' min"}
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Rating</Text>
            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Icon
                  key={star}
                  name="star"
                  size={16}
                  color={star <= Math.floor(recipe.rating || 4) ? '#FFD700' : '#E0E0E0'}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Ingredients */}
        {recipe.ingredients && recipe.ingredients.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            {recipe.ingredients.map((ingredient, index) => (
              <View key={index} style={styles.ingredientItem}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={styles.ingredientText}>{ingredient}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Instructions */}
        {recipe.instructions && recipe.instructions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            {recipe.instructions.map((instruction, index) => (
              <View key={index} style={styles.instructionItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.instructionText}>{instruction}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: width,
    height: 300,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleContainer: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
    lineHeight: 36,
  },
  category: {
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  favoriteButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  favoriteButtonActive: {
    backgroundColor: '#FF6B6B',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  infoCard: {
    flex: 1,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '600',
    textAlign: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginTop: 2,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#FF6B6B',
    marginRight: 12,
    marginTop: 2,
  },
  ingredientText: {
    fontSize: 16,
    color: '#333333',
    flex: 1,
    lineHeight: 24,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  stepNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  instructionText: {
    fontSize: 16,
    color: '#333333',
    flex: 1,
    lineHeight: 24,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});
