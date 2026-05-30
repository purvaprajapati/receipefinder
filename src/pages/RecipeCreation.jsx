import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useToast } from '../context/ToastContext';
import { 
  FiPlus, FiTrash, FiImage, FiClock, FiActivity, FiYoutube, 
  FiChevronRight, FiCheckSquare, FiAlertCircle, FiSave 
} from 'react-icons/fi';

export default function RecipeCreation() {
  const { addCustomRecipe } = useRecipes();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Primary Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Dinner');
  const [cuisine, setCuisine] = useState('American');
  const [prepTime, setPrepTime] = useState(15);
  const [cookTime, setCookTime] = useState(15);
  const [servings, setServings] = useState(4);
  const [difficulty, setDifficulty] = useState('Easy');
  const [calories, setCalories] = useState(350);
  const [videoUrl, setVideoUrl] = useState('');
  const [image, setImage] = useState('');

  // Dynamic Array Fields
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: 'g' }]);
  const [instructions, setInstructions] = useState(['']);
  const [tips, setTips] = useState(['']);

  // Load draft on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('recipeCreationDraft');
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        setTitle(draft.title || '');
        setCategory(draft.category || 'Dinner');
        setCuisine(draft.cuisine || 'American');
        setPrepTime(draft.prepTime || 15);
        setCookTime(draft.cookTime || 15);
        setServings(draft.servings || 4);
        setDifficulty(draft.difficulty || 'Easy');
        setCalories(draft.calories || 350);
        setVideoUrl(draft.videoUrl || '');
        setImage(draft.image || '');
        setIngredients(draft.ingredients || [{ name: '', quantity: '', unit: 'g' }]);
        setInstructions(draft.instructions || ['']);
        setTips(draft.tips || ['']);
        showToast('Restored draft recipe', 'info');
      } catch (e) {
        console.warn('Failed to restore draft', e);
      }
    }
  }, []);

  // Autosave Draft
  useEffect(() => {
    const draft = {
      title, category, cuisine, prepTime, cookTime, servings, 
      difficulty, calories, videoUrl, image, ingredients, instructions, tips
    };
    localStorage.setItem('recipeCreationDraft', JSON.stringify(draft));
  }, [title, category, cuisine, prepTime, cookTime, servings, difficulty, calories, videoUrl, image, ingredients, instructions, tips]);

  // Image Upload base64 preview
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        showToast('Image uploaded successfully!', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  // Dynamic Ingredients operations
  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: '', quantity: '', unit: 'g' }]);
  };

  const handleRemoveIngredient = (index) => {
    if (ingredients.length === 1) return;
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleIngredientChange = (index, field, value) => {
    const updated = ingredients.map((ing, i) => {
      if (i === index) {
        return { ...ing, [field]: value };
      }
      return ing;
    });
    setIngredients(updated);
  };

  // Dynamic Instructions operations
  const handleAddInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const handleRemoveInstruction = (index) => {
    if (instructions.length === 1) return;
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const handleInstructionChange = (index, value) => {
    setInstructions(instructions.map((step, i) => (i === index ? value : step)));
  };

  // Tips operations
  const handleAddTip = () => {
    setTips([...tips, '']);
  };

  const handleRemoveTip = (index) => {
    setTips(tips.filter((_, i) => i !== index));
  };

  const handleTipChange = (index, value) => {
    setTips(tips.map((tip, i) => (i === index ? value : tip)));
  };

  const handleSaveDraftManually = () => {
    showToast('Draft recipe saved manually!', 'success');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validations
    if (!title.trim()) {
      showToast('Please enter a recipe title', 'error');
      return;
    }

    const cleanIngredients = ingredients.filter(ing => ing.name.trim() && ing.quantity);
    if (cleanIngredients.length === 0) {
      showToast('Please add at least one valid ingredient', 'error');
      return;
    }

    const cleanInstructions = instructions.filter(step => step.trim());
    if (cleanInstructions.length === 0) {
      showToast('Please add at least one recipe step', 'error');
      return;
    }

    const newRecipe = {
      title: title.trim(),
      category,
      cuisine,
      prepTime: Number(prepTime),
      cookTime: Number(cookTime),
      servings: Number(servings),
      difficulty,
      calories: Number(calories),
      videoUrl: videoUrl.trim() || 'https://www.youtube.com/embed/5a0U7e54F2E',
      image: image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80',
      ingredients: cleanIngredients.map(ing => ({
        name: ing.name.trim(),
        quantity: Number(ing.quantity),
        unit: ing.unit
      })),
      instructions: cleanInstructions,
      tips: tips.filter(t => t.trim()),
      authorName: 'You (Chef)'
    };

    const newId = addCustomRecipe(newRecipe);
    
    // Clear Draft
    localStorage.removeItem('recipeCreationDraft');
    
    navigate(`/recipe/${newId}`);
  };

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks'];
  const cuisines = ['Indian', 'Italian', 'Chinese', 'Mexican', 'American', 'French', 'Mediterranean'];
  const units = ['g', 'kg', 'cup', 'cups', 'tbsp', 'tsp', 'ml', 'can', 'cloves', 'pcs', 'pinch'];

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Header Row */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none margin-none">
            Create Custom Recipe
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1.5">
            Share your culinary craft with the world. Upload pictures, ingredients, and dynamic directions.
          </p>
        </div>

        <button
          onClick={handleSaveDraftManually}
          className="px-4 py-2 border border-gray-200 hover:bg-orange-50 dark:border-zinc-800 dark:hover:bg-zinc-850 rounded-xl text-xs font-bold transition-colors cursor-pointer self-start flex items-center gap-1.5"
        >
          <FiSave /> Save Draft
        </button>
      </section>

      {/* Main Submission Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Side: Thumbnail Preview + Base Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-5">
            <h3 className="font-bold text-sm uppercase tracking-wider border-b border-orange-50 dark:border-zinc-800 pb-2 text-gray-800 dark:text-white">
              🖼️ Recipe Cover
            </h3>
            
            {/* Image Preview Block */}
            <div className="aspect-video rounded-2xl border-2 border-dashed border-gray-200 hover:border-orange-350 overflow-hidden flex flex-col items-center justify-center text-gray-400 relative dark:border-zinc-800 dark:hover:border-zinc-700">
              {image ? (
                <>
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImage('')}
                    className="absolute bottom-3 right-3 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-[10px] font-bold shadow-md cursor-pointer"
                  >
                    Remove
                  </button>
                </>
              ) : (
                <label className="flex flex-col items-center justify-center p-6 text-center cursor-pointer w-full h-full">
                  <FiImage className="text-3xl mb-2 text-gray-300" />
                  <span className="text-[11px] font-bold text-orange-500">Upload Image File</span>
                  <span className="text-[9px] text-gray-400 mt-1">PNG, JPG up to 5MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Quick URL upload input as fallback */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Or Paste Image URL</label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
              />
            </div>
          </div>

          {/* Base specs cards */}
          <div className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider border-b border-orange-50 dark:border-zinc-800 pb-2 text-gray-800 dark:text-white">
              ⚙️ Recipe Configuration
            </h3>

            {/* Prep & Cook Time */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1"><FiClock /> Prep (Min)</label>
                <input
                  type="number"
                  min="0"
                  value={prepTime}
                  onChange={(e) => setPrepTime(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1"><FiClock /> Cook (Min)</label>
                <input
                  type="number"
                  min="0"
                  value={cookTime}
                  onChange={(e) => setCookTime(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"
                  required
                />
              </div>
            </div>

            {/* Servings & Calories */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400">Servings</label>
                <input
                  type="number"
                  min="1"
                  value={servings}
                  onChange={(e) => setServings(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1"><FiActivity /> Calories</label>
                <input
                  type="number"
                  min="0"
                  value={calories}
                  onChange={(e) => setCalories(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"
                  required
                />
              </div>
            </div>

            {/* Difficulty & Video */}
            <div className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400">Difficulty Rating</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-1"><FiYoutube /> Video Embed URL</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/embed/..."
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Title + Ingredients + Steps */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-orange-100/50 p-6 rounded-3xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-6">
            
            {/* Title & Classification */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400">Recipe Title</label>
                <input
                  type="text"
                  placeholder="e.g. Grandma's Famous Lasagna"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white font-semibold text-sm focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 text-gray-800 dark:text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-gray-400 font-semibold">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white font-medium text-xs focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cuisine type */}
            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-bold uppercase text-gray-400">Cuisine Origin</label>
              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="w-full max-w-xs px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
              >
                {cuisines.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Ingredients Fields array */}
            <div className="space-y-3.5 pt-3 border-t border-orange-50 dark:border-zinc-850">
              <div className="flex justify-between items-center">
                <h3 className="font-extrabold text-sm text-gray-800 dark:text-white">🥕 Ingredients List</h3>
                <button
                  type="button"
                  onClick={handleAddIngredient}
                  className="px-3 py-1.5 bg-orange-50/50 text-orange-500 rounded-lg text-xs font-bold hover:bg-orange-100/50 cursor-pointer transition-colors"
                >
                  + Add Ingredient
                </button>
              </div>

              <div className="space-y-3 text-xs">
                {ingredients.map((ing, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="e.g. Flour"
                      value={ing.name}
                      onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"
                      required
                    />
                    
                    <input
                      type="number"
                      placeholder="Qty"
                      min="0.1"
                      step="any"
                      value={ing.quantity}
                      onChange={(e) => handleIngredientChange(idx, 'quantity', e.target.value)}
                      className="w-20 px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"
                      required
                    />

                    <select
                      value={ing.unit}
                      onChange={(e) => handleIngredientChange(idx, 'unit', e.target.value)}
                      className="w-20 px-3 py-2 rounded-xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                    >
                      {units.map(u => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>

                    <button
                      type="button"
                      disabled={ingredients.length === 1}
                      onClick={() => handleRemoveIngredient(idx)}
                      className="p-2 text-gray-400 hover:text-red-500 cursor-pointer disabled:opacity-30"
                    >
                      <FiTrash />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Instruction Steps array */}
            <div className="space-y-3.5 pt-4 border-t border-orange-50 dark:border-zinc-850">
              <div className="flex justify-between items-center">
                <h3 className="font-extrabold text-sm text-gray-800 dark:text-white">🍳 Preparation Steps</h3>
                <button
                  type="button"
                  onClick={handleAddInstruction}
                  className="px-3 py-1.5 bg-orange-50/50 text-orange-500 rounded-lg text-xs font-bold hover:bg-orange-100/50 cursor-pointer transition-colors"
                >
                  + Add Step
                </button>
              </div>

              <div className="space-y-3 text-xs">
                {instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-2 items-start">
                    <span className="w-6 h-6 rounded-lg bg-orange-50 text-orange-500 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-2">
                      {idx + 1}
                    </span>
                    
                    <textarea
                      placeholder={`e.g. Boil water in a large pot and cook pasta...`}
                      value={step}
                      onChange={(e) => handleInstructionChange(idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900 focus:outline-none"
                      rows={2}
                      required
                    />

                    <button
                      type="button"
                      disabled={instructions.length === 1}
                      onClick={() => handleRemoveInstruction(idx)}
                      className="p-2 text-gray-400 hover:text-red-500 mt-2 cursor-pointer disabled:opacity-30"
                    >
                      <FiTrash />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips Section */}
            <div className="space-y-3.5 pt-4 border-t border-orange-50 dark:border-zinc-850">
              <div className="flex justify-between items-center">
                <h3 className="font-extrabold text-sm text-gray-800 dark:text-white">💡 Tips & Chef Notes (Optional)</h3>
                <button
                  type="button"
                  onClick={handleAddTip}
                  className="px-3 py-1.5 bg-orange-50/50 text-orange-500 rounded-lg text-xs font-bold hover:bg-orange-100/50 cursor-pointer transition-colors"
                >
                  + Add Tip
                </button>
              </div>

              <div className="space-y-3 text-xs">
                {tips.map((tip, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="e.g. Grate fresh parmesan instead of pre-packaged..."
                      value={tip}
                      onChange={(e) => handleTipChange(idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"
                    />

                    <button
                      type="button"
                      onClick={() => handleRemoveTip(idx)}
                      className="p-2 text-gray-400 hover:text-red-500 cursor-pointer"
                    >
                      <FiTrash />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-orange-50 dark:border-zinc-850">
              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-orange-500 text-white font-extrabold text-xs hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/25 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <FiCheckSquare className="text-sm" /> PUBLISH RECIPE TO COMMUNITY
              </button>
            </div>

          </div>
        </div>

      </form>

    </div>
  );
}
