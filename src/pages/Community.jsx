import { useRecipes } from '../context/RecipeContext';
import { useToast } from '../context/ToastContext';
import RecipeCard from '../components/RecipeCard';
import StarRating from '../components/StarRating';
import { 
  FiUsers, FiHeart, FiTrendingUp, FiMessageSquare, 
  FiAward, FiUserPlus, FiUserCheck, FiCompass 
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Community() {
  const { recipes, customRecipes, chefs, followedChefs, followChef } = useRecipes();
  const { showToast } = useToast();

  const communityFeed = [
    { id: "feed_1", username: "Alice_K", action: "reviewed", target: "Classic Butter Chicken", rating: 5, timeAgo: "2 hours ago", text: "Turned out absolutely marvelous! Will cook again on Sunday." },
    { id: "feed_2", username: "PastaLover", action: "published", target: "Grandma's Meatballs", rating: null, timeAgo: "5 hours ago", text: "Just posted my secret family recipe! Let me know what you think." },
    { id: "feed_3", username: "KetoKing", action: "liked", target: "Keto Avocado Chicken Salad Bowl", rating: null, timeAgo: "1 day ago", text: null }
  ];

  return (
    <div className="space-y-10 pb-12 animate-fade-in">
      
      {/* Page Header */}
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none margin-none">
          Chef Community Hub
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Connect with professional culinary artists, follow home cooks, and explore community-submitted creations.
        </p>
      </section>

      {/* Grid Layout: Chef directory on the left/top, Community Feed/Recipes on the right/bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Side: Chef Directory */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-5">
            <h3 className="font-extrabold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-800 flex items-center gap-1.5">
              <FiAward className="text-orange-500 text-lg animate-bounce" /> Verified Master Chefs
            </h3>

            <div className="space-y-4">
              {chefs.map((chef) => {
                const isFollowed = followedChefs.includes(chef.id);
                return (
                  <div 
                    key={chef.id}
                    className="p-4 rounded-2xl bg-orange-50/20 border border-orange-100/20 dark:bg-zinc-950/20 dark:border-zinc-850 flex gap-3.5 items-center"
                  >
                    <img
                      src={chef.avatar}
                      alt={chef.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-orange-500/20 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-xs truncate leading-snug">{chef.name}</h4>
                      <p className="text-[9px] text-gray-400 truncate mt-0.5">{chef.bio}</p>
                      <p className="text-[10px] text-orange-600 font-extrabold mt-1">
                        👥 {chef.followers.toLocaleString()} Followers
                      </p>
                    </div>

                    <button
                      onClick={() => followChef(chef.id)}
                      className={`px-3 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer transition-all flex items-center gap-1 shrink-0
                        ${isFollowed
                          ? 'bg-zinc-800 text-white dark:bg-zinc-700'
                          : 'bg-orange-500 text-white hover:bg-orange-600 shadow-md shadow-orange-500/10'}`}
                    >
                      {isFollowed ? (
                        <>
                          <FiUserCheck /> Unfollow
                        </>
                      ) : (
                        <>
                          <FiUserPlus /> Follow
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Side: Community Feed & Recipes */}
        <section className="lg:col-span-2 space-y-8">
          
          {/* Community Activity Feed */}
          <div className="bg-white border border-orange-100/50 p-6 sm:p-8 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-6">
            <h3 className="font-extrabold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-800 flex items-center gap-1.5">
              <FiUsers className="text-orange-500" /> Active Kitchen Feed
            </h3>

            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
              {communityFeed.map((feed) => (
                <div 
                  key={feed.id}
                  className="p-4 bg-orange-50/20 dark:bg-zinc-950/25 border border-orange-50/30 dark:border-zinc-850 rounded-2xl space-y-2 text-xs"
                >
                  <div className="flex justify-between items-center text-gray-500">
                    <p className="font-semibold">
                      <span className="text-orange-500 font-extrabold">@{feed.username}</span> {feed.action}{' '}
                      <span className="text-gray-800 dark:text-zinc-200 font-bold">"{feed.target}"</span>
                    </p>
                    <span className="text-[9px] font-medium">{feed.timeAgo}</span>
                  </div>
                  
                  {feed.rating && (
                    <div className="flex gap-0.5"><StarRating rating={feed.rating} size={9} /></div>
                  )}

                  {feed.text && (
                    <p className="text-gray-600 dark:text-zinc-350 leading-relaxed italic">
                      "{feed.text}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* User Creations Grid */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-base tracking-tight flex items-center gap-1.5">
              <FiCompass className="text-orange-500" /> Community Catalog Creations
            </h3>

            {customRecipes.length === 0 ? (
              <div className="p-10 border border-dashed border-gray-200 dark:border-zinc-800 rounded-3xl text-center space-y-3.5">
                <p className="text-xs text-gray-400">No community recipes posted yet by cooks.</p>
                <Link
                  to="/create-recipe"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
                >
                  Be the First Chef to Publish!
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {customRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            )}
          </div>

        </section>

      </div>

    </div>
  );
}
