import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategoryPill from '../components/CategoryPill';
import RecipeCard from '../components/RecipeCard';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import SearchBar from '../components/SearchBar';
import { CATEGORIES, SEARCH_PLACEHOLDER_RECIPES } from '../data/recipes';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function RecetasScreen({
  navigation,
  route,
  recipes = SEARCH_PLACEHOLDER_RECIPES,
  initialSelectedCategories = ['Comida', 'Postre'],
  onPressBack,
  onPressRecipe,
  onPressSearch,
}) {
  const [searchQuery, setSearchQuery] = useState(route?.params?.query ?? '');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState(
    initialSelectedCategories
  );

  const handlePressBack = () => {
    if (onPressBack) {
      onPressBack();
      return;
    }
    navigation?.goBack();
  };

  const handlePressRecipe = (recipe) => {
    if (onPressRecipe) {
      onPressRecipe(recipe);
      return;
    }
    navigation?.navigate('DetalleReceta', { recipe });
  };

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ScreenHeader
          variant="stacked"
          title="Resultados de búsqueda:"
          onPressBack={handlePressBack}
        />

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onPressSearch={() => onPressSearch?.(searchQuery)}
          style={styles.searchBar}
        />

        <View style={styles.filterRow}>
          <TouchableOpacity
            style={styles.categoriesButton}
            onPress={() => setDropdownOpen((prev) => !prev)}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Filtrar por categorías"
          >
            <Ionicons name="pricetag" size={16} color={COLORS.white} />
            <Text style={styles.categoriesButtonText}>Categorías</Text>
            <Ionicons
              name={dropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={16}
              color={COLORS.white}
            />
          </TouchableOpacity>

          <View style={styles.chipsWrap}>
            {selectedCategories.map((category) => (
              <CategoryPill
                key={category}
                label={category}
                onPress={() => toggleCategory(category)}
                style={styles.chipSpacing}
              />
            ))}
          </View>
        </View>

        {dropdownOpen && (
          <View style={styles.dropdownMenu}>
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategories.includes(category);
              return (
                <TouchableOpacity
                  key={category}
                  style={styles.dropdownOption}
                  onPress={() => toggleCategory(category)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.dropdownOptionText}>{category}</Text>
                  <Ionicons
                    name={isSelected ? 'checkbox' : 'square-outline'}
                    size={20}
                    color={COLORS.primary}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onPress={handlePressRecipe}
          />
        ))}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 32,
  },
  searchBar: {
    marginBottom: 14,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  categoriesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADII.xl,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
    marginBottom: 6,
  },
  categoriesButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
    marginHorizontal: 6,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    flex: 1,
  },
  chipSpacing: {
    marginRight: 8,
    marginBottom: 6,
  },
  dropdownMenu: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.divider,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginBottom: 16,
    ...SHADOWS.card,
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  dropdownOptionText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});
