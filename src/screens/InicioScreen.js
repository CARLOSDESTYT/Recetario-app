import { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProjectInfoModal from '../components/ProjectInfoModal';
import RecipeCard from '../components/RecipeCard';
import ScreenContainer from '../components/ScreenContainer';
import SearchBar from '../components/SearchBar';
import { BEAR_CHEF_IMAGE, SAMPLE_RECIPES } from '../data/recipes';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function InicioScreen({
  navigation,
  recipes = SAMPLE_RECIPES,
  onPressRecipe,
  onPressAdd,
  onPressSearch,
}) {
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
          contentContainerStyle={styles.scrollContent}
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
              resizeMode="cover"
            />
            <View style={styles.heroTextContainer}>
              <Text style={styles.heroTitle}>{'¿Qué cocino\nhoy?'}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Mis Recetas</Text>

          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onPress={handlePressRecipe}
            />
          ))}
        </ScrollView>

        <TouchableOpacity
          style={styles.fab}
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
    backgroundColor: COLORS.primary,
    overflow: 'hidden',
    justifyContent: 'center',
    marginBottom: 22,
    ...SHADOWS.card,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  heroTextContainer: {
    paddingHorizontal: 20,
    maxWidth: '56%',
  },
  heroTitle: {
    fontSize: 27,
    lineHeight: 33,
    fontWeight: '800',
    color: COLORS.white,
  },
  sectionTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 14,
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
