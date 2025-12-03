import { useState, useEffect, useCallback, useRef } from 'react';
import { Recipe, RecipeListResponse } from '../types/Recipe';
import { RecipeService } from '../services/RecipeService';

export const useRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Use refs to track mutable values without causing re-renders
  const skipRef = useRef(0);
  const searchQueryRef = useRef('');
  const loadingRef = useRef(false);

  const LIMIT = 10;

  const loadRecipes = useCallback(async (reset = false, query?: string) => {
    if (loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const currentSkip = reset ? 0 : skipRef.current;
      const searchTerm = query !== undefined ? query : searchQueryRef.current;

      let response: RecipeListResponse;

      if (searchTerm.trim()) {
        response = await RecipeService.searchRecipes(searchTerm, LIMIT, currentSkip);
      } else {
        response = await RecipeService.getRecipes(LIMIT, currentSkip);
      }

      setRecipes(prevRecipes => reset ? response.recipes : [...prevRecipes, ...response.recipes]);
      skipRef.current = currentSkip + LIMIT;
      setHasMore(response.recipes.length === LIMIT);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recipes');
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []); // No dependencies needed

  const search = useCallback(async (query: string) => {
    setSearchQuery(query);
    searchQueryRef.current = query;
    setRecipes([]);
    skipRef.current = 0;
    setHasMore(true);

    await loadRecipes(true, query);
  }, [loadRecipes]);

  const refresh = useCallback(async () => {
    setRecipes([]);
    skipRef.current = 0;
    setHasMore(true);
    await loadRecipes(true);
  }, [loadRecipes]);

  const loadMore = useCallback(async () => {
    if (hasMore && !loadingRef.current) {
      await loadRecipes(false);
    }
  }, [hasMore, loadRecipes]);

  // Initial load effect
  useEffect(() => {
    let isMounted = true;
    const initialLoad = async () => {
      if (isMounted) {
        await loadRecipes(true);
      }
    };
    initialLoad();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount - loadRecipes is stable with useCallback

  return {
    recipes,
    loading,
    error,
    hasMore,
    search,
    refresh,
    loadMore,
    searchQuery,
  };
};
