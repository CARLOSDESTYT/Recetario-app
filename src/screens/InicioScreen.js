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
import { BEAR_CHEF_IMAGE, PROJECT_INFO, SAMPLE_RECIPES } from '../data/recipes';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function InicioScreen({
  recipes = SAMPLE_RECIPES,
  onPressRecipe,
  onPressAdd,
  onPressSearch,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [infoVisible, setInfoVisible] = useState(false);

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
            onPressSearch={() => onPressSearch?.(searchQuery)}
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
              onPress={onPressRecipe}
            />
          ))}

          <View style={styles.footerCard}>
            <Text style={styles.footerTitle}>{PROJECT_INFO.subject}</Text>
            <Text style={styles.footerMeta}>
              Profesor: {PROJECT_INFO.professor} · Calendario: {PROJECT_INFO.calendar}
            </Text>
            <Text style={styles.footerMembers}>
              {PROJECT_INFO.members.join('  •  ')}
            </Text>
          </View>
        </ScrollView>

        <TouchableOpacity
          style={styles.fab}
          onPress={onPressAdd}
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
  footerCard: {
    marginTop: 10,
    padding: 14,
    borderRadius: RADII.md,
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  footerTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 3,
  },
  footerMeta: {
    fontSize: 11.5,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  footerMembers: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.textMuted,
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
