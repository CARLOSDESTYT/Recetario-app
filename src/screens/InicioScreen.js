import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ProjectInfoModal from '../components/ProjectInfoModal';
import RecipeCard from '../components/RecipeCard';
import ScreenContainer from '../components/ScreenContainer';
import SearchBar from '../components/SearchBar';
import { useRecipes } from '../context/RecipesContext';
import { BEAR_CHEF_IMAGE } from '../data/recipes';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function InicioScreen({
  navigation,
  recipes: recipesProp,
  onPressRecipe,
  onPressAdd,
  onPressSearch,
}) {
  const { recipes: storedRecipes, isLoading } = useRecipes();
  const recipes = recipesProp ?? storedRecipes;
  const insets = useSafeAreaInsets();
  const fabBottom = Math.max(insets.bottom, 48) + 20;

  const [searchQuery, setSearchQuery] = useState('');
  const [infoVisible, setInfoVisible] = useState(false);

  const handlePressRecipe = (recipe) => {
    if (onPressRecipe) {
      onPressRecipe(recipe);
      return;
    }
    navigation?.navigate('DetalleReceta', { recipe });
  };

  const handlePressAdd = () => {
    if (onPressAdd) {
      onPressAdd();
      return;
    }
    navigation?.navigate('AgregarReceta');
  };

  const handlePressSearch = () => {
    if (onPressSearch) {
      onPressSearch(searchQuery);
      return;
    }
    navigation?.navigate('Recetas', { query: searchQuery });
  };

  return (
    <ScreenContainer>
      <View style={styles.root}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: fabBottom + 84 },
          ]}
        >
          <View style={styles.headerRow}>
            <Text style={styles.appTitle}>Mi Recetario</Text>
            <TouchableOpacity
              onPress={() => setInfoVisible(true)}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel="Información del proyecto"
            >
              <Ionicons
                name="help-circle-outline"
                size={36}
                color={COLORS.textPrimary}
              />
            </TouchableOpacity>
          </View>

          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onPressSearch={handlePressSearch}
            style={styles.searchBar}
          />

          <View style={styles.heroCard}>
            <Image
              source={BEAR_CHEF_IMAGE}
              style={styles.heroImage}
              resizeMode="contain"
            />
            <View style={styles.heroTextContainer}>
              <Text
                style={styles.heroTitle}
                numberOfLines={2}
                adjustsFontSizeToFit
                maxFontSizeMultiplier={1.15}
              >
                {'¿Qué cocino\nhoy?'}
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Mis Recetas</Text>

          {isLoading ? (
            <View style={styles.emptyCard}>
              <ActivityIndicator size="small" color={COLORS.primary} />
            </View>
          ) : recipes.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="book-outline" size={40} color={COLORS.primary} />
              <Text style={styles.emptyTitle}>Tu recetario está vacío</Text>
              <Text style={styles.emptySubtitle}>
                Toca el botón + para agregar tu primera receta personal.
              </Text>
            </View>
          ) : (
            recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onPress={handlePressRecipe}
              />
            ))
          )}
        </ScrollView>

        <TouchableOpacity
          style={[styles.fab, { bottom: fabBottom }]}
          onPress={handlePressAdd}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Agregar nueva receta"
        >
          <Ionicons name="add-circle-outline" size={40} color={COLORS.white} />
        </TouchableOpacity>

        <ProjectInfoModal
          visible={infoVisible}
          onClose={() => setInfoVisible(false)}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 104,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  appTitle: {
    fontSize: 31,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: -0.3,
  },
  searchBar: {
    marginBottom: 18,
  },
  heroCard: {
    height: 136,
    borderRadius: RADII.lg,
    backgroundColor: '#BA4A1C',
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    ...SHADOWS.card,
  },
  heroImage: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 244,
    height: 136,
  },
  heroTextContainer: {
    zIndex: 2,
    paddingLeft: 20,
    paddingRight: 12,
    maxWidth: '58%',
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '800',
    color: COLORS.white,
    includeFontPadding: false,
  },
  sectionTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 14,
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
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.fab,
  },
});
