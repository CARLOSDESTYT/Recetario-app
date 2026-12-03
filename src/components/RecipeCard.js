import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS } from '../theme/colors';
import { formatDuration } from '../utils/recipeUtils';

export default function RecipeCard({ recipe, onPress }) {
  const categoriesLabel = Array.isArray(recipe.categories)
    ? recipe.categories.join(', ')
    : '';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress?.(recipe)}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`Ver receta ${recipe.title}`}
    >
      {recipe.image ? (
        <Image source={recipe.image} style={styles.thumbnail} resizeMode="cover" />
      ) : (
        <View style={styles.placeholderThumbnail}>
          <Ionicons name="image-outline" size={30} color="#7CB342" />
        </View>
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {recipe.title}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{formatDuration(recipe.duration)}</Text>
          {categoriesLabel ? (
            <>
              <View style={styles.dot} />
              <Text style={styles.metaTextCategory} numberOfLines={1}>
                {categoriesLabel}
              </Text>
            </>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 12,
    marginBottom: 14,
    ...SHADOWS.card,
  },
  thumbnail: {
    width: 84,
    height: 70,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.divider,
  },
  placeholderThumbnail: {
    width: 84,
    height: 70,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.placeholderImageBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
    marginHorizontal: 8,
  },
  metaTextCategory: {
    flexShrink: 1,
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});
