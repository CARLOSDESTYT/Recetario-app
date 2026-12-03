import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import { useRecipes } from '../context/RecipesContext';
import { COLORS, RADII, SHADOWS } from '../theme/colors';
import {
  formatDuration,
  parseMultilineItems,
  sanitizeMinutesInput,
} from '../utils/recipeUtils';

export default function AgregarRecetaScreen({ navigation, onPressBack, onSave }) {
  const { categories, addCategory, addRecipe } = useRecipes();

  const [nombre, setNombre] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [newCategoryText, setNewCategoryText] = useState('');
  const [ingredientes, setIngredientes] = useState('');
  const [preparacion, setPreparacion] = useState('');
  const [tiempo, setTiempo] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handlePressBack = () => {
    if (onPressBack) {
      onPressBack();
      return;
    }
    navigation?.goBack();
  };

  const toggleCategory = (category) => {
    setErrorMessage('');
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleAddNewCategory = async () => {
    const trimmed = newCategoryText.trim();
    if (!trimmed) {
      return;
    }

    const savedCategory = await addCategory(trimmed);
    if (savedCategory) {
      setSelectedCategories((prev) =>
        prev.includes(savedCategory) ? prev : [...prev, savedCategory]
      );
      setNewCategoryText('');
      setErrorMessage('');
    }
  };

  const handleTimeChange = (text) => {
    setErrorMessage('');
    setTiempo(sanitizeMinutesInput(text));
  };

  const handlePressSave = async () => {
    if (isSaving) {
      return;
    }

    const trimmedTitle = nombre.trim();
    const parsedIngredients = parseMultilineItems(ingredientes);
    const parsedSteps = parseMultilineItems(preparacion);
    const durationMinutes = Number.parseInt(tiempo, 10);

    let finalCategories = [...selectedCategories];
    if (newCategoryText.trim()) {
      const added = await addCategory(newCategoryText);
      if (added && !finalCategories.includes(added)) {
        finalCategories.push(added);
      }
      setSelectedCategories(finalCategories);
      setNewCategoryText('');
    }

    if (!trimmedTitle) {
      setErrorMessage('Ingresa el nombre de la receta.');
      return;
    }
    if (finalCategories.length === 0) {
      setErrorMessage('Agrega o selecciona al menos una categoría.');
      return;
    }
    if (parsedIngredients.length === 0) {
      setErrorMessage('Ingresa al menos un ingrediente.');
      return;
    }
    if (parsedSteps.length === 0) {
      setErrorMessage('Ingresa al menos un paso de preparación.');
      return;
    }
    if (Number.isNaN(durationMinutes) || durationMinutes <= 0) {
      setErrorMessage('Ingresa un tiempo válido en minutos (mayor a 0).');
      return;
    }

    setIsSaving(true);
    setErrorMessage('');

    try {
      const createdRecipe = await addRecipe({
        title: trimmedTitle,
        categories: finalCategories,
        ingredients: parsedIngredients,
        steps: parsedSteps,
        duration: durationMinutes,
      });

      onSave?.(createdRecipe);
      if (!onSave) {
        navigation?.goBack();
      }
    } catch {
      setErrorMessage('No se pudo guardar la receta. Intenta de nuevo.');
    } finally {
      setIsSaving(false);
    }
  };

  const categoryLabel =
    selectedCategories.length > 0
      ? selectedCategories.join(', ')
      : 'Selecciona o crea categorías';

  const parsedPreviewMinutes = Number.parseInt(tiempo, 10);
  const showHoursPreview = !Number.isNaN(parsedPreviewMinutes) && parsedPreviewMinutes >= 60;

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <ScreenHeader
            variant="inline"
            title="Agregar receta"
            onPressBack={handlePressBack}
          />

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Nombre de la receta</Text>
            <TextInput
              style={styles.input}
              value={nombre}
              onChangeText={(text) => {
                setErrorMessage('');
                setNombre(text);
              }}
              placeholder="Ej. Tacos de pollo"
              placeholderTextColor={COLORS.placeholder}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Categoría</Text>
            <TouchableOpacity
              style={styles.selectBox}
              onPress={() => setCategoryMenuOpen((prev) => !prev)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Seleccionar o crear categorías"
            >
              <Text
                style={[
                  styles.selectText,
                  selectedCategories.length === 0 && styles.placeholderText,
                ]}
                numberOfLines={1}
              >
                {categoryLabel}
              </Text>
              <Ionicons
                name={categoryMenuOpen ? 'caret-up' : 'caret-down'}
                size={16}
                color={COLORS.textPrimary}
              />
            </TouchableOpacity>

            {selectedCategories.length > 0 && (
              <View style={styles.selectedChipsWrap}>
                {selectedCategories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={styles.selectedChip}
                    onPress={() => toggleCategory(category)}
                    activeOpacity={0.75}
                    accessibilityRole="button"
                    accessibilityLabel={`Quitar categoría ${category}`}
                  >
                    <View style={styles.chipDot} />
                    <Text style={styles.selectedChipText}>{category}</Text>
                    <Ionicons
                      name="close"
                      size={14}
                      color={COLORS.textPrimary}
                      style={styles.chipRemoveIcon}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {categoryMenuOpen && (
              <View style={styles.dropdown}>
                <View style={styles.newCategoryRow}>
                  <TextInput
                    style={styles.newCategoryInput}
                    value={newCategoryText}
                    onChangeText={setNewCategoryText}
                    placeholder="Nueva categoría (ej. Postres)"
                    placeholderTextColor={COLORS.placeholder}
                    returnKeyType="done"
                    onSubmitEditing={handleAddNewCategory}
                  />
                  <TouchableOpacity
                    style={[
                      styles.addCategoryButton,
                      !newCategoryText.trim() && styles.addCategoryButtonDisabled,
                    ]}
                    onPress={handleAddNewCategory}
                    disabled={!newCategoryText.trim()}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Agregar nueva categoría"
                  >
                    <Ionicons name="add" size={20} color={COLORS.white} />
                    <Text style={styles.addCategoryButtonText}>Agregar</Text>
                  </TouchableOpacity>
                </View>

                {categories.length === 0 ? (
                  <Text style={styles.emptyCategoriesHint}>
                    Aún no hay categorías guardadas. Escribe la primera arriba y
                    toca Agregar.
                  </Text>
                ) : (
                  <View style={styles.savedCategoriesList}>
                    {categories.map((category) => {
                      const isSelected = selectedCategories.includes(category);
                      return (
                        <TouchableOpacity
                          key={category}
                          style={styles.dropdownItem}
                          onPress={() => toggleCategory(category)}
                          activeOpacity={0.7}
                        >
                          <Text style={styles.dropdownItemText}>{category}</Text>
                          <Ionicons
                            name={isSelected ? 'checkbox' : 'square-outline'}
                            size={22}
                            color={COLORS.primary}
                          />
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Ingredientes</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={ingredientes}
              onChangeText={(text) => {
                setErrorMessage('');
                setIngredientes(text);
              }}
              placeholder={'Ej.\n• Pechuga de pollo\n• 1 cebolla\n• ...'}
              placeholderTextColor={COLORS.placeholder}
              multiline
              textAlignVertical="top"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Preparación</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={preparacion}
              onChangeText={(text) => {
                setErrorMessage('');
                setPreparacion(text);
              }}
              placeholder={'Ej.\n• Paso 1: Cocer el pollo\n• Paso 2: ...\n• ...'}
              placeholderTextColor={COLORS.placeholder}
              multiline
              textAlignVertical="top"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Tiempo de preparación (minutos)</Text>
            <TextInput
              style={styles.input}
              value={tiempo}
              onChangeText={handleTimeChange}
              placeholder="Solo números, en minutos (ej. 45 o 90)"
              placeholderTextColor={COLORS.placeholder}
              keyboardType="number-pad"
              maxLength={4}
            />
            {showHoursPreview && (
              <Text style={styles.durationPreview}>
                Equivale a {formatDuration(parsedPreviewMinutes)}
              </Text>
            )}
          </View>

          {!!errorMessage && (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle" size={18} color={COLORS.primary} />
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          )}

          <TouchableOpacity
            style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
            onPress={handlePressSave}
            disabled={isSaving}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Guardar receta"
          >
            <Text style={styles.saveButtonText}>
              {isSaving ? 'Guardando...' : 'Guardar receta'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 36,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  multilineInput: {
    minHeight: 120,
    paddingTop: 12,
    lineHeight: 22,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  selectText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginRight: 8,
  },
  placeholderText: {
    color: COLORS.placeholder,
  },
  selectedChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  selectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.chipBackground,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 6,
  },
  chipDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.accent,
    marginRight: 6,
  },
  selectedChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  chipRemoveIcon: {
    marginLeft: 6,
  },
  dropdown: {
    marginTop: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: RADII.md,
    padding: 12,
    ...SHADOWS.card,
  },
  newCategoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  newCategoryInput: {
    flex: 1,
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginRight: 8,
  },
  addCategoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addCategoryButtonDisabled: {
    opacity: 0.45,
  },
  addCategoryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
  },
  emptyCategoriesHint: {
    fontSize: 13.5,
    lineHeight: 19,
    color: COLORS.textMuted,
    paddingVertical: 6,
  },
  savedCategoriesList: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    paddingTop: 4,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  dropdownItemText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  durationPreview: {
    marginTop: 6,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.primary,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCE9E1',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  errorText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primaryPressed,
  },
  saveButton: {
    marginTop: 8,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 16,
    alignItems: 'center',
    ...SHADOWS.card,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
  },
});
