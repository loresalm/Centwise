import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { getCustomCategories, deleteCustomCategory } from '../firebase/categoryService';
import { DEFAULT_CATEGORIES } from '../constants/defaultCategories';
import { CATEGORY_COLORS, DEFAULT_CUSTOM_COLOR } from '../constants/colors';

export function useCategories() {
  const { currentUser } = useAuth();
  const [customCats, setCustomCats] = useState([]);
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(async () => {
    if (!currentUser) return;
    const cats = await getCustomCategories(currentUser.uid);
    setCustomCats(cats);
    setLoading(false);
  }, [currentUser]);

  useEffect(() => { refetch(); }, [refetch]);

  const categories = buildCategoryMap(customCats);
  const mainCategories = Object.keys(categories);
  const getSubCategories = (main) => categories[main] ?? [];
  const categoryColors = buildColorMap(customCats);

  const isCustomMain = (name) => customCats.some((c) => c.type === 'main' && c.name === name);
  const isCustomSub = (main, name) => customCats.some(
    (c) => c.type === 'sub' && c.mainCategory === main && c.name === name
  );

  const removeMainCategory = async (name) => {
    if (!currentUser) return;
    const toDelete = customCats.filter(
      (c) => (c.type === 'main' && c.name === name) || (c.type === 'sub' && c.mainCategory === name)
    );
    await Promise.all(toDelete.map((c) => deleteCustomCategory(currentUser.uid, c.id)));
    await refetch();
  };

  const removeSubCategory = async (main, name) => {
    if (!currentUser) return;
    const match = customCats.find((c) => c.type === 'sub' && c.mainCategory === main && c.name === name);
    if (!match) return;
    await deleteCustomCategory(currentUser.uid, match.id);
    await refetch();
  };

  return {
    mainCategories, getSubCategories, loading, refetch,
    categoryColors, isCustomMain, isCustomSub, removeMainCategory, removeSubCategory,
  };
}

function buildCategoryMap(customCats) {
  const map = {};
  for (const [main, subs] of Object.entries(DEFAULT_CATEGORIES)) {
    map[main] = [...subs];
  }
  for (const cat of customCats) {
    if (cat.type === 'main') {
      if (!map[cat.name]) map[cat.name] = [];
    } else if (cat.type === 'sub' && cat.mainCategory) {
      if (!map[cat.mainCategory]) map[cat.mainCategory] = [];
      if (!map[cat.mainCategory].includes(cat.name)) {
        map[cat.mainCategory] = [...map[cat.mainCategory], cat.name];
      }
    }
  }
  return map;
}

function buildColorMap(customCats) {
  const map = { ...CATEGORY_COLORS };
  for (const cat of customCats) {
    if (cat.type === 'main') {
      map[cat.name] = cat.color ?? DEFAULT_CUSTOM_COLOR;
    }
  }
  return map;
}
