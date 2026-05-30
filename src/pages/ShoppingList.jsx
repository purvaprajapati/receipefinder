import { useState, useMemo } from 'react';
import { useShoppingList } from '../context/ShoppingListContext';
import { 
  FiShoppingCart, FiPlus, FiTrash2, FiDownload, 
  FiCheckCircle, FiMinusCircle, FiPlusCircle, FiList, FiCheckSquare, FiSquare
} from 'react-icons/fi';

export default function ShoppingList() {
  const { 
    list, addManualItem, toggleItemChecked, updateItemQuantity, 
    deleteItem, clearCheckedItems, clearList, exportListAsText 
  } = useShoppingList();

  // Custom Item state
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('pcs');
  const [category, setCategory] = useState('Pantry');

  const categories = ['Produce', 'Dairy', 'Meat & Seafood', 'Spices & Oils', 'Pantry'];
  const units = ['pcs', 'g', 'kg', 'cup', 'cups', 'tbsp', 'tsp', 'ml', 'can', 'cloves', 'pinch'];

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addManualItem(name.trim(), quantity, unit, category);
    setName('');
    setQuantity(1);
    setUnit('pcs');
  };

  // Group items by category
  const groupedItems = useMemo(() => {
    const groups = {};
    categories.forEach(cat => {
      groups[cat] = [];
    });
    
    list.forEach(item => {
      const cat = item.category || 'Pantry';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(item);
    });

    return groups;
  }, [list]);

  // Statistics
  const stats = useMemo(() => {
    const total = list.length;
    const bought = list.filter(item => item.checked).length;
    const progress = total > 0 ? Math.round((bought / total) * 100) : 0;
    return { total, bought, progress };
  }, [list]);

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none margin-none">
            Smart Grocery List
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1.5">
            Compile ingredients from scheduled meal plans, combine quantities, and cross off items at the store.
          </p>
        </div>

        <div className="flex gap-2.5 shrink-0 self-start">
          <button
            onClick={exportListAsText}
            className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/10 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <FiDownload /> Export Checklist (.TXT)
          </button>
          <button
            onClick={clearCheckedItems}
            className="px-4 py-2 border border-gray-200 hover:bg-orange-50 dark:border-zinc-800 dark:hover:bg-zinc-850 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Clear Bought
          </button>
          <button
            onClick={clearList}
            className="px-3.5 py-2 border border-red-200 text-red-500 hover:bg-red-50 dark:border-red-900/35 dark:hover:bg-red-950/20 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            title="Clear All List"
          >
            Clear All
          </button>
        </div>
      </section>

      {/* Progress metrics */}
      {list.length > 0 && (
        <section className="bg-white border border-orange-100/50 p-4 sm:p-5 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/40 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center text-lg shrink-0">
            <FiShoppingCart />
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex justify-between items-center text-xs font-bold">
              <span>Shopping Progress</span>
              <span>{stats.bought} of {stats.total} items bought ({stats.progress}%)</span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden dark:bg-zinc-800">
              <div 
                className="bg-orange-500 h-full transition-all duration-300"
                style={{ width: `${stats.progress}%` }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Grid: Form manual inputs + Grouped shopping list items */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Form to Add Custom Item */}
        <aside className="w-full lg:w-72 bg-white dark:bg-zinc-900 border border-orange-100/50 dark:border-zinc-800/40 p-6 rounded-3xl space-y-4 shrink-0 shadow-sm">
          <h3 className="font-bold text-sm uppercase tracking-wider border-b border-orange-50 dark:border-zinc-800 pb-3 text-gray-800 dark:text-white">
            ➕ Add Manual Item
          </h3>
          
          <form onSubmit={handleAddItem} className="space-y-4">
            {/* Item Name */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Ingredient Name</label>
              <input
                type="text"
                placeholder="e.g. Sweet Potatoes"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
                required
              />
            </div>

            {/* Qty & Unit */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Quantity</label>
                <input
                  type="number"
                  min="0.1"
                  step="any"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
                  required
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Unit</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {units.map(u => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category selection */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Grocery Aisle</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/10 cursor-pointer"
            >
              Add To List
            </button>
          </form>
        </aside>

        {/* Grouped Shopping Items Display */}
        <section className="flex-1 space-y-6 w-full">
          {list.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 border border-orange-100/50 dark:border-zinc-800/40 rounded-3xl p-12 text-center space-y-4 max-w-xl mx-auto shadow-xs">
              <span className="text-5xl">🛒</span>
              <h3 className="text-lg font-bold">Shopping List is Empty</h3>
              <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                Add ingredients dynamically from any recipe detail page, or generate a meal plan week to consolidate your ingredients here.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {categories.map((cat) => {
                const items = groupedItems[cat] || [];
                if (items.length === 0) return null;

                return (
                  <div 
                    key={cat}
                    className="bg-white border border-orange-100/50 rounded-2xl p-5 dark:bg-zinc-900 dark:border-zinc-800/40 shadow-sm space-y-3.5"
                  >
                    <h3 className="font-bold text-xs uppercase tracking-widest text-orange-500 border-b border-orange-50 dark:border-zinc-800 pb-2">
                      {cat}
                    </h3>
                    
                    <div className="divide-y divide-orange-50/50 dark:divide-zinc-850">
                      {items.map((item) => (
                        <div 
                          key={item.id}
                          className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <button
                              onClick={() => toggleItemChecked(item.id)}
                              className="text-lg text-gray-400 hover:text-orange-500 shrink-0 cursor-pointer"
                            >
                              {item.checked ? (
                                <FiCheckSquare className="text-orange-500" />
                              ) : (
                                <FiSquare />
                              )}
                            </button>
                            <div className="min-w-0">
                              <span 
                                className={`text-xs font-semibold truncate leading-tight
                                  ${item.checked 
                                    ? 'text-gray-400 line-through decoration-gray-450/40 dark:text-zinc-550' 
                                    : 'text-gray-800 dark:text-zinc-200'}`}
                              >
                                {item.name}
                              </span>
                              {item.recipes && item.recipes.length > 0 && (
                                <p className="text-[9px] text-gray-450 truncate mt-0.5">
                                  ({item.recipes.join(', ')})
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 ml-4">
                            {/* Qty edit buttons */}
                            <div className="flex items-center gap-1.5 bg-orange-50/50 dark:bg-zinc-950/20 px-2 py-0.5 rounded-lg border border-orange-100/20">
                              <button
                                onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                className="text-[10px] text-gray-400 hover:text-orange-500 cursor-pointer"
                              >
                                <FiMinusCircle />
                              </button>
                              <span className="text-[11px] font-bold font-mono min-w-[28px] text-center text-orange-600">
                                {item.quantity} {item.unit}
                              </span>
                              <button
                                onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                className="text-[10px] text-gray-400 hover:text-orange-500 cursor-pointer"
                              >
                                <FiPlusCircle />
                              </button>
                            </div>

                            {/* Delete */}
                            <button
                              onClick={() => deleteItem(item.id)}
                              className="p-1 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                            >
                              <FiTrash2 className="text-xs" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

    </div>
  );
}
