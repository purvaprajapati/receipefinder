import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { FiClock, FiActivity, FiHeart, FiEye, FiUser } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import StarRating from './StarRating';

export default function RecipeCard({ recipe, onQuickPreview = null }) {
  const { favorites, toggleFavorite } = useRecipes();
  const isFavorite = favorites.includes(recipe.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipe.id);
  };

  const handleQuickPreviewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickPreview) {
      onQuickPreview(recipe);
    }
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-orange-100/50 hover:border-orange-200/60 shadow-sm hover:shadow-premium dark:bg-zinc-900 dark:border-zinc-800/40 dark:hover:border-zinc-700/50 dark:hover:shadow-premium-dark transition-all duration-300 flex flex-col relative h-full">
      {/* Recipe Thumbnail & Badges */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-zinc-800">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Soft dark gradient on top */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite Heart Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 rounded-full backdrop-blur-md bg-white/80 border border-white/20 text-gray-500 hover:text-red-500 hover:scale-110 active:scale-95 transition-all cursor-pointer dark:bg-zinc-900/80 dark:border-zinc-850"
          aria-label="Add to Favorites"
        >
          {isFavorite ? (
            <FaHeart className="text-red-500 text-lg animate-pulse" />
          ) : (
            <FiHeart className="text-lg" />
          )}
        </button>

        {/* Category & Cuisine Tags */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-orange-500 text-white rounded-lg shadow-sm">
            {recipe.category}
          </span>
          {recipe.cuisine && (
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-zinc-900/80 backdrop-blur-xs text-white rounded-lg">
              {recipe.cuisine}
            </span>
          )}
        </div>

        {/* Quick View Button on Card Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          {onQuickPreview && (
            <button
              onClick={handleQuickPreviewClick}
              className="pointer-events-auto flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-xs shadow-lg hover:bg-orange-600 active:scale-95 transition-all transform translate-y-3 group-hover:translate-y-0 duration-300 cursor-pointer"
            >
              <FiEye className="text-sm" /> Quick View
            </button>
          )}
        </div>
      </div>

      {/* Info Content Section */}
      <Link to={`/recipe/${recipe.id}`} className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Chef Author */}
          <div className="flex items-center gap-1 text-[11px] font-semibold text-gray-400 dark:text-zinc-500">
            <FiUser className="shrink-0" />
            <span className="truncate">{recipe.authorName || 'Guest Chef'}</span>
          </div>

          <h3 className="font-bold text-[16px] leading-tight text-gray-800 group-hover:text-orange-500 dark:text-zinc-100 dark:group-hover:text-orange-400 transition-colors line-clamp-1">
            {recipe.title}
          </h3>

          {/* Ratings */}
          <div className="flex items-center gap-2">
            <StarRating rating={recipe.rating} size={13} />
            <span className="text-xs font-bold text-gray-500 dark:text-zinc-400">
              {recipe.rating}
            </span>
          </div>
        </div>

        {/* Details Row (Time / Calories / Level) */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-orange-50/50 dark:border-zinc-800/40 text-xs font-semibold text-gray-500 dark:text-zinc-450">
          <div className="flex items-center gap-1">
            <FiClock className="text-orange-500 shrink-0" />
            <span>{recipe.prepTime + recipe.cookTime} Min</span>
          </div>

          <div className="flex items-center gap-1">
            <FiActivity className="text-amber-500 shrink-0" />
            <span>{recipe.calories} kcal</span>
          </div>

          <span className={`px-2 py-0.5 rounded-md text-[10px] tracking-wider uppercase font-bold
            ${
              recipe.difficulty === 'Easy'
                ? 'bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-300'
                : recipe.difficulty === 'Medium'
                ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-300'
                : 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-300'
            }`}
          >
            {recipe.difficulty}
          </span>
        </div>
      </Link>
    </div>
  );
}
export function RecipeCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-orange-100/50 shadow-sm dark:bg-zinc-900 dark:border-zinc-850 flex flex-col h-full pointer-events-none">
      <div className="relative aspect-[4/3] animate-shimmer" />
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="w-1/3 h-3.5 rounded-md animate-shimmer" />
          <div className="w-4/5 h-5 rounded-md animate-shimmer" />
          <div className="w-1/2 h-4 rounded-md animate-shimmer" />
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-orange-50/50 dark:border-zinc-800/40">
          <div className="w-1/4 h-4 rounded-md animate-shimmer" />
          <div className="w-1/4 h-4 rounded-md animate-shimmer" />
          <div className="w-1/5 h-4 rounded-md animate-shimmer" />
        </div>
      </div>
    </div>
  );
}
