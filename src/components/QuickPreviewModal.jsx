import { Link } from 'react-router-dom';
import { useMealPlanner } from '../context/MealPlannerContext';
import { FiX, FiClock, FiActivity, FiUser, FiCalendar, FiArrowRight } from 'react-icons/fi';

export default function QuickPreviewModal({ recipe, onClose }) {
  const { addMealToPlan } = useMealPlanner();

  if (!recipe) return null;

  const handleAddToPlan = (day, slot) => {
    addMealToPlan(day, slot, recipe.id);
    onClose();
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const slots = ['Breakfast', 'Lunch', 'Dinner'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-orange-100/50 dark:border-zinc-800/80 animate-fade-in flex flex-col md:flex-row max-h-[90vh] md:max-h-none">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-10 p-1.5 rounded-full bg-zinc-900/60 backdrop-blur-xs text-white hover:bg-zinc-900 transition-colors cursor-pointer"
        >
          <FiX className="text-lg" />
        </button>

        {/* Left Side Thumbnail */}
        <div className="w-full md:w-1/2 aspect-video md:aspect-auto md:h-full relative min-h-[160px] bg-zinc-150 dark:bg-zinc-800 shrink-0">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4 text-white md:hidden">
            <span className="px-2 py-0.5 rounded-md text-[10px] tracking-wider uppercase font-extrabold bg-orange-500">
              {recipe.category}
            </span>
            <h3 className="text-lg font-bold mt-1 line-clamp-1">{recipe.title}</h3>
          </div>
        </div>

        {/* Right Side Content Details */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto max-h-[60vh] md:max-h-[500px]">
          
          {/* Main Info */}
          <div className="space-y-4">
            <div className="hidden md:block space-y-1">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] tracking-wider uppercase font-bold bg-orange-500/10 text-orange-500 dark:bg-orange-500/20">
                {recipe.category}
              </span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
                {recipe.title}
              </h3>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-orange-50 dark:border-zinc-800 text-center text-xs font-semibold text-gray-500 dark:text-zinc-400">
              <div className="flex flex-col items-center gap-1 border-r border-orange-50 dark:border-zinc-800">
                <FiClock className="text-orange-500 text-sm" />
                <span>{recipe.prepTime + recipe.cookTime} Mins</span>
              </div>
              <div className="flex flex-col items-center gap-1 border-r border-orange-50 dark:border-zinc-800">
                <FiActivity className="text-amber-500 text-sm" />
                <span>{recipe.calories} kcal</span>
              </div>
              <div className="flex flex-col items-center justify-center">
                <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold
                  ${
                    recipe.difficulty === 'Easy'
                      ? 'bg-green-50 text-green-700 dark:bg-green-950/20'
                      : recipe.difficulty === 'Medium'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20'
                      : 'bg-red-50 text-red-700 dark:bg-red-950/20'
                  }`}
                >
                  {recipe.difficulty}
                </span>
              </div>
            </div>

            {/* Ingredients Snapshot */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Ingredients (Snapshot)</p>
              <ul className="text-xs space-y-1 text-gray-600 dark:text-zinc-350 list-disc list-inside">
                {recipe.ingredients?.slice(0, 5).map((ing, i) => (
                  <li key={i}>
                    {ing.quantity} {ing.unit} {ing.name}
                  </li>
                ))}
                {recipe.ingredients?.length > 5 && (
                  <li className="list-none text-[11px] text-orange-500 font-semibold pl-4">
                    + {recipe.ingredients.length - 5} more ingredients...
                  </li>
                )}
              </ul>
            </div>

            {/* Quick Add to Planner */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                <FiCalendar className="text-orange-500" /> Quick Add to Meal Plan
              </p>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                {/* Day selector */}
                <select
                  onChange={(e) => {
                    const [d, s] = e.target.value.split(':');
                    if (d && s) handleAddToPlan(d, s);
                  }}
                  defaultValue=""
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                >
                  <option value="" disabled>Select day & slot</option>
                  {days.map((day) =>
                    slots.map((slot) => (
                      <option key={`${day}-${slot}`} value={`${day}:${slot}`}>
                        {day} — {slot}
                      </option>
                    ))
                  )}
                </select>
                <div className="text-[10px] text-gray-400 flex items-center font-medium leading-tight">
                  Choose a day to instantly schedule this recipe.
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 mt-4 border-t border-orange-50 dark:border-zinc-800">
            <Link
              to={`/recipe/${recipe.id}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-xs shadow-md shadow-orange-500/20 hover:bg-orange-600 transition-colors"
            >
              View Full Recipe & Start Cooking <FiArrowRight />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
