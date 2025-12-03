import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { FavoriteRecipe } from '../types/Recipe';

interface FavoriteCardProps {
  recipe: FavoriteRecipe;
  onPress: (recipe: FavoriteRecipe) => void;
  onRemove: (recipeId: number) => void;
}

export const FavoriteCard: React.FC<FavoriteCardProps> = ({
  recipe,
  onPress,
  onRemove
}) => {
  const handleRemove = () => {
    Alert.alert(
      'Remove Favorite',
      `Remove "${recipe.name}" from favorites?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => onRemove(recipe.id),
        },
      ]
    );
  };

  // Get meal type from recipe name (simple categorization)
  const getMealType = (name: string): string => {
    const nameLower = name.toLowerCase();
    if (nameLower.includes('lunch') || nameLower.includes('sandwich')) return 'LUNCH';
    if (nameLower.includes('dinner') || nameLower.includes('main')) return 'DINNER';
    if (nameLower.includes('breakfast')) return 'BREAKFAST';
    if (nameLower.includes('side')) return 'SIDE DISH';
    if (nameLower.includes('dessert')) return 'DESSERT';
    return 'LUNCH'; // Default
  };

  const getMealTypeColor = (mealType: string): string => {
    switch (mealType) {
      case 'LUNCH': return '#4CAF50';
      case 'DINNER': return '#FF9800';
      case 'BREAKFAST': return '#2196F3';
      case 'SIDE DISH': return '#9C27B0';
      case 'DESSERT': return '#E91E63';
      default: return '#4CAF50';
    }
  };

  const mealType = getMealType(recipe.name);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(recipe)}
      activeOpacity={0.7}
      testID={`favorite-card-${recipe.id}`}
    >
      <Image
        source={{ uri: recipe.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View
          style={[
            styles.mealTypeLabel,
            { backgroundColor: getMealTypeColor(mealType) }
          ]}
        >
          <Text style={styles.mealTypeText}>{mealType}</Text>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {recipe.name}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={handleRemove}
        testID={`remove-favorite-${recipe.id}`}
      >
        <Icon name="delete" size={20} color="#FF6B6B" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  mealTypeLabel: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  mealTypeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    lineHeight: 20,
  },
  removeButton: {
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
