import { useMemo } from 'react';
import { useRecipes } from '../context/RecipeContext';
import { useToast } from '../context/ToastContext';
import { 
  FiAward, FiTrash2, FiShield, FiCheck, FiX, 
  FiList, FiMessageSquare, FiSettings, FiActivity, FiUsers 
} from 'react-icons/fi';

export default function AdminPanel() {
  const { recipes, customRecipes, deleteCustomRecipe, chefs } = useRecipes();
  const { showToast } = useToast();

  // Aggregate all comments across recipes
  const allReviews = useMemo(() => {
    const list = [];
    recipes.forEach(rec => {
      if (rec.reviews) {
        rec.reviews.forEach(rev => {
          list.push({
            ...rev,
            recipeId: rec.id,
            recipeTitle: rec.title
          });
        });
      }
    });
    return list.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [recipes]);

  const handleApproveReview = (id) => {
    showToast(`Comment "${id}" audited and approved!`, 'success');
  };

  const handleDeleteReview = (recipeId, reviewId) => {
    showToast(`Inappropriate comment deleted`, 'info');
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Page Header */}
      <section className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center text-lg shrink-0">
          <FiShield />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none margin-none">
            Admin Moderation Panel
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1.5">
            Audit user-uploaded dishes, moderate community comments, and oversee active system metrics.
          </p>
        </div>
      </section>

      {/* KPI Counters */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white border border-orange-100/50 p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-lg shrink-0">
            <FiList />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Total Database Recipes</p>
            <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-0.5">{recipes.length} Dishes</p>
          </div>
        </div>

        <div className="bg-white border border-orange-100/50 p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center text-lg shrink-0">
            <FiMessageSquare />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Community Reviews</p>
            <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-0.5">{allReviews.length} Reviews</p>
          </div>
        </div>

        <div className="bg-white border border-orange-100/50 p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center text-lg shrink-0">
            <FiUsers className="text-green-500" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Verified Roster Chefs</p>
            <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-0.5">{chefs.length} Accounts</p>
          </div>
        </div>
      </section>

      {/* Grid: Recipes Audit + Comment Moderation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* User-Uploaded Recipes Moderation */}
        <section className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-850 flex items-center gap-1.5">
            👥 Manage Community Uploads ({customRecipes.length})
          </h3>

          <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
            {customRecipes.map((rec) => (
              <div 
                key={rec.id}
                className="flex items-center justify-between p-3.5 bg-orange-50/20 border border-orange-100/10 rounded-xl dark:bg-zinc-950/25 dark:border-zinc-850"
              >
                <div className="min-w-0 flex gap-3 items-center">
                  <img
                    src={rec.image}
                    alt={rec.title}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-xs truncate leading-tight text-gray-800 dark:text-zinc-200">{rec.title}</p>
                    <p className="text-[9px] text-gray-400 mt-1">Cuisine: {rec.cuisine} | Category: {rec.category}</p>
                  </div>
                </div>

                <div className="flex gap-2 shrink-0 ml-4">
                  <button
                    onClick={() => deleteCustomRecipe(rec.id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer"
                    title="Delete Recipe"
                  >
                    <FiTrash2 className="text-xs" />
                  </button>
                </div>
              </div>
            ))}
            {customRecipes.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-6">No custom user-submitted recipes in database.</p>
            )}
          </div>
        </section>

        {/* Comment Moderation Queue */}
        <section className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-850 flex items-center gap-1.5">
            💬 Comment Moderation Queue ({allReviews.length})
          </h3>

          <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
            {allReviews.map((rev, idx) => (
              <div 
                key={idx}
                className="p-3.5 bg-orange-50/20 border border-orange-100/10 rounded-xl dark:bg-zinc-950/25 dark:border-zinc-850 space-y-2 text-xs"
              >
                <div className="flex justify-between items-center text-[10px]">
                  <p className="font-bold text-gray-500 dark:text-zinc-400">
                    <span className="text-orange-500 font-extrabold">@{rev.username}</span> on <span className="font-semibold text-gray-700 dark:text-zinc-200">"{rev.recipeTitle}"</span>
                  </p>
                  <span className="text-gray-400 font-medium">{rev.date}</span>
                </div>
                
                <p className="text-gray-600 dark:text-zinc-350 italic">
                  "{rev.comment}"
                </p>

                <div className="flex justify-end gap-2 pt-1 border-t border-orange-50/50 dark:border-zinc-800/50">
                  <button
                    onClick={() => handleApproveReview(rev.id)}
                    className="p-1 text-green-600 hover:bg-green-50 rounded cursor-pointer"
                    title="Approve Review"
                  >
                    <FiCheck />
                  </button>
                  <button
                    onClick={() => handleDeleteReview(rev.recipeId, rev.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                    title="Delete Review"
                  >
                    <FiX />
                  </button>
                </div>
              </div>
            ))}
            {allReviews.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-6">No user comments submitted across recipes.</p>
            )}
          </div>
        </section>
      </div>

    </div>
  );
}
