import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { getCustomCategories } from '../firebase/categoryService';
import { DEFAULT_CATEGORIES } from '../constants/defaultCategories';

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

  return { mainCategories, getSubCategories, loading, refetch };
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
