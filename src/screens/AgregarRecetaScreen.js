import RecipeFormScreen from '../components/RecipeFormScreen';
import { useRecipes } from '../context/RecipesContext';

export default function AgregarRecetaScreen({ navigation, onPressBack, onSave }) {
  const { addRecipe } = useRecipes();

  const handlePressBack = () => {
    if (onPressBack) {
      onPressBack();
      return;
    }
    navigation?.goBack();
  };

  const handleSubmitRecipe = async (recipeData) => {
    const createdRecipe = await addRecipe(recipeData);
    onSave?.(createdRecipe);
    if (!onSave) {
      navigation?.goBack();
    }
  };

  return (
    <RecipeFormScreen
      headerTitle="Agregar receta"
      submitLabel="Guardar receta"
      onPressBack={handlePressBack}
      onSubmitRecipe={handleSubmitRecipe}
    />
  );
}
