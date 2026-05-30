import { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import { useMealPlanner } from '../context/MealPlannerContext';
import RecipeCard from '../components/RecipeCard';
import QuickPreviewModal from '../components/QuickPreviewModal';
import { 
  FiUser, FiMail, FiBookOpen, FiCalendar, FiSettings, 
  FiEdit, FiCheck, FiHeart, FiHeart as FiHeartOutline 
} from 'react-icons/fi';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { recipes, favorites } = useRecipes();
  const { savedPlans } = useMealPlanner();

  // Settings inputs
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  
  // Cooking preferences checklists
  const [selectedDiets, setSelectedDiets] = useState(user?.preferences?.diets || []);
  const [selectedCuisines, setSelectedCuisines] = useState(user?.preferences?.cuisines || []);
  const [difficulty, setDifficulty] = useState(user?.preferences?.difficulty || 'medium');

  const [isEditing, setIsEditing] = useState(false);
  const [selectedPreview, setSelectedPreview] = useState(null);

  // Resolve favorite recipe objects
  const favoriteRecipes = useMemo(() => {
    return recipes.filter(r => favorites.includes(r.id));
  }, [favorites, recipes]);

  const handleToggleDiet = (diet) => {
    setSelectedDiets(prev =>
      prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]
    );
  };

  const handleToggleCuisine = (cuisine) => {
    setSelectedCuisines(prev =>
      prev.includes(cuisine) ? prev.filter(c => c !== cuisine) : [...prev, cuisine]
    );
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateProfile({
      username: username.trim(),
      bio: bio.trim(),
      avatar: avatar.trim() || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      preferences: {
        diets: selectedDiets,
        cuisines: selectedCuisines,
        difficulty
      }
    });
    setIsEditing(false);
  };

  const dietsList = ['Vegetarian', 'Vegan', 'Gluten Free', 'Keto', 'High Protein', 'Low Carb', 'Dairy Free'];
  const cuisinesList = ['Indian', 'Italian', 'Chinese', 'Mexican', 'American'];

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Visual profile header */}
      <section className="bg-white border border-orange-100/50 p-6 sm:p-8 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm flex flex-col sm:flex-row gap-6 items-center">
        <img
          src={user?.avatar}
          alt={user?.username}
          className="w-24 h-24 rounded-full object-cover ring-4 ring-orange-500/20 shrink-0"
        />

        <div className="flex-1 text-center sm:text-left space-y-2 min-w-0">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white truncate">
            {user?.username}
          </h2>
          <p className="text-xs font-semibold text-gray-400 dark:text-zinc-500 flex items-center gap-1.5 justify-center sm:justify-start">
            <FiMail /> {user?.email}
          </p>
          <p className="text-xs text-gray-600 dark:text-zinc-355 font-medium leading-relaxed max-w-xl">
            {user?.bio}
          </p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4.5 py-2.5 rounded-xl border border-gray-200 hover:bg-orange-50 dark:border-zinc-800 dark:hover:bg-zinc-850 text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5"
        >
          <FiEdit /> {isEditing ? 'Cancel Edit' : 'Edit Profile & Settings'}
        </button>
      </section>

      {/* Editing panel / Preferences forms */}
      {isEditing ? (
        <form onSubmit={handleSaveSettings} className="bg-white border border-orange-100/50 p-6 sm:p-8 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-6">
          <h3 className="font-extrabold text-base border-b border-orange-50 dark:border-zinc-850 pb-3 flex items-center gap-1.5">
            <FiSettings className="text-orange-500" /> Account & Cooking Configurations
          </h3>

          {/* Username, Avatar, and Bio */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-gray-400">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-gray-400">Avatar Image Link</label>
              <input
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="text-[10px] font-bold uppercase text-gray-400">Bio Description</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                rows={2}
              />
            </div>
          </div>

          {/* Onboarding Preferences: Diets checklist */}
          <div className="space-y-3 pt-3 border-t border-orange-50 dark:border-zinc-850 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-gray-450 dark:text-zinc-500">Dietary Preferences</h4>
            <div className="flex flex-wrap gap-2">
              {dietsList.map(diet => {
                const isSel = selectedDiets.includes(diet);
                return (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => handleToggleDiet(diet)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all
                      ${isSel 
                        ? 'bg-orange-500 border-orange-500 text-white shadow-xs' 
                        : 'bg-transparent border-gray-200 text-gray-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-750'}`}
                  >
                    {diet}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cuisine Checklist */}
          <div className="space-y-3 pt-3 border-t border-orange-50 dark:border-zinc-850 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-gray-450 dark:text-zinc-500">Favorite Cuisines</h4>
            <div className="flex flex-wrap gap-2">
              {cuisinesList.map(cuisine => {
                const isSel = selectedCuisines.includes(cuisine);
                return (
                  <button
                    key={cuisine}
                    type="button"
                    onClick={() => handleToggleCuisine(cuisine)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all
                      ${isSel 
                        ? 'bg-orange-500 border-orange-500 text-white shadow-xs' 
                        : 'bg-transparent border-gray-200 text-gray-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-750'}`}
                  >
                    {cuisine}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skill level */}
          <div className="space-y-2 pt-3 border-t border-orange-50 dark:border-zinc-850 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-gray-450 dark:text-zinc-500">Cooking Skill Level</h4>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
            >
              <option value="easy">Beginner Chef</option>
              <option value="medium">Intermediate Home Cook</option>
              <option value="hard">Culinary Master Chef</option>
            </select>
          </div>

          <div className="pt-4 border-t border-orange-50 dark:border-zinc-850 flex justify-end gap-2.5">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-extrabold text-xs hover:bg-orange-600 transition-colors shadow-md cursor-pointer"
            >
              Save Configurations
            </button>
          </div>
        </form>
      ) : null}

      {/* Grid: Favorites list + Meal planner summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Side: Planner / Archives counts */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
            <h3 className="font-bold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-850 flex items-center gap-1.5">
              <FiCalendar className="text-orange-500" /> Active Schedule Summary
            </h3>
            
            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between font-bold">
                <span className="text-gray-500">Saved Weekly Plans:</span>
                <span className="text-orange-500">{savedPlans.length} plans</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                You can review or load your archived weeks directly inside the Meal Planner tab.
              </p>
            </div>
          </div>
        </aside>

        {/* Right Side: Saved Favorite Recipes */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-orange-50 dark:border-zinc-850 pb-3">
            <h3 className="font-extrabold text-base tracking-tight flex items-center gap-1.5">
              <FiHeart className="text-red-500 animate-pulse" /> My Favorite Recipes ({favoriteRecipes.length})
            </h3>
          </div>

          {favoriteRecipes.length === 0 ? (
            <div className="p-12 bg-white dark:bg-zinc-900 border border-orange-100/50 dark:border-zinc-800/40 rounded-3xl text-center space-y-3 shadow-xs">
              <span className="text-4xl">❤️</span>
              <h4 className="font-bold text-sm">No Favorites Saved</h4>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Explore recipes in the search finder tab and click the heart icons to save them here!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {favoriteRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onQuickPreview={(rec) => setSelectedPreview(rec)}
                />
              ))}
            </div>
          )}
        </section>

      </div>

      {/* Quick View Portal Modal */}
      {selectedPreview && (
        <QuickPreviewModal
          recipe={selectedPreview}
          onClose={() => setSelectedPreview(null)}
        />
      )}

    </div>
  );
}
