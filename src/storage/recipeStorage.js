import AsyncStorage from '@react-native-async-storage/async-storage';

const RECIPES_STORAGE_KEY = '@mi_recetario/recipes';
const CATEGORIES_STORAGE_KEY = '@mi_recetario/categories';

async function loadJsonArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn(`Error reading ${key} from AsyncStorage:`, error);
    return [];
  }
}

async function saveJsonArray(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Error saving ${key} to AsyncStorage:`, error);
    throw error;
  }
}

/** Loads persisted user recipes from device storage. */
export async function loadRecipes() {
  return loadJsonArray(RECIPES_STORAGE_KEY);
}

/** Persists the full recipes array to device storage. */
export async function saveRecipes(recipes) {
  return saveJsonArray(RECIPES_STORAGE_KEY, recipes);
}

/** Loads persisted user-created categories from device storage. */
export async function loadCategories() {
  return loadJsonArray(CATEGORIES_STORAGE_KEY);
}

/** Persists the full categories array to device storage. */
export async function saveCategories(categories) {
  return saveJsonArray(CATEGORIES_STORAGE_KEY, categories);
}
