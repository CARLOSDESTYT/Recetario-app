import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII, SHADOWS } from '../theme/colors';
import { formatCategoryName, normalizeSearchText } from '../utils/recipeUtils';

export default function CategoryDropdownModal({
  visible,
  onClose,
  categories,
  selectedCategories,
  onToggleCategory,
  allowCreate = false,
  onCreateCategory,
  allowDelete = false,
  onDeleteCategory,
  title = 'Categorías',
}) {
  const [searchText, setSearchText] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const normalizedQuery = normalizeSearchText(searchText);
  const formattedCandidate = formatCategoryName(searchText);

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) {
      return categories;
    }
    return categories.filter((cat) =>
      normalizeSearchText(cat).includes(normalizedQuery)
    );
  }, [categories, normalizedQuery]);

  const exactMatchExists = useMemo(() => {
    if (!formattedCandidate) {
      return false;
    }
    const candidateLower = formattedCandidate.toLowerCase();
    return categories.some((cat) => cat.toLowerCase() === candidateLower);
  }, [categories, formattedCandidate]);

  const handleClose = () => {
    setPendingDelete(null);
    setSearchText('');
    onClose?.();
  };

  const handleCreate = async () => {
    if (!allowCreate || !formattedCandidate || exactMatchExists) {
      return;
    }
    await onCreateCategory?.(formattedCandidate);
    setSearchText('');
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) {
      return;
    }
    const target = pendingDelete;
    setPendingDelete(null);
    await onDeleteCategory?.(target);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable
          style={styles.backdrop}
          onPress={handleClose}
          accessibilityLabel="Cerrar lista de categorías"
        />

        <View style={styles.card}>
          {pendingDelete ? (
            <View style={styles.confirmContainer}>
              <View style={styles.confirmIconWrap}>
                <Ionicons name="trash" size={28} color="#D32F2F" />
              </View>
              <Text style={styles.confirmTitle}>¿Eliminar categoría?</Text>
              <Text style={styles.confirmMessage}>
                {`Se eliminará "${pendingDelete}" de tus categorías guardadas y se quitará de todas las recetas que la tengan asignada.`}
              </Text>
              <View style={styles.confirmActions}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setPendingDelete(null)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteConfirmButton}
                  onPress={handleConfirmDelete}
                  activeOpacity={0.8}
                >
                  <Text style={styles.deleteConfirmButtonText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              <View style={styles.headerRow}>
                <Text style={styles.headerTitle}>{title}</Text>
                <TouchableOpacity
                  onPress={handleClose}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  accessibilityLabel="Cerrar"
                >
                  <Ionicons name="close-circle" size={26} color={COLORS.primary} />
                </TouchableOpacity>
              </View>

              <View style={styles.searchBox}>
                <Ionicons name="search" size={18} color={COLORS.primary} />
                <TextInput
                  style={styles.searchInput}
                  value={searchText}
                  onChangeText={setSearchText}
                  placeholder={
                    allowCreate
                      ? 'Buscar o crear categoría...'
                      : 'Buscar categoría...'
                  }
                  placeholderTextColor={COLORS.placeholder}
                  returnKeyType={allowCreate ? 'done' : 'search'}
                  onSubmitEditing={() => {
                    if (allowCreate && formattedCandidate && !exactMatchExists) {
                      handleCreate();
                    }
                  }}
                />
                {searchText.length > 0 && (
                  <TouchableOpacity
                    onPress={() => setSearchText('')}
                    hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                    accessibilityLabel="Limpiar búsqueda"
                  >
                    <Ionicons name="close" size={18} color={COLORS.textMuted} />
                  </TouchableOpacity>
                )}
              </View>

              {allowCreate && formattedCandidate.length > 0 && !exactMatchExists && (
                <TouchableOpacity
                  style={styles.createRow}
                  onPress={handleCreate}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={`Crear categoría ${formattedCandidate}`}
                >
                  <Ionicons name="add-circle" size={20} color={COLORS.white} />
                  <Text style={styles.createRowText} numberOfLines={1}>
                    {`Crear "${formattedCandidate}"`}
                  </Text>
                </TouchableOpacity>
              )}

              <ScrollView
                style={styles.listScroll}
                contentContainerStyle={styles.listScrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator
              >
                {filteredCategories.length === 0 ? (
                  <Text style={styles.emptyText}>
                    {categories.length === 0
                      ? allowCreate
                        ? 'Aún no hay categorías guardadas. Escribe una arriba para crearla.'
                        : 'Aún no hay categorías guardadas.'
                      : 'No se encontraron categorías con ese nombre.'}
                  </Text>
                ) : (
                  filteredCategories.map((category) => {
                    const isSelected = selectedCategories.includes(category);
                    return (
                      <View key={category} style={styles.optionRow}>
                        <TouchableOpacity
                          style={styles.optionSelectArea}
                          onPress={() => onToggleCategory?.(category)}
                          activeOpacity={0.7}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: isSelected }}
                        >
                          <Ionicons
                            name={isSelected ? 'checkbox' : 'square-outline'}
                            size={22}
                            color={COLORS.primary}
                          />
                          <Text style={styles.optionText} numberOfLines={1}>
                            {category}
                          </Text>
                        </TouchableOpacity>

                        {allowDelete && (
                          <TouchableOpacity
                            style={styles.trashButton}
                            onPress={() => setPendingDelete(category)}
                            activeOpacity={0.7}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            accessibilityRole="button"
                            accessibilityLabel={`Eliminar categoría ${category}`}
                          >
                            <Ionicons name="trash-outline" size={20} color="#D32F2F" />
                          </TouchableOpacity>
                        )}
                      </View>
                    );
                  })
                )}
              </ScrollView>

              <TouchableOpacity
                style={styles.doneButton}
                onPress={handleClose}
                activeOpacity={0.85}
              >
                <Text style={styles.doneButtonText}>Listo</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26, 18, 12, 0.38)',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 16,
    maxHeight: '78%',
    ...SHADOWS.card,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.primary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginHorizontal: 8,
    paddingVertical: 0,
  },
  createRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  createRowText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 14.5,
    fontWeight: '700',
    marginLeft: 8,
  },
  listScroll: {
    maxHeight: 240,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  listScrollContent: {
    paddingVertical: 4,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingVertical: 18,
    paddingHorizontal: 8,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.divider,
  },
  optionSelectArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  optionText: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: 10,
  },
  trashButton: {
    padding: 6,
    borderRadius: RADII.sm,
    backgroundColor: '#FDECEC',
  },
  doneButton: {
    marginTop: 12,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  doneButtonText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '700',
  },
  confirmContainer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  confirmIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FDECEC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  confirmTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  confirmMessage: {
    fontSize: 14.5,
    lineHeight: 20,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 18,
  },
  confirmActions: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.divider,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  deleteConfirmButton: {
    flex: 1,
    backgroundColor: '#D32F2F',
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteConfirmButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
});
