import { useMemo } from 'react';
import { useMealPlanner } from '../context/MealPlannerContext';
import { useRecipes } from '../context/RecipeContext';
import { useShoppingList } from '../context/ShoppingListContext';
import { 
  FiTrendingUp, FiActivity, FiCheckCircle, FiHeart, 
  FiFolder, FiShoppingCart, FiPieChart, FiBarChart2 
} from 'react-icons/fi';

export default function Analytics() {
  const { activePlan } = useMealPlanner();
  const { recipes, favorites, recentlyViewed } = useRecipes();
  const { list: shoppingList } = useShoppingList();

  // 1. Dynamic Nutrient Aggregation (from active week plans!)
  const nutrientsAggregated = useMemo(() => {
    let caloriesSum = 0;
    let proteinSum = 0;
    let carbsSum = 0;
    let fatSum = 0;
    let mealsScheduled = 0;

    Object.values(activePlan).forEach(daySlots => {
      Object.values(daySlots).forEach(recipeId => {
        if (recipeId) {
          const rec = recipes.find(r => r.id === recipeId);
          if (rec) {
            mealsScheduled++;
            caloriesSum += Number(rec.calories) || 0;
            // Parse nutrients strings e.g. "38g" to number
            if (rec.nutrients) {
              proteinSum += Number(rec.nutrients.protein?.replace('g', '')) || 0;
              carbsSum += Number(rec.nutrients.carbs?.replace('g', '')) || 0;
              fatSum += Number(rec.nutrients.fat?.replace('g', '')) || 0;
            }
          }
        }
      });
    });

    return {
      caloriesSum,
      proteinSum,
      carbsSum,
      fatSum,
      mealsScheduled
    };
  }, [activePlan, recipes]);

  // 2. Favorite Cuisines counts
  const favoriteCuisinesStats = useMemo(() => {
    const cuisines = {};
    favorites.forEach(id => {
      const rec = recipes.find(r => r.id === id);
      if (rec && rec.cuisine) {
        cuisines[rec.cuisine] = (cuisines[rec.cuisine] || 0) + 1;
      }
    });
    return Object.entries(cuisines).sort((a, b) => b[1] - a[1]);
  }, [favorites, recipes]);

  // 3. Recently viewed resolved recipes
  const resolvedRecentlyViewed = useMemo(() => {
    return recentlyViewed
      .map(id => recipes.find(r => r.id === id))
      .filter(Boolean)
      .slice(0, 4);
  }, [recentlyViewed, recipes]);

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Header Row */}
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none margin-none">
          Kitchen Reports & Analytics
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Monitor your caloric plans, track nutrient balances, review favorite collections, and log achievements.
        </p>
      </section>

      {/* Primary KPI Indicator Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white border border-orange-100/50 p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-lg shrink-0">
            <FiActivity />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Weekly Calories</p>
            <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-0.5">
              {nutrientsAggregated.caloriesSum.toLocaleString()} kcal
            </p>
          </div>
        </div>

        <div className="bg-white border border-orange-100/50 p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-lg shrink-0">
            <FiCheckCircle />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Scheduled Meals</p>
            <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-0.5">
              {nutrientsAggregated.mealsScheduled} Cooking Slots
            </p>
          </div>
        </div>

        <div className="bg-white border border-orange-100/50 p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center text-lg shrink-0">
            <FiHeart />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Total Favorites</p>
            <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-0.5">
              {favorites.length} Recipes
            </p>
          </div>
        </div>

        <div className="bg-white border border-orange-100/50 p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center text-lg shrink-0">
            <FiShoppingCart />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Groceries Shopping</p>
            <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-0.5">
              {shoppingList.length} Items Listed
            </p>
          </div>
        </div>
      </section>

      {/* Grid: Nutrition Macros + Category breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Weekly Macro Nutrients Chart */}
        <section className="lg:col-span-2 bg-white border border-orange-100/50 p-6 sm:p-8 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-6">
          <h3 className="font-extrabold text-base tracking-tight flex items-center gap-1.5 border-b border-orange-50 dark:border-zinc-850 pb-3">
            <FiPieChart className="text-orange-500" /> Weekly Macro Breakdown
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            {/* SVG Visual Pie/Gauge */}
            <div className="flex justify-center sm:col-span-1">
              <svg className="w-36 h-36" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f4f3ec" strokeWidth="8" className="dark:stroke-zinc-800" />
                <circle 
                  cx="50" cy="50" r="40" fill="transparent" stroke="#ea580c" strokeWidth="8" 
                  strokeDasharray="251.2" 
                  strokeDashoffset={251.2 - (251.2 * Math.min(100, (nutrientsAggregated.caloriesSum / 15000)))} 
                  strokeLinecap="round"
                  className="transition-all duration-1000 transform -rotate-90 origin-center"
                />
                <text x="50" y="47" textAnchor="middle" dominantBaseline="middle" className="fill-gray-800 dark:fill-white font-extrabold text-xs">
                  {nutrientsAggregated.caloriesSum}
                </text>
                <text x="50" y="60" textAnchor="middle" dominantBaseline="middle" className="fill-gray-400 font-semibold text-[8px] uppercase tracking-wider">
                  KCAL PLANNED
                </text>
              </svg>
            </div>

            {/* Macro details progress bars */}
            <div className="space-y-4 sm:col-span-2">
              {/* Protein */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-600 dark:text-zinc-300">🍗 Protein</span>
                  <span>{nutrientsAggregated.proteinSum}g</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden dark:bg-zinc-800">
                  <div className="bg-orange-500 h-full" style={{ width: `${Math.min(100, (nutrientsAggregated.proteinSum / 800) * 100)}%` }} />
                </div>
              </div>
              
              {/* Carbs */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-600 dark:text-zinc-300">🌾 Carbohydrates</span>
                  <span>{nutrientsAggregated.carbsSum}g</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden dark:bg-zinc-800">
                  <div className="bg-amber-500 h-full" style={{ width: `${Math.min(100, (nutrientsAggregated.carbsSum / 1500) * 100)}%` }} />
                </div>
              </div>

              {/* Fats */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-600 dark:text-zinc-300">🧈 Fats</span>
                  <span>{nutrientsAggregated.fatSum}g</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden dark:bg-zinc-800">
                  <div className="bg-yellow-500 h-full" style={{ width: `${Math.min(100, (nutrientsAggregated.fatSum / 600) * 100)}%` }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Favorite Cuisines counts summary */}
        <section className="lg:col-span-1 bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-5">
          <h3 className="font-extrabold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-850 flex items-center gap-1.5">
            <FiBarChart2 className="text-orange-500" /> Cuisine Preferences
          </h3>

          <div className="space-y-3.5">
            {favoriteCuisinesStats.map(([cuisine, count], idx) => (
              <div 
                key={cuisine}
                className="flex items-center justify-between p-3 rounded-xl bg-orange-50/20 border border-orange-100/10 dark:bg-zinc-950/20 dark:border-zinc-850"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-lg bg-orange-500/10 text-orange-500 text-[10px] font-extrabold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold">{cuisine}</span>
                </div>
                <span className="text-xs font-extrabold text-orange-500">{count} Likes</span>
              </div>
            ))}
            {favoriteCuisinesStats.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-6">Like recipes in details or home page to register statistics!</p>
            )}
          </div>
        </section>
      </div>

      {/* Recently Viewed History */}
      {resolvedRecentlyViewed.length > 0 && (
        <section className="space-y-4">
          <h3 className="font-extrabold text-lg tracking-tight flex items-center gap-2">
            <FiFolder className="text-orange-500" /> Recently Viewed Recipes
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
            {resolvedRecentlyViewed.map((recipe) => (
              <div 
                key={recipe.id}
                className="bg-white rounded-2xl border border-orange-100/50 dark:bg-zinc-900 dark:border-zinc-800/40 overflow-hidden shadow-xs hover:border-orange-200 transition-all flex flex-col h-48"
              >
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-24 object-cover"
                />
                <div className="p-3 flex-1 flex flex-col justify-between min-w-0">
                  <p className="text-[10px] text-gray-400 uppercase font-extrabold">{recipe.cuisine}</p>
                  <h4 className="font-bold text-xs truncate leading-snug text-gray-800 dark:text-zinc-200 hover:text-orange-500">
                    <Link to={`/recipe/${recipe.id}`}>{recipe.title}</Link>
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
