import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import { useRecipes } from '../context/RecipesContext';
import { COLORS, RADII, SHADOWS } from '../theme/colors';
import { formatDuration } from '../utils/recipeUtils';

export default function DetalleRecetaScreen({
  navigation,
  route,
  recipe,
  onPressBack,
  onPressEdit,
}) {
  const { recipes } = useRecipes();
  const insets = useSafeAreaInsets();
  const fabBottom = Math.max(insets.bottom, 48) + 20;
  const paramRecipe = route?.params?.recipe ?? recipe;
  const currentRecipe =
    (paramRecipe?.id && recipes.find((item) => item.id === paramRecipe.id)) ||
    paramRecipe;
  const categories = Array.isArray(currentRecipe?.categories)
    ? currentRecipe.categories
    : [];
  const ingredients = Array.isArray(currentRecipe?.ingredients)
    ? currentRecipe.ingredients
    : [];
  const steps = Array.isArray(currentRecipe?.steps)
    ? currentRecipe.steps
    : [];

  const handlePressBack = () => {
    if (onPressBack) {
      onPressBack();
      return;
    }
    navigation?.goBack();
  };

  const handlePressEdit = () => {
    if (!currentRecipe) {
      return;
    }
    if (onPressEdit) {
      onPressEdit(currentRecipe);
      return;
    }
    navigation?.navigate('EditarReceta', { recipe: currentRecipe });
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
          <ScreenHeader
            variant="inline"
            centered
            title="Detalle"
            onPressBack={handlePressBack}
          />

          {!currentRecipe ? (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>Receta no encontrada</Text>
            </View>
          ) : (
            <>
              <View style={styles.heroImageWrapper}>
                {currentRecipe.image ? (
                  <Image
                    source={currentRecipe.image}
                    style={styles.heroImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.heroPlaceholder}>
                    <Ionicons name="restaurant-outline" size={48} color={COLORS.primary} />
                  </View>
                )}
              </View>

              <Text style={styles.recipeTitle}>{currentRecipe.title}</Text>
              <Text style={styles.recipeMeta}>
                {formatDuration(currentRecipe.duration)}
                {` • ${categories.length > 0 ? categories.join(' • ') : 'sin categoria'}`}
              </Text>

              <View style={styles.sectionCard}>
                <Text style={styles.sectionTitle}>Ingredientes</Text>
                {ingredients.map((item, index) => (
                  <View key={`${item}-${index}`} style={styles.bulletRow}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.sectionCard}>
                <Text style={styles.sectionTitle}>Preparación</Text>
                {steps.map((step, index) => (
                  <View key={`${step}-${index}`} style={styles.bulletRow}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{step}</Text>
                  </View>
                ))}
              </View>
            </>
          )}
        </ScrollView>

        {!!currentRecipe && (
          <TouchableOpacity
            style={[styles.fab, { bottom: fabBottom }]}
            onPress={handlePressEdit}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Editar receta"
          >
            <Ionicons name="create-outline" size={34} color={COLORS.white} />
          </TouchableOpacity>
        )}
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
  heroImageWrapper: {
    borderRadius: RADII.lg + 2,
    backgroundColor: COLORS.surface,
    marginBottom: 18,
    ...SHADOWS.card,
  },
  heroImage: {
    width: '100%',
    height: 196,
    borderRadius: RADII.lg + 2,
  },
  heroPlaceholder: {
    width: '100%',
    height: 196,
    borderRadius: RADII.lg + 2,
    backgroundColor: COLORS.placeholderImageBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipeTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  recipeMeta: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 18,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg + 2,
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginBottom: 16,
    ...SHADOWS.card,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.textPrimary,
    marginRight: 10,
    fontWeight: '700',
  },
  bulletText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.textPrimary,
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
