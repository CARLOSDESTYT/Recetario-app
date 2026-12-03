import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  loadCategories,
  loadRecipes,
  saveCategories,
  saveRecipes,
} from '../storage/recipeStorage';

const RecipesContext = createContext(null);

function findExistingCategory(list, candidate) {
  const normalized = candidate.toLowerCase();
  return list.find((item) => item.toLowerCase() === normalized) ?? null;
}

export function RecipesProvider({ children }) {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const recipesRef = useRef([]);
  const categoriesRef = useRef([]);

  useEffect(() => {
    let mounted = true;

    async function hydrate() {
      const [storedRecipes, storedCategories] = await Promise.all([
        loadRecipes(),
        loadCategories(),
      ]);

      if (!mounted) {
        return;
      }

      recipesRef.current = storedRecipes;
      categoriesRef.current = storedCategories;
      setRecipes(storedRecipes);
      setCategories(storedCategories);
      setIsLoading(false);
    }

    hydrate();

    return () => {
      mounted = false;
    };
  }, []);

  const addCategory = useCallback(async (rawName) => {
    const trimmed = String(rawName ?? '').trim();
    if (!trimmed) {
      return null;
    }

    const existing = findExistingCategory(categoriesRef.current, trimmed);
    if (existing) {
      return existing;
    }

    const nextCategories = [...categoriesRef.current, trimmed];
    categoriesRef.current = nextCategories;
    setCategories(nextCategories);
    await saveCategories(nextCategories);
    return trimmed;
  }, []);

  const addRecipe = useCallback(async (recipeData) => {
    const rawCategories = Array.isArray(recipeData.categories)
      ? recipeData.categories
      : [];

    const resolvedCategories = [];
    let nextCategories = [...categoriesRef.current];
    let categoriesChanged = false;

    for (const rawCat of rawCategories) {
      const trimmed = String(rawCat ?? '').trim();
      if (!trimmed) {
        continue;
      }

      const existing = findExistingCategory(nextCategories, trimmed);
      const canonical = existing ?? trimmed;

      if (!existing) {
        nextCategories.push(canonical);
        categoriesChanged = true;
      }

      if (!findExistingCategory(resolvedCategories, canonical)) {
        resolvedCategories.push(canonical);
      }
    }

    if (categoriesChanged) {
      categoriesRef.current = nextCategories;
      setCategories(nextCategories);
      await saveCategories(nextCategories);
    }

    const newRecipe = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: String(recipeData.title ?? '').trim(),
      duration: Number.parseInt(String(recipeData.duration), 10) || 0,
      categories: resolvedCategories,
      ingredients: Array.isArray(recipeData.ingredients) ? recipeData.ingredients : [],
      steps: Array.isArray(recipeData.steps) ? recipeData.steps : [],
      image: recipeData.image ?? null,
      createdAt: new Date().toISOString(),
    };

    const nextRecipes = [newRecipe, ...recipesRef.current];
    recipesRef.current = nextRecipes;
    setRecipes(nextRecipes);
    await saveRecipes(nextRecipes);

    return newRecipe;
  }, []);

  const deleteRecipe = useCallback(async (recipeId) => {
    const nextRecipes = recipesRef.current.filter((item) => item.id !== recipeId);
    recipesRef.current = nextRecipes;
    setRecipes(nextRecipes);
    await saveRecipes(nextRecipes);
  }, []);

  return (
    <RecipesContext.Provider
      value={{
        recipes,
        categories,
        isLoading,
        addCategory,
        addRecipe,
        deleteRecipe,
      }}
    >
      {children}
    </RecipesContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipesContext);
  if (!context) {
    throw new Error('useRecipes debe usarse dentro de un RecipesProvider');
  }
  return context;
}
