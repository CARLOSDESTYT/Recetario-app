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
import { CATEGORIES } from '../data/recipes';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function AgregarRecetaScreen({ navigation, onPressBack, onSave }) {
  const [nombre, setNombre] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [ingredientes, setIngredientes] = useState('');
  const [preparacion, setPreparacion] = useState('');
  const [tiempo, setTiempo] = useState('');

  const handlePressBack = () => {
    if (onPressBack) {
      onPressBack();
      return;
    }
    navigation?.goBack();
  };

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handlePressSave = () => {
    onSave?.({
      title: nombre,
      categories: selectedCategories,
      ingredients: ingredientes,
      steps: preparacion,
      duration: tiempo,
    });
  };

  const categoryLabel =
    selectedCategories.length > 0
      ? selectedCategories.join(', ')
      : 'Selecciona categorías';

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
              onChangeText={setNombre}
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
              accessibilityLabel="Seleccionar categorías"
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

            {categoryMenuOpen && (
              <View style={styles.dropdown}>
                {CATEGORIES.map((category) => {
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
                        size={20}
                        color={COLORS.primary}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Ingredientes</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={ingredientes}
              onChangeText={setIngredientes}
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
              onChangeText={setPreparacion}
              placeholder={'Ej.\n• Paso 1: Cocer el pollo\n• Paso 2: ...\n• ...'}
              placeholderTextColor={COLORS.placeholder}
              multiline
              textAlignVertical="top"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Tiempo de preparación</Text>
            <TextInput
              style={styles.input}
              value={tiempo}
              onChangeText={setTiempo}
              placeholder="En minutos"
              placeholderTextColor={COLORS.placeholder}
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handlePressSave}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Guardar receta"
          >
            <Text style={styles.saveButtonText}>Guardar receta</Text>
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
  dropdown: {
    marginTop: 6,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 6,
    ...SHADOWS.card,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  dropdownItemText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  saveButton: {
    marginTop: 8,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 16,
    alignItems: 'center',
    ...SHADOWS.card,
  },
  saveButtonText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
  },
});
