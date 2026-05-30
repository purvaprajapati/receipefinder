import { useState, useMemo } from 'react';
import { useMealPlanner } from '../context/MealPlannerContext';
import { useRecipes } from '../context/RecipeContext';
import { useToast } from '../context/ToastContext';
import { 
  FiCalendar, FiPlus, FiTrash2, FiPlusSquare, 
  FiFolder, FiGrid, FiArchive, FiCheck, FiArrowRight, FiX, FiAward
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function MealPlanner() {
  const { recipes } = useRecipes();
  const { activePlan, savedPlans, addMealToPlan, removeMealFromPlan, clearActivePlan, savePlanArchive, loadSavedPlan, deleteSavedPlan, autoGeneratePlan } = useMealPlanner();
  const { showToast } = useToast();

  const [dietOption, setDietOption] = useState('All');
  const [newPlanName, setNewPlanName] = useState('');
  
  // Slot selection drawer state
  const [selectedSlot, setSelectedSlot] = useState(null); // { day, slot }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const slots = ['Breakfast', 'Lunch', 'Dinner'];

  const dietTypes = ['All', 'Vegetarian', 'Vegan', 'Gluten Free', 'Keto', 'High Protein', 'Low Carb'];

  // Resolve recipe IDs in active plan
  const resolvedPlan = useMemo(() => {
    const plan = {};
    days.forEach(day => {
      plan[day] = {};
      slots.forEach(slot => {
        const rId = activePlan[day]?.[slot];
        plan[day][slot] = rId ? recipes.find(r => r.id === rId) : null;
      });
    });
    return plan;
  }, [activePlan, recipes]);

  const handleAutoGenerate = () => {
    autoGeneratePlan(dietOption, recipes);
  };

  const handleSaveArchive = (e) => {
    e.preventDefault();
    if (!newPlanName.trim()) return;
    savePlanArchive(newPlanName.trim());
    setNewPlanName('');
  };

  const handleOpenSelector = (day, slot) => {
    setSelectedSlot({ day, slot });
  };

  const handleSelectRecipeForSlot = (recipeId) => {
    if (selectedSlot) {
      addMealToPlan(selectedSlot.day, selectedSlot.slot, recipeId);
      setSelectedSlot(null);
    }
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in relative">
      
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none margin-none">
            Weekly Meal Planner
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1.5">
            Organize your nutrition, auto-generate menus based on diets, and prepare your week smoothly.
          </p>
        </div>

        <button
          onClick={clearActivePlan}
          className="px-4 py-2 border border-red-200 text-red-500 hover:bg-red-50 dark:border-red-900/35 dark:hover:bg-red-950/20 rounded-xl text-xs font-bold transition-colors cursor-pointer self-start"
        >
          Clear Active Plan
        </button>
      </section>

      {/* Suggestion Engine / Options */}
      <section className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm flex flex-col md:flex-row gap-5 items-center justify-between">
        <div className="space-y-1 w-full md:w-1/2">
          <h3 className="font-bold text-sm uppercase tracking-wider flex items-center gap-1.5 text-gray-700 dark:text-zinc-200">
            <FiAward className="text-orange-500 animate-pulse" /> Auto nutrition assistant
          </h3>
          <p className="text-xs text-gray-400">
            Let our engine compile a complete 7-day menu matching your dietary profile.
          </p>
        </div>

        <div className="flex gap-2.5 w-full md:w-auto shrink-0">
          <select
            value={dietOption}
            onChange={(e) => setDietOption(e.target.value)}
            className="px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {dietTypes.map((opt) => (
              <option key={opt} value={opt}>{opt} Menu</option>
            ))}
          </select>

          <button
            onClick={handleAutoGenerate}
            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/10 transition-colors cursor-pointer"
          >
            Generate Week Plan
          </button>
        </div>
      </section>

      {/* Main 7-Day Scheduler Grid */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-7 gap-5">
          {days.map((day) => (
            <div 
              key={day}
              className="bg-white rounded-2xl border border-orange-100/50 p-4.5 dark:bg-zinc-900 dark:border-zinc-800/40 flex flex-col gap-4 shadow-sm"
            >
              <h3 className="font-bold text-sm border-b border-orange-50 dark:border-zinc-800 pb-2 text-center text-orange-500 uppercase tracking-widest">
                {day.substring(0, 3)}
              </h3>
              
              <div className="space-y-3.5">
                {slots.map((slot) => {
                  const mealRecipe = resolvedPlan[day]?.[slot];
                  return (
                    <div key={slot} className="space-y-1.5">
                      <p className="text-[10px] font-bold uppercase text-gray-400">{slot}</p>
                      
                      {mealRecipe ? (
                        <div className="relative group bg-orange-50/20 border border-orange-100/30 p-2.5 rounded-xl dark:bg-zinc-950/20 dark:border-zinc-850 flex flex-col justify-between h-28">
                          <Link to={`/recipe/${mealRecipe.id}`} className="block">
                            <h4 className="font-bold text-[11px] leading-tight text-gray-800 dark:text-zinc-200 line-clamp-2 group-hover:text-orange-500 transition-colors">
                              {mealRecipe.title}
                            </h4>
                          </Link>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-[9px] font-semibold text-gray-400">
                              ⏱️ {mealRecipe.prepTime + mealRecipe.cookTime}m
                            </span>
                            <button
                              onClick={() => removeMealFromPlan(day, slot)}
                              className="p-1 rounded text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer"
                              title="Remove meal"
                            >
                              <FiTrash2 className="text-[10px]" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleOpenSelector(day, slot)}
                          className="w-full h-20 rounded-xl border border-dashed border-gray-200 hover:border-orange-300 dark:border-zinc-800 dark:hover:border-zinc-700 flex flex-col items-center justify-center text-gray-400 hover:text-orange-500 transition-colors cursor-pointer group"
                        >
                          <FiPlus className="text-sm group-hover:scale-110 transition-transform" />
                          <span className="text-[9px] font-semibold mt-1">Add Meal</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Archives and Save Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-4">
        
        {/* Save/Archive Current Plan */}
        <section className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
          <h3 className="font-bold text-base tracking-tight flex items-center gap-1.5">
            <FiArchive className="text-orange-500" /> Save Current Menu Plan
          </h3>
          <p className="text-xs text-gray-400">
            Archive this active 7-day schedule to reload or review in the future.
          </p>

          <form onSubmit={handleSaveArchive} className="flex gap-2.5">
            <input
              type="text"
              placeholder="e.g. Summer Keto Cut Plan"
              value={newPlanName}
              onChange={(e) => setNewPlanName(e.target.value)}
              className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 dark:bg-zinc-900 dark:text-white"
              required
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/10 cursor-pointer"
            >
              Archive Plan
            </button>
          </form>
        </section>

        {/* Load Archived Plans */}
        <section className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
          <h3 className="font-bold text-base tracking-tight flex items-center gap-1.5">
            <FiFolder className="text-orange-500" /> Archived Weekly Menus
          </h3>

          <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1">
            {savedPlans.map((plan) => (
              <div 
                key={plan.id}
                className="flex items-center justify-between p-3.5 bg-orange-50/20 border border-orange-50/30 rounded-xl dark:bg-zinc-950/25 dark:border-zinc-850"
              >
                <div className="min-w-0">
                  <p className="font-bold text-xs truncate leading-none text-gray-800 dark:text-zinc-200">{plan.name}</p>
                  <p className="text-[9px] text-gray-400 mt-1">{new Date(plan.createdAt).toLocaleDateString()}</p>
                </div>

                <div className="flex gap-2 shrink-0 ml-4">
                  <button
                    onClick={() => loadSavedPlan(plan.id)}
                    className="px-3 py-1.5 bg-orange-500 text-white font-bold text-[10px] rounded-lg hover:bg-orange-600 cursor-pointer"
                  >
                    Load
                  </button>
                  <button
                    onClick={() => deleteSavedPlan(plan.id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer"
                    title="Delete Archive"
                  >
                    <FiTrash2 className="text-[11px]" />
                  </button>
                </div>
              </div>
            ))}
            {savedPlans.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-4">No archived plans yet. Add one above!</p>
            )}
          </div>
        </section>
      </div>

      {/* MODAL SEARCH POPUP (Select recipe for empty slot) */}
      {selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setSelectedSlot(null)} className="absolute inset-0 bg-zinc-950/60 backdrop-blur-xs" />
          
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-orange-100/50 dark:border-zinc-800/80 p-6 flex flex-col max-h-[80vh]">
            <div className="flex justify-between items-center pb-3 border-b border-orange-50 dark:border-zinc-850">
              <div>
                <h3 className="font-extrabold text-base">Select Meal Recipe</h3>
                <p className="text-[10px] text-gray-400">Scheduling for {selectedSlot.day} - {selectedSlot.slot}</p>
              </div>
              <button 
                onClick={() => setSelectedSlot(null)} 
                className="p-1.5 rounded-full hover:bg-orange-50 dark:hover:bg-zinc-800 text-gray-500 cursor-pointer"
              >
                <FiX />
              </button>
            </div>

            {/* List of recipes available to select */}
            <div className="flex-1 overflow-y-auto space-y-2.5 py-4 pr-1">
              {recipes.map((rec) => (
                <button
                  key={rec.id}
                  onClick={() => handleSelectRecipeForSlot(rec.id)}
                  className="w-full p-2.5 rounded-2xl border border-gray-150 bg-white hover:border-orange-200 dark:border-zinc-850 dark:bg-zinc-950/20 dark:hover:border-zinc-800 flex gap-4 text-left transition-colors cursor-pointer items-center"
                >
                  <img
                    src={rec.image}
                    alt={rec.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-xs truncate leading-snug">{rec.title}</h4>
                    <p className="text-[9px] text-gray-400 mt-0.5">{rec.cuisine} • {rec.category}</p>
                  </div>
                  <FiArrowRight className="text-gray-400 text-xs shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
