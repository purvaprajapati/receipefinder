import { createContext, useState, useEffect, useContext } from 'react';
import { useToast } from './ToastContext';

const ShoppingListContext = createContext();

// Helper to categorize ingredients based on keyword matches
const getIngredientCategory = (name = '') => {
  const n = name.toLowerCase();
  if (n.includes('spinach') || n.includes('avocado') || n.includes('onion') || n.includes('tomato') || n.includes('cilantro') || n.includes('ginger') || n.includes('garlic') || n.includes('lemon') || n.includes('lime') || n.includes('berry') || n.includes('fruit') || n.includes('lettuce') || n.includes('mushroom')) {
    return 'Produce';
  }
  if (n.includes('chicken') || n.includes('beef') || n.includes('pork') || n.includes('shrimp') || n.includes('meat') || n.includes('fish') || n.includes('bacon')) {
    return 'Meat & Seafood';
  }
  if (n.includes('cream') || n.includes('butter') || n.includes('cheese') || n.includes('yogurt') || n.includes('milk') || n.includes('parmesan')) {
    return 'Dairy';
  }
  if (n.includes('masala') || n.includes('powder') || n.includes('oil') || n.includes('sauce') || n.includes('chili') || n.includes('salt') || n.includes('pepper') || n.includes('spice') || n.includes('cumin') || n.includes('fenugreek') || n.includes('vinegar')) {
    return 'Spices & Oils';
  }
  return 'Pantry'; // Fallback
};

export function ShoppingListProvider({ children }) {
  const { showToast } = useToast();
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem('shoppingList');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('shoppingList', JSON.stringify(list));
  }, [list]);

  // Bulk add ingredients from a single recipe, consolidated
  const addIngredientsFromRecipe = (recipe, servingsMultiplier = 1) => {
    if (!recipe || !recipe.ingredients) return;

    setList((prev) => {
      let currentList = [...prev];

      recipe.ingredients.forEach((ing) => {
        const scaledQty = Number((ing.quantity * servingsMultiplier).toFixed(1));
        
        // Try to find a matching item in the list by name AND unit (case-insensitive)
        const matchIndex = currentList.findIndex(
          (item) =>
            item.name.toLowerCase() === ing.name.toLowerCase() &&
            item.unit.toLowerCase() === ing.unit.toLowerCase() &&
            !item.checked // Only consolidate into unchecked items
        );

        if (matchIndex > -1) {
          // Combine quantities
          currentList[matchIndex] = {
            ...currentList[matchIndex],
            quantity: Number((currentList[matchIndex].quantity + scaledQty).toFixed(1)),
            recipes: Array.from(new Set([...(currentList[matchIndex].recipes || []), recipe.title]))
          };
        } else {
          // Add as new item
          currentList.push({
            id: 'ing_' + Math.random().toString(36).substr(2, 9),
            name: ing.name,
            quantity: scaledQty,
            unit: ing.unit,
            checked: false,
            category: getIngredientCategory(ing.name),
            recipes: [recipe.title]
          });
        }
      });

      return currentList;
    });

    showToast(`Ingredients for "${recipe.title}" added to list!`, 'success');
  };

  const addManualItem = (name, quantity, unit, category) => {
    if (!name.trim()) return;

    setList((prev) => [
      ...prev,
      {
        id: 'ing_' + Math.random().toString(36).substr(2, 9),
        name: name.trim(),
        quantity: Number(quantity) || 1,
        unit: unit || 'pcs',
        checked: false,
        category: category || getIngredientCategory(name),
        recipes: ['Custom Add']
      }
    ]);
    showToast(`Added ${name} to shopping list`, 'success');
  };

  const toggleItemChecked = (id) => {
    setList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const updateItemQuantity = (id, newQty) => {
    const qty = Number(newQty);
    if (qty <= 0) {
      deleteItem(id);
    } else {
      setList((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: Number(qty.toFixed(1)) } : item))
      );
    }
  };

  const deleteItem = (id) => {
    setList((prev) => prev.filter((item) => item.id !== id));
    showToast('Item removed from shopping list', 'info');
  };

  const clearCheckedItems = () => {
    setList((prev) => prev.filter((item) => !item.checked));
    showToast('Cleared purchased items', 'info');
  };

  const clearList = () => {
    setList([]);
    showToast('Shopping list cleared', 'info');
  };

  // Export list as a clean text file download
  const exportListAsText = () => {
    if (list.length === 0) {
      showToast('Shopping list is empty', 'warning');
      return;
    }

    // Group items by category
    const categories = {};
    list.forEach((item) => {
      const cat = item.category || 'Pantry';
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(item);
    });

    let content = `=========================================\n`;
    content += `        MY COOKING SHOPPING LIST         \n`;
    content += `        Generated on: ${new Date().toLocaleDateString()} \n`;
    content += `=========================================\n\n`;

    Object.keys(categories).forEach((cat) => {
      content += `[${cat.toUpperCase()}]\n`;
      categories[cat].forEach((item) => {
        const checkbox = item.checked ? '[x]' : '[ ]';
        const recipeNote = item.recipes && item.recipes.length > 0 ? `  (${item.recipes.join(', ')})` : '';
        content += `  ${checkbox} ${item.quantity} ${item.unit} - ${item.name}${recipeNote}\n`;
      });
      content += `\n`;
    });

    content += `=========================================\n`;
    content += `Enjoy your cooking! Powered by Recipe Finder.\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Shopping_List_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast('Shopping list exported as TXT!', 'success');
  };

  return (
    <ShoppingListContext.Provider
      value={{
        list,
        addIngredientsFromRecipe,
        addManualItem,
        toggleItemChecked,
        updateItemQuantity,
        deleteItem,
        clearCheckedItems,
        clearList,
        exportListAsText
      }}
    >
      {children}
    </ShoppingListContext.Provider>
  );
}

export function useShoppingList() {
  const context = useContext(ShoppingListContext);
  if (!context) {
    throw new Error('useShoppingList must be used within a ShoppingListProvider');
  }
  return context;
}
