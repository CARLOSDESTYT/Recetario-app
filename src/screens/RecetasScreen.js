import { useMemo, useState } from 'react';
import {
  Keyboard,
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
import { useRecipes } from '../context/RecipesContext';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function RecetasScreen({
  navigation,
  route,
  recipes: recipesProp,
  categories: categoriesProp,
  initialSelectedCategories = [],
  onPressBack,
  onPressRecipe,
  onPressSearch,
}) {
  const { recipes: storedRecipes, categories: storedCategories } = useRecipes();
  const recipes = recipesProp ?? storedRecipes;
  const availableCategories = categoriesProp ?? storedCategories;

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

  const filteredRecipes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const recipeCategories = Array.isArray(recipe.categories)
        ? recipe.categories
        : [];
      const recipeIngredients = Array.isArray(recipe.ingredients)
        ? recipe.ingredients
        : [];

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.some((cat) => recipeCategories.includes(cat));

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const inTitle = String(recipe.title ?? '').toLowerCase().includes(query);
      const inCategories = recipeCategories.some((cat) =>
        cat.toLowerCase().includes(query)
      );
      const inIngredients = recipeIngredients.some((ing) =>
        ing.toLowerCase().includes(query)
      );

      return inTitle || inCategories || inIngredients;
    });
  }, [recipes, searchQuery, selectedCategories]);

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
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
          onPressSearch={() => {
            Keyboard.dismiss();
            onPressSearch?.(searchQuery);
          }}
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
            {availableCategories.length === 0 ? (
              <Text style={styles.emptyDropdownText}>
                No hay categorías guardadas aún. Crea una al agregar una receta.
              </Text>
            ) : (
              availableCategories.map((category) => {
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
              })
            )}
          </View>
        )}

        {filteredRecipes.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="search-outline" size={36} color={COLORS.primary} />
            <Text style={styles.emptyTitle}>
              {recipes.length === 0
                ? 'Aún no tienes recetas guardadas'
                : 'No se encontraron recetas'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {recipes.length === 0
                ? 'Regresa al inicio y toca el botón + para agregar tu primera receta.'
                : 'Prueba con otro término de búsqueda o cambia las categorías seleccionadas.'}
            </Text>
          </View>
        ) : (
          filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onPress={handlePressRecipe}
            />
          ))
        )}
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
  emptyDropdownText: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
    paddingVertical: 8,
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
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    ...SHADOWS.card,
  },
  emptyTitle: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
