import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  loadCategories,
  loadRecipes,
  saveCategories,
  saveRecipes,
} from '../storage/recipeStorage';
import { formatCategoryName } from '../utils/recipeUtils';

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
    const formatted = formatCategoryName(rawName);
    if (!formatted) {
      return null;
    }

    const existing = findExistingCategory(categoriesRef.current, formatted);
    if (existing) {
      return existing;
    }

    const nextCategories = [...categoriesRef.current, formatted];
    categoriesRef.current = nextCategories;
    setCategories(nextCategories);
    await saveCategories(nextCategories);
    return formatted;
  }, []);

  const deleteCategory = useCallback(async (categoryName) => {
    const target = String(categoryName ?? '').trim().toLowerCase();
    if (!target) {
      return;
    }

    const nextCategories = categoriesRef.current.filter(
      (item) => item.toLowerCase() !== target
    );
    categoriesRef.current = nextCategories;
    setCategories(nextCategories);

    let recipesChanged = false;
    const nextRecipes = recipesRef.current.map((recipe) => {
      const currentCats = Array.isArray(recipe.categories) ? recipe.categories : [];
      const filteredCats = currentCats.filter(
        (cat) => cat.toLowerCase() !== target
      );
      if (filteredCats.length !== currentCats.length) {
        recipesChanged = true;
        return { ...recipe, categories: filteredCats };
      }
      return recipe;
    });

    if (recipesChanged) {
      recipesRef.current = nextRecipes;
      setRecipes(nextRecipes);
    }

    await Promise.all([
      saveCategories(nextCategories),
      recipesChanged ? saveRecipes(nextRecipes) : Promise.resolve(),
    ]);
  }, []);

  const resolveAndPersistCategories = useCallback(async (rawList) => {
    const rawCategories = Array.isArray(rawList) ? rawList : [];
    const resolvedCategories = [];
    let nextCategories = [...categoriesRef.current];
    let categoriesChanged = false;

    for (const rawCat of rawCategories) {
      const formatted = formatCategoryName(rawCat);
      if (!formatted) {
        continue;
      }

      const existing = findExistingCategory(nextCategories, formatted);
      const canonical = existing ?? formatted;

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

    return resolvedCategories;
  }, []);

  const addRecipe = useCallback(async (recipeData) => {
    const resolvedCategories = await resolveAndPersistCategories(recipeData.categories);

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
  }, [resolveAndPersistCategories]);

  const updateRecipe = useCallback(async (recipeId, recipeData) => {
    const existingIndex = recipesRef.current.findIndex((item) => item.id === recipeId);
    if (existingIndex === -1) {
      return null;
    }

    const resolvedCategories = await resolveAndPersistCategories(recipeData.categories);
    const existingRecipe = recipesRef.current[existingIndex];

    const updatedRecipe = {
      ...existingRecipe,
      title: String(recipeData.title ?? '').trim(),
      duration: Number.parseInt(String(recipeData.duration), 10) || 0,
      categories: resolvedCategories,
      ingredients: Array.isArray(recipeData.ingredients) ? recipeData.ingredients : [],
      steps: Array.isArray(recipeData.steps) ? recipeData.steps : [],
      image: recipeData.image ?? null,
      updatedAt: new Date().toISOString(),
    };

    const nextRecipes = recipesRef.current.map((item) =>
      item.id === recipeId ? updatedRecipe : item
    );
    recipesRef.current = nextRecipes;
    setRecipes(nextRecipes);
    await saveRecipes(nextRecipes);

    return updatedRecipe;
  }, [resolveAndPersistCategories]);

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
        deleteCategory,
        addRecipe,
        updateRecipe,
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
