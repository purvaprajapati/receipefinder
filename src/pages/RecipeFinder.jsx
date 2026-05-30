import { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useToast } from '../context/ToastContext';
import RecipeCard from '../components/RecipeCard';
import QuickPreviewModal from '../components/QuickPreviewModal';
import { 
  FiSearch, FiSliders, FiMic, FiRotateCcw, FiTrash2, 
  FiCheck, FiGrid, FiList, FiAlertCircle, FiTrendingUp 
} from 'react-icons/fi';

export default function RecipeFinder() {
  const { recipes } = useRecipes();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Route queries
  const qParam = searchParams.get('q') || '';
  const catParam = searchParams.get('cat') || '';

  // Local component states
  const [searchQuery, setSearchQuery] = useState(qParam);
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [selectedDiets, setSelectedDiets] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(catParam ? [catParam] : []);
  
  const [sortBy, setSortBy] = useState('popularity'); // popularity, time, calories, ratings
  const [viewMode, setViewMode] = useState('grid'); // grid, list
  const [selectedPreview, setSelectedPreview] = useState(null);

  // Search History
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('searchHistory');
    return saved ? JSON.parse(saved) : ['pasta', 'indian curry', 'keto bowl'];
  });

  // Voice Search states
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  // Sync search input if URL changes
  useEffect(() => {
    setSearchQuery(qParam);
  }, [qParam]);

  useEffect(() => {
    if (catParam) {
      setSelectedCategories([catParam]);
    }
  }, [catParam]);

  // Sync Search History
  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(history));
  }, [history]);

  // Setup Voice Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        showToast('Listening for recipes... Speak now!', 'info');
      };

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        showToast(`Voice Search: "${transcript}"`, 'success');
        
        // Update Search Params
        const newParams = new URLSearchParams(searchParams);
        newParams.set('q', transcript);
        setSearchParams(newParams);
        
        // Add to history
        addSearchToHistory(transcript);
      };

      rec.onerror = (e) => {
        console.error('Speech error', e);
        showToast('Speech recognition encountered an error. Please try again.', 'error');
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, [searchParams, setSearchParams]);

  const toggleVoiceSearch = () => {
    if (!recognitionRef.current) {
      showToast('Voice search is not supported in this browser. Please use Chrome/Safari.', 'warning');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  // Add search term to history
  const addSearchToHistory = (term) => {
    if (!term.trim()) return;
    const cleanTerm = term.trim().toLowerCase();
    setHistory((prev) => {
      const filtered = prev.filter((t) => t.toLowerCase() !== cleanTerm);
      return [term.trim(), ...filtered].slice(0, 8);
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const cleanQuery = searchQuery.trim();
    
    const newParams = new URLSearchParams(searchParams);
    if (cleanQuery) {
      newParams.set('q', cleanQuery);
      addSearchToHistory(cleanQuery);
    } else {
      newParams.delete('q');
    }
    setSearchParams(newParams);
  };

  const handleRecentSearchClick = (term) => {
    setSearchQuery(term);
    addSearchToHistory(term);
    const newParams = new URLSearchParams(searchParams);
    newParams.set('q', term);
    setSearchParams(newParams);
  };

  const clearHistory = () => {
    setHistory([]);
    showToast('Search history cleared', 'info');
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCuisines([]);
    setSelectedDiets([]);
    setSelectedCategories([]);
    setSearchQuery('');
    setSortBy('popularity');
    setSearchParams({});
    showToast('Filters reset', 'info');
  };

  // Filter Categories / Diets / Cuisines toggles
  const toggleCuisine = (cuisine) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const toggleDiet = (diet) => {
    setSelectedDiets((prev) =>
      prev.includes(diet) ? prev.filter((d) => d !== diet) : [...prev, diet]
    );
  };

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  // Filter & Sort Logic
  const filteredRecipes = useMemo(() => {
    let result = [...recipes];

    // Search query match
    if (qParam.trim()) {
      const q = qParam.toLowerCase();
      result = result.filter(
        (rec) =>
          rec.title.toLowerCase().includes(q) ||
          rec.cuisine?.toLowerCase().includes(q) ||
          rec.category?.toLowerCase().includes(q) ||
          rec.ingredients?.some((ing) => ing.name.toLowerCase().includes(q))
      );
    }

    // Category match
    if (selectedCategories.length > 0) {
      result = result.filter((rec) => selectedCategories.includes(rec.category));
    }

    // Cuisine match
    if (selectedCuisines.length > 0) {
      result = result.filter((rec) => selectedCuisines.includes(rec.cuisine));
    }

    // Diet match
    if (selectedDiets.length > 0) {
      result = result.filter((rec) =>
        selectedDiets.every((diet) =>
          rec.diets?.some((d) => d.toLowerCase() === diet.toLowerCase()) ||
          rec.tags?.some((t) => t.toLowerCase() === diet.toLowerCase())
        )
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'time') {
        return (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime);
      }
      if (sortBy === 'calories') {
        return a.calories - b.calories;
      }
      if (sortBy === 'ratings') {
        return b.rating - a.rating;
      }
      // default: popularity
      return b.popularity - a.popularity;
    });

    return result;
  }, [recipes, qParam, selectedCategories, selectedCuisines, selectedDiets, sortBy]);

  const dietsList = ['Vegetarian', 'Vegan', 'Gluten Free', 'Keto', 'High Protein', 'Low Carb', 'Dairy Free'];
  const cuisinesList = ['Indian', 'Italian', 'Chinese', 'Mexican', 'American'];
  const categoriesList = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks'];

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Search and voice search bar */}
      <section className="space-y-4">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none margin-none">
          Advanced Recipe Finder
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Narrow down your cravings using multi-faceted search tags, sorting values, or hands-free voice inputs.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <form onSubmit={handleSearchSubmit} className="flex-1 relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
              <FiSearch className="text-lg" />
            </span>
            <input
              type="text"
              placeholder="Search recipe title or ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-12 py-3 rounded-2xl border border-gray-200 bg-white shadow-xs text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 inset-y-0 text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                Clear
              </button>
            )}
          </form>

          {/* Voice Search Button */}
          <button
            onClick={toggleVoiceSearch}
            className={`px-4.5 py-3 rounded-2xl border flex items-center justify-center gap-2 font-semibold text-sm transition-all duration-300 cursor-pointer shrink-0
              ${isListening 
                ? 'bg-red-500 text-white border-red-500 animate-pulse' 
                : 'bg-white text-gray-700 border-gray-200 hover:border-orange-200 hover:text-orange-500 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-200 dark:hover:border-zinc-700'}`}
          >
            <FiMic className={isListening ? 'scale-125' : ''} />
            <span>{isListening ? 'Listening...' : 'Voice Search'}</span>
          </button>
        </div>

        {/* Recent Searches / Search History */}
        {history.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <FiRotateCcw /> Recent Searches:
            </span>
            {history.map((term, i) => (
              <button
                key={i}
                onClick={() => handleRecentSearchClick(term)}
                className="px-3 py-1.5 rounded-xl bg-orange-50/50 hover:bg-orange-100/50 text-orange-600 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-zinc-400 font-semibold cursor-pointer border border-orange-100/20 dark:border-zinc-800/40"
              >
                {term}
              </button>
            ))}
            <button
              onClick={clearHistory}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 transition-colors ml-1 cursor-pointer"
              title="Clear History"
            >
              <FiTrash2 />
            </button>
          </div>
        )}
      </section>

      {/* Main Grid: Filters Sidebar + Results Area */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 bg-white dark:bg-zinc-900 border border-orange-100/50 dark:border-zinc-800/40 p-6 rounded-3xl space-y-6 shrink-0 shadow-sm">
          <div className="flex justify-between items-center border-b border-orange-50 dark:border-zinc-800 pb-3">
            <h3 className="font-bold text-sm uppercase tracking-wider flex items-center gap-1.5 text-gray-800 dark:text-white">
              <FiSliders /> Filters
            </h3>
            <button
              onClick={resetFilters}
              className="text-xs font-bold text-orange-500 hover:text-orange-600 cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Sort By Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
              <FiTrendingUp className="text-orange-500" /> Sort Recipes
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <option value="popularity">Popularity (High to Low)</option>
              <option value="ratings">Ratings (Highest First)</option>
              <option value="time">Cooking Time (Shortest First)</option>
              <option value="calories">Calories (Lowest First)</option>
            </select>
          </div>

          {/* Diets Section */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-zinc-500">Dietary Needs</h4>
            <div className="flex flex-col gap-1.5">
              {dietsList.map((diet) => {
                const isSel = selectedDiets.includes(diet);
                return (
                  <button
                    key={diet}
                    onClick={() => toggleDiet(diet)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-left border cursor-pointer transition-all duration-150
                      ${isSel 
                        ? 'bg-orange-500 border-orange-500 text-white shadow-xs' 
                        : 'bg-transparent border-gray-150 text-gray-600 hover:border-orange-200 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700'}`}
                  >
                    <span>{diet}</span>
                    {isSel && <FiCheck className="text-sm" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cuisine Section */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-zinc-500">Cuisine Types</h4>
            <div className="flex flex-col gap-1.5">
              {cuisinesList.map((cuisine) => {
                const isSel = selectedCuisines.includes(cuisine);
                return (
                  <button
                    key={cuisine}
                    onClick={() => toggleCuisine(cuisine)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-left border cursor-pointer transition-all duration-150
                      ${isSel 
                        ? 'bg-orange-500 border-orange-500 text-white shadow-xs' 
                        : 'bg-transparent border-gray-150 text-gray-600 hover:border-orange-200 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700'}`}
                  >
                    <span>{cuisine}</span>
                    {isSel && <FiCheck className="text-sm" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Section */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-zinc-500">Meal Categories</h4>
            <div className="flex flex-col gap-1.5">
              {categoriesList.map((cat) => {
                const isSel = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-left border cursor-pointer transition-all duration-150
                      ${isSel 
                        ? 'bg-orange-500 border-orange-500 text-white shadow-xs' 
                        : 'bg-transparent border-gray-150 text-gray-600 hover:border-orange-200 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700'}`}
                  >
                    <span>{cat}</span>
                    {isSel && <FiCheck className="text-sm" />}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Results Listings Area */}
        <section className="flex-1 space-y-5">
          {/* Header Row */}
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-gray-500 dark:text-zinc-400">
              Found <span className="text-orange-500 font-bold">{filteredRecipes.length}</span> recipes
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-xl border text-xs cursor-pointer transition-colors
                  ${viewMode === 'grid' 
                    ? 'bg-orange-500 border-orange-500 text-white' 
                    : 'bg-white border-gray-200 text-gray-500 dark:bg-zinc-900 dark:border-zinc-800'}`}
                title="Grid View"
              >
                <FiGrid className="text-base" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-xl border text-xs cursor-pointer transition-colors
                  ${viewMode === 'list' 
                    ? 'bg-orange-500 border-orange-500 text-white' 
                    : 'bg-white border-gray-200 text-gray-500 dark:bg-zinc-900 dark:border-zinc-800'}`}
                title="List View"
              >
                <FiList className="text-base" />
              </button>
            </div>
          </div>

          {/* Recipes Listing Grid / List */}
          {filteredRecipes.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 border border-orange-100/50 dark:border-zinc-800/40 rounded-3xl p-12 text-center space-y-4 max-w-xl mx-auto shadow-xs">
              <span className="text-5xl">🔍</span>
              <h3 className="text-lg font-bold">No Recipes Found</h3>
              <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                We couldn't find matches for your selected search query or filters. Try adjusting your checkboxes or typing simpler ingredient names.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs transition-colors shadow-md shadow-orange-500/10 cursor-pointer"
              >
                Clear Search & Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onQuickPreview={(rec) => setSelectedPreview(rec)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRecipes.map((recipe) => (
                <div
                  key={recipe.id}
                  onClick={() => navigate(`/recipe/${recipe.id}`)}
                  className="bg-white dark:bg-zinc-900 border border-orange-100/50 hover:border-orange-200/60 dark:border-zinc-850 dark:hover:border-zinc-800 p-4.5 rounded-2xl flex gap-5 hover:shadow-premium dark:hover:shadow-premium-dark cursor-pointer transition-all duration-200 items-center"
                >
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-24 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[8px] font-extrabold uppercase bg-orange-100 text-orange-600 dark:bg-orange-950/20">
                        {recipe.category}
                      </span>
                      <span className="text-[10px] font-semibold text-gray-400">{recipe.cuisine}</span>
                    </div>
                    <h3 className="font-bold text-base truncate">{recipe.title}</h3>
                    <p className="text-xs text-gray-400 dark:text-zinc-500 line-clamp-1">{recipe.authorName}</p>
                    <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 dark:text-zinc-400 pt-1">
                      <span>⏱️ {recipe.prepTime + recipe.cookTime} Mins</span>
                      <span>🔥 {recipe.calories} kcal</span>
                      <span>⭐ {recipe.rating}</span>
                    </div>
                  </div>
                </div>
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
