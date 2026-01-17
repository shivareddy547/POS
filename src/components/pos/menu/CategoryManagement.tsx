import React, { useState } from 'react';
import CategoryCard from './CategoryCard';
import CategoryModal from './CategoryModal';

export interface Category {
  id: string;
  name: string;
  description: string;
  isEnabled: boolean;
  type: 'breakfast' | 'lunch' | 'dinner' | 'all-day';
  sortOrder: number;
  itemCount: number;
}

const CategoryManagement: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Breakfast',
      description: 'Morning meals and drinks',
      isEnabled: true,
      type: 'breakfast',
      sortOrder: 1,
      itemCount: 12
    },
    {
      id: '2',
      name: 'Lunch Specials',
      description: 'Midday favorites',
      isEnabled: true,
      type: 'lunch',
      sortOrder: 2,
      itemCount: 8
    },
    {
      id: '3',
      name: 'Dinner',
      description: 'Evening specialties',
      isEnabled: false,
      type: 'dinner',
      sortOrder: 3,
      itemCount: 15
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const handleAddCategory = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleSaveCategory = (categoryData: Omit<Category, 'id' | 'itemCount'>) => {
    if (editingCategory) {
      // Update existing category
      setCategories(categories.map(cat => 
        cat.id === editingCategory.id 
          ? { ...cat, ...categoryData }
          : cat
      ));
    } else {
      // Add new category
      const newCategory: Category = {
        ...categoryData,
        id: Date.now().toString(),
        itemCount: 0
      };
      setCategories([...categories, newCategory]);
    }
    setIsModalOpen(false);
  };

  const handleToggleCategory = (categoryId: string) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId
        ? { ...cat, isEnabled: !cat.isEnabled }
        : cat
    ));
  };

  const handleReorderCategories = (sourceIndex: number, destinationIndex: number) => {
    const newCategories = [...categories];
    const [movedCategory] = newCategories.splice(sourceIndex, 1);
    newCategories.splice(destinationIndex, 0, movedCategory);
    
    // Update sort order
    const updatedCategories = newCategories.map((cat, index) => ({
      ...cat,
      sortOrder: index + 1
    }));
    
    setCategories(updatedCategories);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Categories</h2>
          <p className="text-gray-600">Manage your menu categories and their availability</p>
        </div>
        <button
          onClick={handleAddCategory}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add New Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category, index) => (
          <CategoryCard
            key={category.id}
            category={category}
            index={index}
            onEdit={handleEditCategory}
            onToggle={handleToggleCategory}
            onReorder={handleReorderCategories}
            totalCategories={categories.length}
          />
        ))}
      </div>

      {isModalOpen && (
        <CategoryModal
          category={editingCategory}
          onSave={handleSaveCategory}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default CategoryManagement;
