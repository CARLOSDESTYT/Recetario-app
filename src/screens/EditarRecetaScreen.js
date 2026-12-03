import { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RecipeFormScreen from '../components/RecipeFormScreen';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import { useRecipes } from '../context/RecipesContext';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function EditarRecetaScreen({
  navigation,
  route,
  recipe,
  onPressBack,
  onSave,
  onDelete,
}) {
  const { recipes, updateRecipe, deleteRecipe } = useRecipes();
  const [confirmDeleteVisible, setConfirmDeleteVisible] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const paramRecipe = route?.params?.recipe ?? recipe;
  const currentRecipe =
    (paramRecipe?.id && recipes.find((item) => item.id === paramRecipe.id)) ||
    paramRecipe;

  const handlePressBack = () => {
    if (onPressBack) {
      onPressBack();
      return;
    }
    navigation?.goBack();
  };

  if (!currentRecipe) {
    return (
      <ScreenContainer>
        <View style={styles.notFoundContainer}>
          <ScreenHeader
            variant="inline"
            title="Editar receta"
            onPressBack={handlePressBack}
          />
          <View style={styles.notFoundCard}>
            <Text style={styles.notFoundTitle}>Receta no encontrada</Text>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  const handleSubmitRecipe = async (recipeData) => {
    const updatedRecipe = await updateRecipe(currentRecipe.id, recipeData);
    const result = updatedRecipe ?? { ...currentRecipe, ...recipeData };
    onSave?.(result);
    if (!onSave) {
      navigation?.goBack();
    }
  };

  const handleConfirmDelete = async () => {
    if (isDeleting) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteRecipe(currentRecipe.id);
      setConfirmDeleteVisible(false);

      if (onDelete) {
        onDelete(currentRecipe);
        return;
      }

      const state = navigation?.getState?.();
      if (state?.routes?.length >= 3 && navigation?.pop) {
        navigation.pop(2);
      } else {
        navigation?.goBack();
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <RecipeFormScreen
        key={currentRecipe.id}
        headerTitle="Editar receta"
        submitLabel="Guardar cambios"
        initialRecipe={currentRecipe}
        onPressBack={handlePressBack}
        onSubmitRecipe={handleSubmitRecipe}
        onPressDelete={() => setConfirmDeleteVisible(true)}
        isDeleting={isDeleting}
      />

      <Modal
        visible={confirmDeleteVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!isDeleting) {
            setConfirmDeleteVisible(false);
          }
        }}
      >
        <View style={styles.overlay}>
          <Pressable
            style={styles.backdrop}
            onPress={() => {
              if (!isDeleting) {
                setConfirmDeleteVisible(false);
              }
            }}
            accessibilityLabel="Cerrar confirmación"
          />

          <View style={styles.confirmCard}>
            <View style={styles.confirmIconWrap}>
              <Ionicons name="trash" size={28} color="#D32F2F" />
            </View>
            <Text style={styles.confirmTitle}>¿Eliminar receta?</Text>
            <Text style={styles.confirmMessage}>
              {`Se eliminará "${currentRecipe.title}" de tu recetario. Esta acción no se puede deshacer.`}
            </Text>
            <View style={styles.confirmActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setConfirmDeleteVisible(false)}
                disabled={isDeleting}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.deleteConfirmButton, isDeleting && styles.buttonDisabled]}
                onPress={handleConfirmDelete}
                disabled={isDeleting}
                activeOpacity={0.8}
              >
                <Text style={styles.deleteConfirmButtonText}>
                  {isDeleting ? 'Eliminando...' : 'Eliminar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  notFoundContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  notFoundCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg + 2,
    paddingHorizontal: 18,
    paddingVertical: 18,
    ...SHADOWS.card,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26, 18, 12, 0.38)',
  },
  confirmCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 20,
    alignItems: 'center',
    ...SHADOWS.card,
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
  buttonDisabled: {
    opacity: 0.7,
  },
});
