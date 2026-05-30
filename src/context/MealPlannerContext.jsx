import { createContext, useState, useEffect, useContext } from 'react';
import { useToast } from './ToastContext';

const MealPlannerContext = createContext();

const INITIAL_WEEK_PLAN = {
  Monday: { Breakfast: null, Lunch: null, Dinner: null },
  Tuesday: { Breakfast: null, Lunch: null, Dinner: null },
  Wednesday: { Breakfast: null, Lunch: null, Dinner: null },
  Thursday: { Breakfast: null, Lunch: null, Dinner: null },
  Friday: { Breakfast: null, Lunch: null, Dinner: null },
  Saturday: { Breakfast: null, Lunch: null, Dinner: null },
  Sunday: { Breakfast: null, Lunch: null, Dinner: null }
};

export function MealPlannerProvider({ children }) {
  const { showToast } = useToast();

  const [activePlan, setActivePlan] = useState(() => {
    const saved = localStorage.getItem('activeMealPlan');
    return saved ? JSON.parse(saved) : INITIAL_WEEK_PLAN;
  });

  const [savedPlans, setSavedPlans] = useState(() => {
    const saved = localStorage.getItem('savedMealPlans');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('activeMealPlan', JSON.stringify(activePlan));
  }, [activePlan]);

  useEffect(() => {
    localStorage.setItem('savedMealPlans', JSON.stringify(savedPlans));
  }, [savedPlans]);

  const addMealToPlan = (day, slot, recipeId) => {
    if (!INITIAL_WEEK_PLAN[day]) return;
    setActivePlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: recipeId
      }
    }));
    showToast(`Added to your ${day} ${slot} slot`, 'success');
  };

  const removeMealFromPlan = (day, slot) => {
    if (!INITIAL_WEEK_PLAN[day]) return;
    setActivePlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: null
      }
    }));
    showToast(`Removed meal from ${day} ${slot}`, 'info');
  };

  const clearActivePlan = () => {
    setActivePlan(INITIAL_WEEK_PLAN);
    showToast('Active meal plan cleared', 'info');
  };

  // Archive / Save complete plans
  const savePlanArchive = (planName) => {
    const newArchive = {
      id: 'pln_' + Math.random().toString(36).substr(2, 9),
      name: planName || `Plan week of ${new Date().toLocaleDateString()}`,
      plan: activePlan,
      createdAt: new Date().toISOString()
    };
    setSavedPlans((prev) => [newArchive, ...prev]);
    showToast(`Meal plan "${newArchive.name}" archived!`, 'success');
  };

  const loadSavedPlan = (planId) => {
    const matched = savedPlans.find((p) => p.id === planId);
    if (matched) {
      setActivePlan(matched.plan);
      showToast(`Loaded plan: ${matched.name}`, 'success');
    }
  };

  const deleteSavedPlan = (planId) => {
    setSavedPlans((prev) => prev.filter((p) => p.id !== planId));
    showToast('Archived plan deleted', 'info');
  };

  // Dynamic Suggestion Engine (simulating AI suggestions based on diets)
  const autoGeneratePlan = (dietType, allRecipes) => {
    // Filter matching recipes. If no matches, fallback to all recipes
    let available = allRecipes;
    if (dietType && dietType !== 'All') {
      const target = dietType.toLowerCase();
      available = allRecipes.filter((rec) =>
        rec.diets?.some((d) => d.toLowerCase() === target) ||
        rec.tags?.some((t) => t.toLowerCase() === target)
      );
      if (available.length === 0) available = allRecipes;
    }

    const generated = { ...INITIAL_WEEK_PLAN };
    const days = Object.keys(INITIAL_WEEK_PLAN);
    const slots = ['Breakfast', 'Lunch', 'Dinner'];

    let index = 0;
    days.forEach((day) => {
      generated[day] = {};
      slots.forEach((slot) => {
        // Pick a recipe. Iterate sequentially to ensure variety
        if (available.length > 0) {
          const recipe = available[index % available.length];
          generated[day][slot] = recipe.id;
          index++;
        } else {
          generated[day][slot] = null;
        }
      });
    });

    setActivePlan(generated);
    showToast(`Smart plan generated for ${dietType || 'balanced'} nutrition!`, 'success');
  };

  return (
    <MealPlannerContext.Provider
      value={{
        activePlan,
        savedPlans,
        addMealToPlan,
        removeMealFromPlan,
        clearActivePlan,
        savePlanArchive,
        loadSavedPlan,
        deleteSavedPlan,
        autoGeneratePlan
      }}
    >
      {children}
    </MealPlannerContext.Provider>
  );
}

export function useMealPlanner() {
  const context = useContext(MealPlannerContext);
  if (!context) {
    throw new Error('useMealPlanner must be used within a MealPlannerProvider');
  }
  return context;
}
