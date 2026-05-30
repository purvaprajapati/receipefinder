import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useShoppingList } from '../context/ShoppingListContext';
import { useToast } from '../context/ToastContext';
import StarRating from '../components/StarRating';
import RecipeCard from '../components/RecipeCard';
import { 
  FiClock, FiActivity, FiUser, FiHeart, FiShare2, 
  FiPrinter, FiDownload, FiPlus, FiMinus, FiShoppingBag,
  FiPlay, FiCheck, FiArrowRight, FiArrowLeft, FiVolume2, FiVolumeX, FiAlertCircle
} from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { recipes, favorites, toggleFavorite, addRecentlyViewed, addReview, likeRecipe } = useRecipes();
  const { addIngredientsFromRecipe } = useShoppingList();
  const { showToast } = useToast();

  // Find recipe
  const recipe = useMemo(() => recipes.find((r) => r.id === id), [recipes, id]);

  // Scaling servings
  const [servings, setServings] = useState(4);
  
  // Interactive Review States
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState('');
  
  // Cooking Mode states
  const [cookingMode, setCookingMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Cooking Timer states
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  // Add recently viewed
  useEffect(() => {
    if (recipe) {
      addRecentlyViewed(recipe.id);
      setServings(recipe.servings || 4);
    }
  }, [recipe, id]);

  // Cooking Mode background timer ticker
  useEffect(() => {
    let interval = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerActive) {
      setTimerActive(false);
      triggerChimeAlarm();
      showToast(`Step ${currentStep + 1} timer completed!`, 'reminder', 6000);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds]);

  if (!recipe) {
    return (
      <div className="text-center py-20 space-y-4">
        <FiAlertCircle className="text-5xl text-orange-500 mx-auto" />
        <h2 className="text-xl font-bold">Recipe Not Found</h2>
        <p className="text-xs text-gray-500">The recipe might have been removed or doesn't exist.</p>
        <Link to="/search" className="inline-block px-5 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-bold shadow-md">
          Back to Recipe Finder
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(recipe.id);

  // Scale calculations
  const scaleMultiplier = servings / (recipe.servings || 4);

  // Related Recipes
  const relatedRecipes = recipes
    .filter((r) => r.id !== recipe.id && (r.cuisine === recipe.cuisine || r.category === recipe.category))
    .slice(0, 3);

  // HTML5 Synthesizer Chime
  const triggerChimeAlarm = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      // Play a nice double chime
      const playBeep = (time, freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.2, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.45);
        
        osc.start(time);
        osc.stop(time + 0.5);
      };

      const now = ctx.currentTime;
      playBeep(now, 880); // A5 note
      playBeep(now + 0.25, 1109); // C#6 note
    } catch (e) {
      console.warn('AudioContext beep blocked or unsupported', e);
    }
  };

  // Web Speech Synthesis Reader
  const speakInstruction = (text) => {
    if (!window.speechSynthesis) {
      showToast('Speech synthesis not supported in this browser', 'warning');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const cancelSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Cooking Mode Step navigations
  const handleNextStep = () => {
    cancelSpeech();
    setTimerActive(false);
    setTimerSeconds(0);
    if (currentStep < recipe.instructions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Completed last step! trigger confetti!
      setCookingMode(false);
      showToast('Bravo! You completed this recipe!', 'success');
      import('canvas-confetti').then((conf) => conf.default());
    }
  };

  const handlePrevStep = () => {
    cancelSpeech();
    setTimerActive(false);
    setTimerSeconds(0);
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const startStepTimer = (minutes) => {
    setTimerSeconds(minutes * 60);
    setTimerActive(true);
    showToast(`Timer set for ${minutes} minutes`, 'info');
  };

  // Review submission
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!userComment.trim()) return;

    addReview(recipe.id, {
      username: 'You (Chef)',
      rating: userRating,
      comment: userComment.trim()
    });

    setUserComment('');
    setUserRating(5);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: recipe.title,
        text: `Check out this recipe for ${recipe.title} on RecipeForge!`,
        url: window.location.href
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Recipe URL copied to clipboard!', 'success');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Simulated PDF download
  const handleDownloadPDF = () => {
    const textContent = `
RECIPEPDF DOWNLOAD - ${recipe.title}
Cuisine: ${recipe.cuisine} | Category: ${recipe.category}
Difficulty: ${recipe.difficulty} | Calories: ${recipe.calories} kcal
---------------------------------------------------------
Servings: ${servings} (Scaled)
Prep Time: ${recipe.prepTime} mins | Cook Time: ${recipe.cookTime} mins

INGREDIENTS:
${recipe.ingredients.map(ing => `- ${(ing.quantity * scaleMultiplier).toFixed(1)} ${ing.unit} of ${ing.name}`).join('\n')}

INSTRUCTIONS:
${recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n\n')}

Tips & Chef Notes:
${recipe.tips?.map(tip => `- ${tip}`).join('\n') || 'None'}
---------------------------------------------------------
Thank you for using RecipeForge Culinary Platform.
`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${recipe.title.replace(/\s+/g, '_')}_recipe.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Recipe Card text downloaded successfully!', 'success');
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in print:bg-white print:p-0">
      
      {/* Back Button */}
      <div className="flex justify-between items-center print:hidden">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-orange-500 transition-colors cursor-pointer"
        >
          <FiArrowLeft /> Back
        </button>

        {/* Share, Print, PDF Actions */}
        <div className="flex gap-2 text-xs">
          <button
            onClick={handleShare}
            className="p-2 border border-gray-200 dark:border-zinc-800 rounded-xl hover:bg-orange-50/50 dark:hover:bg-zinc-850 cursor-pointer transition-colors"
            title="Share Recipe"
          >
            <FiShare2 />
          </button>
          <button
            onClick={handlePrint}
            className="p-2 border border-gray-200 dark:border-zinc-800 rounded-xl hover:bg-orange-50/50 dark:hover:bg-zinc-850 cursor-pointer transition-colors"
            title="Print Recipe"
          >
            <FiPrinter />
          </button>
          <button
            onClick={handleDownloadPDF}
            className="p-2 border border-gray-200 dark:border-zinc-800 rounded-xl hover:bg-orange-50/50 dark:hover:bg-zinc-850 cursor-pointer transition-colors"
            title="Download PDF"
          >
            <FiDownload />
          </button>
        </div>
      </div>

      {/* Main Details Banner Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Left Side: high resolution image */}
        <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gray-150 dark:bg-zinc-800 relative shadow-sm print:aspect-video">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />

          {/* Cooking Mode Floating Button */}
          <button
            onClick={() => {
              setCookingMode(true);
              setCurrentStep(0);
            }}
            className="absolute bottom-5 right-5 flex items-center gap-2 px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-xl cursor-pointer transition-all active:scale-95 print:hidden"
          >
            <FiPlay className="text-sm shrink-0" /> START COOKING MODE
          </button>
        </div>

        {/* Right Side: Title, Rating, and Quick specs */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-xl bg-orange-500 text-white font-extrabold text-[10px] tracking-wider uppercase">
                {recipe.category}
              </span>
              <span className="px-3 py-1 rounded-xl bg-zinc-900 text-white font-extrabold text-[10px] tracking-wider uppercase dark:bg-zinc-800">
                {recipe.cuisine}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight margin-none">
              {recipe.title}
            </h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <StarRating rating={recipe.rating} size={15} />
                <span className="text-sm font-bold">{recipe.rating}</span>
              </div>
              <span className="text-xs text-gray-400 font-medium">
                ({recipe.reviews?.length || 0} reviews)
              </span>
              <button 
                onClick={() => likeRecipe(recipe.id)}
                className="text-xs text-orange-500 hover:underline font-bold flex items-center gap-1 cursor-pointer print:hidden"
              >
                ❤️ {recipe.popularity || 0} Likes
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50/50 border border-orange-100/30 dark:bg-zinc-900/40 dark:border-zinc-850/50 print:border">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80"
              alt={recipe.authorName}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-500/20"
            />
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Created By</p>
              <p className="text-sm font-bold text-gray-800 dark:text-zinc-200">{recipe.authorName || 'Chef Ranveer'}</p>
            </div>
            
            <button
              onClick={() => toggleFavorite(recipe.id)}
              className="ml-auto p-2.5 rounded-xl bg-white border border-gray-150 text-gray-500 hover:text-red-500 dark:bg-zinc-900 dark:border-zinc-800 cursor-pointer print:hidden"
            >
              {isFavorite ? <FaHeart className="text-red-500" /> : <FiHeart />}
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-4 gap-3 text-center py-4 border-y border-orange-100/50 dark:border-zinc-800 text-xs font-semibold text-gray-500 dark:text-zinc-400">
            <div className="border-r border-orange-100/50 dark:border-zinc-800">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Prep Time</p>
              <p className="text-sm font-extrabold text-gray-800 dark:text-white">{recipe.prepTime} Min</p>
            </div>
            <div className="border-r border-orange-100/50 dark:border-zinc-800">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Cook Time</p>
              <p className="text-sm font-extrabold text-gray-800 dark:text-white">{recipe.cookTime} Min</p>
            </div>
            <div className="border-r border-orange-100/50 dark:border-zinc-800">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Calories</p>
              <p className="text-sm font-extrabold text-gray-800 dark:text-white">{recipe.calories} kcal</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Difficulty</p>
              <p className="text-sm font-extrabold text-gray-800 dark:text-white">{recipe.difficulty}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients + Steps Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start pt-4">
        
        {/* Ingredients Column */}
        <div className="lg:col-span-1 bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 space-y-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-orange-50 dark:border-zinc-800 pb-3">
            <h3 className="font-bold text-base tracking-tight flex items-center gap-1.5">
              🛒 Ingredients
            </h3>
            
            {/* Quantity Adjuster */}
            <div className="flex items-center gap-2.5 bg-orange-50/50 p-1.5 rounded-xl border border-orange-100/30 dark:bg-zinc-850 dark:border-zinc-800 print:hidden">
              <button
                onClick={() => setServings((prev) => Math.max(1, prev - 1))}
                className="p-1 rounded-lg hover:bg-orange-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <FiMinus className="text-[10px]" />
              </button>
              <span className="text-xs font-extrabold text-orange-600 dark:text-orange-400">{servings} Servings</span>
              <button
                onClick={() => setServings((prev) => prev + 1)}
                className="p-1 rounded-lg hover:bg-orange-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <FiPlus className="text-[10px]" />
              </button>
            </div>
          </div>

          {/* Scaled Ingredients checklist */}
          <div className="space-y-3.5">
            {recipe.ingredients?.map((ing, i) => {
              const scaledQty = Number((ing.quantity * scaleMultiplier).toFixed(1));
              return (
                <div key={i} className="flex justify-between items-center text-xs text-gray-700 dark:text-zinc-300 font-medium">
                  <span className="line-clamp-2">{ing.name}</span>
                  <span className="font-bold shrink-0 pl-4 text-orange-500">
                    {scaledQty} {ing.unit}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => addIngredientsFromRecipe(recipe, scaleMultiplier)}
            className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/10 flex items-center justify-center gap-1.5 transition-colors cursor-pointer print:hidden"
          >
            <FiShoppingBag /> Add Ingredients to Shopping List
          </button>
        </div>

        {/* Step-by-Step Instructions Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
            <h3 className="font-bold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-800">
              🍳 Preparation Steps
            </h3>
            
            <div className="space-y-6">
              {recipe.instructions?.map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <span className="w-6 h-6 rounded-lg bg-orange-50 text-orange-600 border border-orange-200/50 flex items-center justify-center font-extrabold text-[11px] shrink-0 dark:bg-zinc-850 dark:border-zinc-800 dark:text-orange-400">
                    {idx + 1}
                  </span>
                  <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed font-medium">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Nutritional Facts card */}
          {recipe.nutrients && (
            <div className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
              <h3 className="font-bold text-base tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-800">
                📊 Nutritional Specifications
              </h3>
              <div className="grid grid-cols-4 gap-4 text-center">
                {Object.entries(recipe.nutrients).map(([key, val]) => (
                  <div key={key} className="p-3 bg-orange-50/20 border border-orange-50/50 rounded-2xl dark:bg-zinc-950/30 dark:border-zinc-800/60">
                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">{key}</p>
                    <p className="text-sm font-extrabold text-gray-800 dark:text-zinc-200">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5. Reviews & Ratings Area */}
      <section className="bg-white border border-orange-100/50 p-6 sm:p-8 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-6 print:hidden">
        <h3 className="font-bold text-lg tracking-tight pb-3 border-b border-orange-50 dark:border-zinc-800">
          Chef Reviews & Community Comments ({recipe.reviews?.length || 0})
        </h3>

        {/* Existing reviews */}
        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
          {(recipe.reviews || []).map((rev) => (
            <div key={rev.id} className="p-4 bg-orange-50/20 rounded-2xl border border-orange-50/30 dark:bg-zinc-950/30 dark:border-zinc-850/60 space-y-2">
              <div className="flex justify-between items-center">
                <p className="font-bold text-xs">{rev.username}</p>
                <span className="text-[10px] text-gray-400 font-medium">{rev.date}</span>
              </div>
              <div className="flex gap-0.5"><StarRating rating={rev.rating} size={11} /></div>
              <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed font-medium">{rev.comment}</p>
            </div>
          ))}
          {(!recipe.reviews || recipe.reviews.length === 0) && (
            <p className="text-xs text-gray-400 text-center py-4">No reviews yet. Be the first to leave one!</p>
          )}
        </div>

        {/* Write a review form */}
        <form onSubmit={handleReviewSubmit} className="space-y-4 pt-4 border-t border-orange-50 dark:border-zinc-850">
          <h4 className="text-sm font-bold">Write a Review</h4>
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-500">Your Rating:</span>
            <StarRating rating={userRating} size={18} onChange={(val) => setUserRating(val)} />
          </div>

          <div className="space-y-1.5">
            <textarea
              placeholder="Share your culinary results with the community..."
              value={userComment}
              onChange={(e) => setUserComment(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
              rows={3}
              required
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/10 cursor-pointer"
          >
            Submit Review
          </button>
        </form>
      </section>

      {/* 6. Related Recipes Section */}
      {relatedRecipes.length > 0 && (
        <section className="space-y-4 print:hidden">
          <h3 className="font-bold text-lg tracking-tight">💡 Similar Cooking Inspirations</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedRecipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE COOKING MODE OVERLAY MODAL */}
      {cookingMode && (
        <div className="fixed inset-0 z-50 bg-white dark:bg-zinc-950 flex flex-col justify-between p-6 sm:p-10 animate-fade-in print:hidden">
          
          {/* Header */}
          <div className="flex justify-between items-center border-b border-orange-50 dark:border-zinc-850 pb-4">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Cooking Mode</p>
              <h3 className="text-lg font-extrabold text-orange-600 truncate max-w-sm sm:max-w-md">{recipe.title}</h3>
            </div>
            
            <button
              onClick={() => {
                cancelSpeech();
                setCookingMode(false);
              }}
              className="px-4 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 text-xs font-bold hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 cursor-pointer"
            >
              Exit
            </button>
          </div>

          {/* Center Card Content */}
          <div className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full py-8 space-y-6">
            
            {/* Step Counter */}
            <div className="flex items-center justify-between text-xs font-bold text-gray-400">
              <span className="uppercase tracking-widest text-orange-500">Step {currentStep + 1} of {recipe.instructions.length}</span>
              <span>{Math.round(((currentStep + 1) / recipe.instructions.length) * 100)}% Done</span>
            </div>

            {/* Instruction Speech synthesis and step description */}
            <div className="p-8 rounded-3xl bg-orange-50/30 border border-orange-100/50 dark:bg-zinc-900/30 dark:border-zinc-800/80 shadow-md space-y-6">
              <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-zinc-100 leading-relaxed text-center sm:text-left">
                {recipe.instructions[currentStep]}
              </p>
              
              {/* Hands-Free Voice Control buttons */}
              <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start">
                <button
                  onClick={() => speakInstruction(recipe.instructions[currentStep])}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold shadow-xs cursor-pointer transition-colors
                    ${isSpeaking 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white text-gray-700 border border-gray-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800 hover:border-orange-300'}`}
                >
                  <FiVolume2 className="text-base" />
                  <span>{isSpeaking ? 'Mute Guide' : 'Read Out Loud'}</span>
                </button>

                {/* Built-in timer for this step */}
                <button
                  onClick={() => startStepTimer(5)} // Default to a standard 5 minutes step helper
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-semibold shadow-md shadow-orange-500/10 cursor-pointer hover:bg-orange-600"
                >
                  <FiClock /> Set 5m Timer
                </button>
              </div>
            </div>

            {/* Active countdown step timer */}
            {timerSeconds > 0 && (
              <div className="flex flex-col items-center p-4 bg-orange-50/20 rounded-2xl border border-orange-100/30 dark:bg-zinc-900/50 dark:border-zinc-850 w-64 mx-auto gap-2">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Step Timer countdown</p>
                <p className="text-3xl font-extrabold font-mono text-orange-600">
                  {Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, '0')}
                </p>
                <button
                  onClick={() => setTimerActive(!timerActive)}
                  className={`px-4 py-1 rounded-lg text-xs font-bold shadow-xs cursor-pointer
                    ${timerActive ? 'bg-zinc-700 text-white' : 'bg-green-500 text-white'}`}
                >
                  {timerActive ? 'Pause' : 'Start'}
                </button>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="flex justify-between items-center border-t border-orange-50 dark:border-zinc-850 pt-4 max-w-3xl mx-auto w-full">
            <button
              onClick={handlePrevStep}
              disabled={currentStep === 0}
              className="flex items-center gap-1 px-5 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 text-xs font-bold disabled:opacity-30 cursor-pointer"
            >
              <FiArrowLeft /> Previous
            </button>

            <button
              onClick={handleNextStep}
              className="flex items-center gap-1.5 px-6 py-3 rounded-xl bg-orange-500 text-white text-xs font-bold shadow-lg shadow-orange-500/10 cursor-pointer hover:bg-orange-600"
            >
              {currentStep === recipe.instructions.length - 1 ? 'Finish & Feast 🎉' : 'Next Step'} <FiArrowRight />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
