import { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useToast } from '../context/ToastContext';
import RecipeCard from '../components/RecipeCard';
import QuickPreviewModal from '../components/QuickPreviewModal';
import StarRating from '../components/StarRating';
import { FiSearch, FiCompass, FiAward, FiGift, FiGrid, FiArrowRight, FiCheckCircle } from 'react-icons/fi';

export default function Home() {
  const { recipes } = useRecipes();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPreview, setSelectedPreview] = useState(null);
  const [emailSub, setEmailSub] = useState('');

  // Newsletter Submit
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!emailSub.trim()) return;
    showToast(`Thank you for subscribing with ${emailSub.trim()}!`, 'success');
    setEmailSub('');
  };

  // Recipe of the day (first mock recipe)
  const recipeOfTheDay = useMemo(() => {
    return recipes.find((r) => r.id === 'rec_1') || recipes[0];
  }, [recipes]);

  // Featured recipes (next 3)
  const featuredRecipes = useMemo(() => {
    return recipes.filter((r) => r.id !== recipeOfTheDay?.id).slice(0, 3);
  }, [recipes, recipeOfTheDay]);

  // Categories list
  const categories = [
    { name: 'Breakfast', emoji: '🥞', count: 12 },
    { name: 'Lunch', emoji: '🥗', count: 24 },
    { name: 'Dinner', emoji: '🍝', count: 35 },
    { name: 'Dessert', emoji: '🍰', count: 18 },
    { name: 'Snacks', emoji: '🍿', count: 9 }
  ];

  // Quick Autocomplete suggestions
  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return recipes
      .filter((r) => r.title.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 5);
  }, [searchQuery, recipes]);

  const handleSuggestionClick = (id) => {
    navigate(`/recipe/${id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="space-y-12 pb-12 animate-fade-in">
      
      {/* 1. Hero Spotlight Search Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-500 to-amber-600 text-white p-8 sm:p-12 lg:p-16 shadow-lg shadow-orange-500/10">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-2xl space-y-6 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold uppercase tracking-wider backdrop-blur-xs">
            <FiCompass className="animate-spin-slow" /> Discover New Flavors
          </span>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white margin-none">
            What are we cooking today?
          </h1>
          
          <p className="text-sm sm:text-base text-orange-50/90 font-medium">
            Search over 10,000 gourmet recipes, customized weekly meal plans, and step-by-step guidance designed by culinary masterminds.
          </p>

          {/* Integrated Search Input & Suggestions */}
          <form onSubmit={handleSearchSubmit} className="relative max-w-lg mt-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                <FiSearch className="text-lg" />
              </span>
              <input
                type="text"
                placeholder="Search pasta, butter chicken, healthy keto salad..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-24 py-3 rounded-2xl border-none bg-white text-gray-800 shadow-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400/50"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 px-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Search
              </button>
            </div>

            {/* Suggestions Overlay */}
            {searchSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden z-30 text-gray-800 animate-slide-up text-left">
                {searchSuggestions.map((rec) => (
                  <button
                    key={rec.id}
                    onClick={() => handleSuggestionClick(rec.id)}
                    className="w-full flex items-center justify-between px-4.5 py-3 hover:bg-orange-50/50 transition-colors text-sm font-semibold border-b border-gray-100 last:border-b-0 cursor-pointer"
                  >
                    <span className="truncate">{rec.title}</span>
                    <span className="text-[10px] text-orange-500 uppercase tracking-wider bg-orange-50 px-2 py-0.5 rounded">
                      {rec.cuisine}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>

        {/* Decorative elements */}
        <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-64 h-64 select-none shrink-0 pointer-events-none">
          <span className="text-[200px] leading-none filter drop-shadow-xl opacity-70">🍲</span>
        </div>
      </section>

      {/* 2. Popular Categories */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <FiGrid className="text-orange-500" /> Explore Popular Categories
          </h2>
          <Link to="/search" className="text-xs font-bold text-orange-500 hover:text-orange-600 flex items-center gap-1">
            See All <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => navigate(`/search?cat=${cat.name}`)}
              className="flex flex-col items-center p-5 rounded-2xl border border-orange-100/50 bg-white hover:border-orange-200 hover:shadow-premium dark:bg-zinc-900 dark:border-zinc-800/40 dark:hover:border-zinc-700/50 cursor-pointer transition-all duration-200 group"
            >
              <span className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-250">{cat.emoji}</span>
              <span className="font-bold text-sm text-gray-800 dark:text-zinc-200">{cat.name}</span>
              <span className="text-[10px] text-gray-400 dark:text-zinc-500 mt-1">{cat.count}+ Dishes</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Recipe of the Day Spotlight */}
      {recipeOfTheDay && (
        <section className="bg-white rounded-3xl border border-orange-100/50 p-6 sm:p-8 dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/2 aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-zinc-800 relative">
            <img
              src={recipeOfTheDay.image}
              alt={recipeOfTheDay.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-xl bg-orange-500 text-white font-extrabold text-[10px] tracking-wider uppercase shadow-md flex items-center gap-1">
              <FiAward className="text-xs" /> RECIPE OF THE DAY
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] tracking-wider uppercase font-extrabold bg-orange-100 text-orange-600 dark:bg-orange-950/20 dark:text-orange-400">
                {recipeOfTheDay.cuisine} • {recipeOfTheDay.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
                {recipeOfTheDay.title}
              </h3>
              
              <div className="flex items-center gap-2 pt-1">
                <StarRating rating={recipeOfTheDay.rating} size={15} />
                <span className="text-xs font-bold text-gray-500 dark:text-zinc-400">
                  {recipeOfTheDay.rating} ({recipeOfTheDay.reviews?.length || 2} Reviews)
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
              This highly rated culinary favorite has captured the hearts of gourmet critics. Crafted with fresh, natural spices and balanced macros, it provides an exquisite culinary experience right in your kitchen.
            </p>

            {/* Quick Macro Specs */}
            <div className="grid grid-cols-4 gap-2 text-center py-4 border-y border-orange-50 dark:border-zinc-800">
              {Object.entries(recipeOfTheDay.nutrients || {}).map(([key, val]) => (
                <div key={key} className="space-y-0.5">
                  <p className="text-[10px] uppercase font-bold text-gray-400">{key}</p>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-zinc-200">{val}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to={`/recipe/${recipeOfTheDay.id}`}
                className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-1.5"
              >
                Start Cooking Now <FiArrowRight />
              </Link>
              <button
                onClick={() => setSelectedPreview(recipeOfTheDay)}
                className="px-6 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 dark:hover:bg-zinc-850 hover:bg-orange-50/50 font-bold text-xs text-gray-700 dark:text-zinc-200 cursor-pointer transition-colors"
              >
                Quick Preview
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 4. Featured / Trending Recipes */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            🔥 Trending Culinary Inspirations
          </h2>
          <Link to="/search" className="text-xs font-bold text-orange-500 hover:text-orange-600 flex items-center gap-1">
            Browse All Finder Recipes <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onQuickPreview={(rec) => setSelectedPreview(rec)}
            />
          ))}
        </div>
      </section>

      {/* 5. Interactive Testimonials Section */}
      <section className="bg-orange-50/40 dark:bg-zinc-900/30 border border-orange-100/30 rounded-3xl p-8 space-y-6">
        <h2 className="text-xl font-bold text-center tracking-tight">
          What Chefs are Saying
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-orange-100/50 dark:border-zinc-800/40 shadow-xs space-y-3.5">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                alt="Sarah"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-500/20"
              />
              <div>
                <p className="font-bold text-xs">Sarah Jenkins</p>
                <div className="flex gap-0.5 mt-0.5"><StarRating rating={5} size={10} /></div>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 italic leading-relaxed">
              "The weekly meal planner has completely changed how I organize dinner. I auto-generate my Low Carb options on Sunday, print out the shopping list, and I'm ready. Outstanding experience."
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-orange-100/50 dark:border-zinc-800/40 shadow-xs space-y-3.5">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                alt="David"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-500/20"
              />
              <div>
                <p className="font-bold text-xs">David Miller</p>
                <div className="flex gap-0.5 mt-0.5"><StarRating rating={5} size={10} /></div>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 italic leading-relaxed">
              "I love uploading my own creations here. Cooking Mode is incredible! The speech synthesis acts like a hands-free helper reading directions aloud so my fingers don't touch the screen."
            </p>
          </div>
        </div>
      </section>

      {/* 6. Newsletter Subscription Card */}
      <section className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 dark:from-zinc-900 dark:to-zinc-900 border border-orange-100/30 dark:border-zinc-850 p-8 rounded-3xl text-center space-y-4 max-w-3xl mx-auto">
        <FiGift className="text-3xl text-orange-500 mx-auto animate-bounce" />
        <h3 className="text-lg font-bold tracking-tight">Subscribe to Culinary Insights</h3>
        <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
          Get weekly curated gourmet menus, seasonal ingredients shopping checklists, and advanced chef shortcuts sent directly to your inbox.
        </p>

        <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2">
          <input
            type="email"
            placeholder="chef@recipeforge.com"
            value={emailSub}
            onChange={(e) => setEmailSub(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 dark:bg-zinc-900 dark:text-white"
            required
          />
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/10 cursor-pointer shrink-0"
          >
            Subscribe
          </button>
        </form>
      </section>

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
