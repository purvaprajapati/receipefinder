import { createContext, useState, useEffect, useContext } from 'react';
import { MOCK_RECIPES, MOCK_CHEFS } from '../utils/dummyData';
import { useToast } from './ToastContext';

const RecipeContext = createContext();

export function RecipeProvider({ children }) {
  const { showToast } = useToast();
  const [customRecipes, setCustomRecipes] = useState(() => {
    const saved = localStorage.getItem('customRecipes');
    return saved ? JSON.parse(saved) : [];
  });

  const [recipes, setRecipes] = useState([...MOCK_RECIPES]);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  });

  const [chefs, setChefs] = useState(() => {
    const saved = localStorage.getItem('chefs');
    return saved ? JSON.parse(saved) : MOCK_CHEFS;
  });

  const [followedChefs, setFollowedChefs] = useState(() => {
    const saved = localStorage.getItem('followedChefs');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync recipes state when customRecipes changes
  useEffect(() => {
    setRecipes([...customRecipes, ...MOCK_RECIPES]);
    localStorage.setItem('customRecipes', JSON.stringify(customRecipes));
  }, [customRecipes]);

  // Sync other states to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('chefs', JSON.stringify(chefs));
  }, [chefs]);

  useEffect(() => {
    localStorage.setItem('followedChefs', JSON.stringify(followedChefs));
  }, [followedChefs]);

  // CRUD for custom recipes
  const addCustomRecipe = (newRecipe) => {
    const recipeWithId = {
      ...newRecipe,
      id: 'usr_rec_' + Math.random().toString(36).substr(2, 9),
      rating: 5.0,
      popularity: 0,
      reviews: [],
      createdAt: new Date().toISOString()
    };
    setCustomRecipes((prev) => [recipeWithId, ...prev]);
    showToast('Recipe published to community catalog!', 'success');
    return recipeWithId.id;
  };

  const editCustomRecipe = (id, updatedFields) => {
    setCustomRecipes((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, ...updatedFields } : rec))
    );
    showToast('Recipe updated successfully', 'success');
  };

  const deleteCustomRecipe = (id) => {
    setCustomRecipes((prev) => prev.filter((rec) => rec.id !== id));
    setFavorites((prev) => prev.filter((fId) => fId !== id));
    showToast('Recipe deleted successfully', 'info');
  };

  // Favorites System
  const toggleFavorite = (id) => {
    let isFav = false;
    setFavorites((prev) => {
      if (prev.includes(id)) {
        showToast('Removed from favorites', 'info');
        return prev.filter((fId) => fId !== id);
      } else {
        isFav = true;
        showToast('Saved to favorites!', 'success');
        return [...prev, id];
      }
    });
  };

  // Recently Viewed History
  const addRecentlyViewed = (id) => {
    setRecentlyViewed((prev) => {
      // Remove duplicates and limit to 6 elements
      const filtered = prev.filter((rId) => rId !== id);
      return [id, ...filtered].slice(0, 6);
    });
  };

  // Review & Rating submission
  const addReview = (recipeId, reviewData) => {
    const newReview = {
      id: 'rev_' + Math.random().toString(36).substr(2, 9),
      username: reviewData.username || 'Anonymous',
      rating: Number(reviewData.rating) || 5,
      comment: reviewData.comment || '',
      date: new Date().toISOString().split('T')[0]
    };

    const updateRecipeReviews = (list) =>
      list.map((rec) => {
        if (rec.id === recipeId) {
          const updatedReviews = [newReview, ...(rec.reviews || [])];
          const averageRating =
            updatedReviews.reduce((sum, rev) => sum + rev.rating, 0) /
            updatedReviews.length;
          return {
            ...rec,
            reviews: updatedReviews,
            rating: Number(averageRating.toFixed(1))
          };
        }
        return rec;
      });

    // Update in mock list if custom, or in main list
    if (recipeId.startsWith('usr_rec_')) {
      setCustomRecipes((prev) => updateRecipeReviews(prev));
    } else {
      // Direct updates inside recipes state
      setRecipes((prev) => updateRecipeReviews(prev));
    }

    showToast('Review submitted successfully!', 'success');
  };

  // Community likes
  const likeRecipe = (recipeId) => {
    const updateLikes = (list) =>
      list.map((rec) =>
        rec.id === recipeId ? { ...rec, popularity: (rec.popularity || 0) + 1 } : rec
      );

    if (recipeId.startsWith('usr_rec_')) {
      setCustomRecipes((prev) => updateLikes(prev));
    } else {
      setRecipes((prev) => updateLikes(prev));
    }
    showToast('Recipe liked!', 'success');
  };

  // Chef interactions
  const followChef = (chefId) => {
    setFollowedChefs((prev) => {
      if (prev.includes(chefId)) {
        // Unfollow
        setChefs((chefsList) =>
          chefsList.map((c) =>
            c.id === chefId ? { ...c, followers: c.followers - 1 } : c
          )
        );
        showToast('Unfollowed chef', 'info');
        return prev.filter((id) => id !== chefId);
      } else {
        // Follow
        setChefs((chefsList) =>
          chefsList.map((c) =>
            c.id === chefId ? { ...c, followers: c.followers + 1 } : c
          )
        );
        showToast('Chef followed!', 'success');
        return [...prev, chefId];
      }
    });
  };

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        customRecipes,
        favorites,
        recentlyViewed,
        chefs,
        followedChefs,
        addCustomRecipe,
        editCustomRecipe,
        deleteCustomRecipe,
        toggleFavorite,
        addRecentlyViewed,
        addReview,
        likeRecipe,
        followChef
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
}
