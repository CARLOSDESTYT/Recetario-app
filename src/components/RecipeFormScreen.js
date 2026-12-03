import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Image,
  Keyboard,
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
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CategoryDropdownModal from './CategoryDropdownModal';
import ScreenContainer from './ScreenContainer';
import ScreenHeader from './ScreenHeader';
import { useRecipes } from '../context/RecipesContext';
import { COLORS, RADII, SHADOWS } from '../theme/colors';
import {
  formatDuration,
  parseMultilineItems,
  sanitizeMinutesInput,
} from '../utils/recipeUtils';

function normalizeImageSource(image) {
  if (!image) {
    return null;
  }
  return typeof image === 'string' ? { uri: image } : image;
}

/**
 * Shared recipe form screen used by both create and edit recipe flows.
 */
export default function RecipeFormScreen({
  headerTitle,
  submitLabel,
  submittingLabel = 'Guardando...',
  initialRecipe = null,
  onPressBack,
  onSubmitRecipe,
  onPressDelete,
  deleteLabel = 'Eliminar receta',
  isDeleting = false,
}) {
  const { categories, addCategory, deleteCategory } = useRecipes();
  const insets = useSafeAreaInsets();

  const [nombre, setNombre] = useState(initialRecipe?.title ?? '');
  const [image, setImage] = useState(() => normalizeImageSource(initialRecipe?.image));
  const [selectedCategories, setSelectedCategories] = useState(() =>
    Array.isArray(initialRecipe?.categories) ? initialRecipe.categories : []
  );
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [ingredientes, setIngredientes] = useState(() =>
    Array.isArray(initialRecipe?.ingredients) ? initialRecipe.ingredients.join('\n') : ''
  );
  const [preparacion, setPreparacion] = useState(() =>
    Array.isArray(initialRecipe?.steps) ? initialRecipe.steps.join('\n') : ''
  );
  const [tiempo, setTiempo] = useState(() =>
    initialRecipe?.duration ? String(initialRecipe.duration) : ''
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const [focusedField, setFocusedField] = useState(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const [maxContainerHeight, setMaxContainerHeight] = useState(0);

  const scrollViewRef = useRef(null);
  const fieldLayoutsRef = useRef({});
  const ingredientesInputRef = useRef(null);

  const isBusy = isSaving || isDeleting;
  const isAndroid = Platform.OS === 'android';

  useEffect(() => {
    if (Platform.OS === 'web') {
      return undefined;
    }

    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates?.height ?? 0);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
      setFocusedField(null);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const shrunkAmount = Math.max(0, maxContainerHeight - containerHeight);
  const androidKeyboardPadding = isAndroid
    ? Math.max(0, keyboardHeight - shrunkAmount)
    : 0;
  const visibleViewportHeight = Math.max(
    180,
    containerHeight - androidKeyboardPadding
  );

  const scrollToField = useCallback(
    (fieldKey) => {
      const layout = fieldLayoutsRef.current[fieldKey];
      if (!layout || !scrollViewRef.current) {
        return;
      }

      const targetY =
        layout.height + 32 <= visibleViewportHeight
          ? Math.max(0, layout.y - 16)
          : Math.max(0, layout.y + layout.height + 24 - visibleViewportHeight);

      scrollViewRef.current.scrollTo({ y: targetY, animated: true });
    },
    [visibleViewportHeight]
  );

  useEffect(() => {
    if (Platform.OS === 'web' || !focusedField || keyboardHeight <= 0) {
      return undefined;
    }

    const timer = setTimeout(() => {
      scrollToField(focusedField);
    }, 90);

    return () => clearTimeout(timer);
  }, [focusedField, keyboardHeight, scrollToField]);

  const handleRootLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setContainerHeight(height);
    if (keyboardHeight === 0) {
      setMaxContainerHeight((prev) => (height > prev ? height : prev));
    }
  };

  const saveFieldLayout = (fieldKey, layout) => {
    fieldLayoutsRef.current[fieldKey] = layout;
  };

  const handleFieldFocus = (fieldKey) => {
    setFocusedField(fieldKey);
    if (Platform.OS !== 'web' && keyboardHeight > 0) {
      setTimeout(() => scrollToField(fieldKey), 50);
    }
  };

  const launchPicker = async (source) => {
    setErrorMessage('');
    const isCamera = source === 'camera';
    try {
      if (isCamera) {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          setErrorMessage('Se necesita permiso para usar la cámara.');
          return;
        }
      } else if (Platform.OS !== 'web') {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          setErrorMessage('Se necesita permiso para acceder a tu galería de fotos.');
          return;
        }
      }

      const pickerFn = isCamera
        ? ImagePicker.launchCameraAsync
        : ImagePicker.launchImageLibraryAsync;

      const result = await pickerFn({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setImage({ uri: result.assets[0].uri });
      }
    } catch {
      setErrorMessage(
        isCamera ? 'No se pudo tomar la foto.' : 'No se pudo seleccionar la imagen.'
      );
    }
  };

  const toggleCategory = (category) => {
    setErrorMessage('');
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleCreateCategory = async (categoryName) => {
    const savedCategory = await addCategory(categoryName);
    if (savedCategory) {
      setSelectedCategories((prev) =>
        prev.includes(savedCategory) ? prev : [...prev, savedCategory]
      );
      setErrorMessage('');
    }
  };

  const handleDeleteCategory = async (categoryName) => {
    await deleteCategory(categoryName);
    const targetLower = categoryName.toLowerCase();
    setSelectedCategories((prev) =>
      prev.filter((item) => item.toLowerCase() !== targetLower)
    );
  };

  const handleTimeChange = (text) => {
    setErrorMessage('');
    setTiempo(sanitizeMinutesInput(text));
  };

  const handlePressSave = async () => {
    if (isBusy) {
      return;
    }

    Keyboard.dismiss();

    const trimmedTitle = nombre.trim();
    const parsedIngredients = parseMultilineItems(ingredientes);
    const parsedSteps = parseMultilineItems(preparacion);
    const durationMinutes = Number.parseInt(tiempo, 10);

    if (!trimmedTitle) {
      setErrorMessage('Ingresa el nombre de la receta.');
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
      await onSubmitRecipe?.({
        title: trimmedTitle,
        categories: selectedCategories,
        ingredients: parsedIngredients,
        steps: parsedSteps,
        duration: durationMinutes,
        image: normalizeImageSource(image),
      });
    } catch {
      setErrorMessage('No se pudo guardar la receta. Intenta de nuevo.');
    } finally {
      setIsSaving(false);
    }
  };

  const categoryLabel =
    selectedCategories.length > 0
      ? selectedCategories.join(', ')
      : 'Selecciona o crea categorías (opcional)';

  const parsedPreviewMinutes = Number.parseInt(tiempo, 10);
  const showHoursPreview = !Number.isNaN(parsedPreviewMinutes) && parsedPreviewMinutes >= 60;

  return (
    <ScreenContainer>
      <View
        style={[styles.flex, { paddingBottom: androidKeyboardPadding }]}
        onLayout={handleRootLayout}
      >
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: Math.max(insets.bottom, 48) + 24 },
            ]}
          >
            <ScreenHeader
              variant="inline"
              title={headerTitle}
              onPressBack={() => {
                Keyboard.dismiss();
                onPressBack?.();
              }}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Imagen (opcional)</Text>
              {image ? (
                <View style={styles.imagePreviewCard}>
                  <Image
                    source={image}
                    style={styles.imagePreview}
                    resizeMode="cover"
                  />
                  <View style={styles.imageActionsRow}>
                    <TouchableOpacity
                      style={styles.imageActionButton}
                      onPress={() => launchPicker('library')}
                      activeOpacity={0.8}
                    >
                      <Ionicons name="images-outline" size={18} color={COLORS.primary} />
                      <Text style={styles.imageActionText}>Cambiar</Text>
                    </TouchableOpacity>
                    {Platform.OS !== 'web' && (
                      <TouchableOpacity
                        style={styles.imageActionButton}
                        onPress={() => launchPicker('camera')}
                        activeOpacity={0.8}
                      >
                        <Ionicons name="camera-outline" size={18} color={COLORS.primary} />
                        <Text style={styles.imageActionText}>Cámara</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={[styles.imageActionButton, styles.removeImageButton]}
                      onPress={() => setImage(null)}
                      activeOpacity={0.8}
                    >
                      <Ionicons name="trash-outline" size={18} color="#D32F2F" />
                      <Text style={styles.removeImageText}>Quitar</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <View style={styles.imageEmptyCard}>
                  <Ionicons name="image-outline" size={34} color={COLORS.primary} />
                  <Text style={styles.imageEmptyTitle}>Agrega una foto del platillo</Text>
                  <View style={styles.imageButtonsRow}>
                    <TouchableOpacity
                      style={styles.pickImageButton}
                      onPress={() => launchPicker('library')}
                      activeOpacity={0.85}
                      accessibilityRole="button"
                      accessibilityLabel="Elegir imagen de la galería"
                    >
                      <Ionicons name="images-outline" size={18} color={COLORS.white} />
                      <Text style={styles.pickImageButtonText}>Galería</Text>
                    </TouchableOpacity>
                    {Platform.OS !== 'web' && (
                      <TouchableOpacity
                        style={styles.pickImageButtonSecondary}
                        onPress={() => launchPicker('camera')}
                        activeOpacity={0.85}
                        accessibilityRole="button"
                        accessibilityLabel="Tomar foto con cámara"
                      >
                        <Ionicons name="camera-outline" size={18} color={COLORS.primary} />
                        <Text style={styles.pickImageButtonSecondaryText}>Cámara</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              )}
            </View>

            <View
              style={styles.fieldGroup}
              onLayout={(e) => saveFieldLayout('nombre', e.nativeEvent.layout)}
            >
              <Text style={styles.label}>Nombre de la receta</Text>
              <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={(text) => {
                  setErrorMessage('');
                  setNombre(text);
                }}
                onFocus={() => handleFieldFocus('nombre')}
                placeholder="Ej. Tacos de pollo"
                placeholderTextColor={COLORS.placeholder}
                returnKeyType="next"
                onSubmitEditing={() => ingredientesInputRef.current?.focus()}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Categoría (opcional)</Text>
              <TouchableOpacity
                style={styles.selectBox}
                onPress={() => {
                  Keyboard.dismiss();
                  setCategoryMenuOpen(true);
                }}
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
            </View>

            <View
              style={styles.fieldGroup}
              onLayout={(e) => saveFieldLayout('ingredientes', e.nativeEvent.layout)}
            >
              <Text style={styles.label}>Ingredientes</Text>
              <TextInput
                ref={ingredientesInputRef}
                style={[styles.input, styles.multilineInput]}
                value={ingredientes}
                onChangeText={(text) => {
                  setErrorMessage('');
                  setIngredientes(text);
                }}
                onFocus={() => handleFieldFocus('ingredientes')}
                onContentSizeChange={() => {
                  if (focusedField === 'ingredientes' && keyboardHeight > 0) {
                    scrollToField('ingredientes');
                  }
                }}
                placeholder={'Ej.\n• Pechuga de pollo\n• 1 cebolla\n• ...'}
                placeholderTextColor={COLORS.placeholder}
                multiline
                textAlignVertical="top"
              />
            </View>

            <View
              style={styles.fieldGroup}
              onLayout={(e) => saveFieldLayout('preparacion', e.nativeEvent.layout)}
            >
              <Text style={styles.label}>Preparación</Text>
              <TextInput
                style={[styles.input, styles.multilineInput]}
                value={preparacion}
                onChangeText={(text) => {
                  setErrorMessage('');
                  setPreparacion(text);
                }}
                onFocus={() => handleFieldFocus('preparacion')}
                onContentSizeChange={() => {
                  if (focusedField === 'preparacion' && keyboardHeight > 0) {
                    scrollToField('preparacion');
                  }
                }}
                placeholder={'Ej.\n• Paso 1: Cocer el pollo\n• Paso 2: ...\n• ...'}
                placeholderTextColor={COLORS.placeholder}
                multiline
                textAlignVertical="top"
              />
            </View>

            <View
              style={styles.fieldGroup}
              onLayout={(e) => saveFieldLayout('tiempo', e.nativeEvent.layout)}
            >
              <Text style={styles.label}>Tiempo de preparación (minutos)</Text>
              <TextInput
                style={styles.input}
                value={tiempo}
                onChangeText={handleTimeChange}
                onFocus={() => handleFieldFocus('tiempo')}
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
              style={[styles.saveButton, isBusy && styles.buttonDisabled]}
              onPress={handlePressSave}
              disabled={isBusy}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel={submitLabel}
            >
              <Text style={styles.saveButtonText}>
                {isSaving ? submittingLabel : submitLabel}
              </Text>
            </TouchableOpacity>

            {!!onPressDelete && (
              <TouchableOpacity
                style={[styles.deleteButton, isBusy && styles.buttonDisabled]}
                onPress={onPressDelete}
                disabled={isBusy}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel={deleteLabel}
              >
                <Ionicons name="trash-outline" size={20} color="#D32F2F" />
                <Text style={styles.deleteButtonText}>{deleteLabel}</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </View>

      <CategoryDropdownModal
        visible={categoryMenuOpen}
        onClose={() => setCategoryMenuOpen(false)}
        categories={categories}
        selectedCategories={selectedCategories}
        onToggleCategory={toggleCategory}
        allowCreate
        onCreateCategory={handleCreateCategory}
        allowDelete
        onDeleteCategory={handleDeleteCategory}
        title="Categorías"
      />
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
  imageEmptyCard: {
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  imageEmptyTitle: {
    marginTop: 6,
    marginBottom: 12,
    fontSize: 14.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  imageButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  pickImageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADII.sm,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  pickImageButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  pickImageButtonSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADII.sm,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pickImageButtonSecondaryText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  imagePreviewCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.divider,
    ...SHADOWS.card,
  },
  imagePreview: {
    width: '100%',
    height: 170,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.divider,
  },
  imageActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    gap: 8,
  },
  imageActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  imageActionText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 5,
  },
  removeImageButton: {
    backgroundColor: '#FDECEC',
    borderColor: '#F7C6C6',
  },
  removeImageText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#D32F2F',
    marginLeft: 5,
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
  buttonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
  },
  deleteButton: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FDECEC',
    borderWidth: 1.5,
    borderColor: '#F7C6C6',
    borderRadius: RADII.md,
    paddingVertical: 14,
  },
  deleteButtonText: {
    marginLeft: 8,
    fontSize: 18,
    fontWeight: '800',
    color: '#D32F2F',
  },
});
