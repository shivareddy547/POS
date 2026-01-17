import React, { useState } from 'react';
import ItemCard from './ItemCard';
import ItemModal from './ItemModal';
import { Category } from './CategoryManagement';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  dineInPrice: number;
  onlinePrice: number;
  deliveryPrice: number;
  isVegetarian: boolean;
  hasGst: boolean;
  isAvailable: boolean;
  categoryId: string;
  variants: Variant[];
  addons: Addon[];
}

export interface Variant {
  id: string;
  name: string;
  price: number;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  type: 'radio' | 'checkbox';
  maxSelection?: number;
  options: AddonOption[];
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

const ItemManagement: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>([
    {
      id: '1',
      name: 'Margherita Pizza',
      description: 'Classic pizza with tomato sauce and mozzarella',
      image: '/api/placeholder/200/200',
      dineInPrice: 12.99,
      onlinePrice: 11.99,
      deliveryPrice: 13.99,
      isVegetarian: true,
      hasGst: true,
      isAvailable: true,
      categoryId: '2',
      variants: [
        { id: '1', name: 'Small', price: 10.99 },
        { id: '2', name: 'Medium', price: 12.99 },
        { id: '3', name: 'Large', price: 15.99 }
      ],
      addons: [
        {
          id: '1',
          name: 'Extra Toppings',
          price: 0,
          type: 'checkbox',
          maxSelection: 3,
          options: [
            { id: '1', name: 'Extra Cheese', price: 1.5 },
            { id: '2', name: 'Mushrooms', price: 1.0 },
            { id: '3', name: 'Olives', price: 0.75 }
          ]
        }
      ]
    }
  ]);

  const [categories] = useState<Category[]>([
    { id: '1', name: 'Breakfast', description: '', isEnabled: true, type: 'breakfast', sortOrder: 1, itemCount: 5 },
    { id: '2', name: 'Lunch Specials', description: '', isEnabled: true, type: 'lunch', sortOrder: 2, itemCount: 8 },
    { id: '3', name: 'Dinner', description: '', isEnabled: true, type: 'dinner', sortOrder: 3, itemCount: 6 }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleAddItem = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSaveItem = (itemData: Omit<MenuItem, 'id'>) => {
    if (editingItem) {
      setItems(items.map(item => 
        item.id === editingItem.id 
          ? { ...item, ...itemData }
          : item
      ));
    } else {
      const newItem: MenuItem = {
        ...itemData,
        id: Date.now().toString()
      };
      setItems([...items, newItem]);
    }
    setIsModalOpen(false);
  };

  const handleToggleAvailability = (itemId: string) => {
    setItems(items.map(item =>
      item.id === itemId
        ? { ...item, isAvailable: !item.isAvailable }
        : item
    ));
  };

  const filteredItems = selectedCategory === 'all' 
    ? items 
    : items.filter(item => item.categoryId === selectedCategory);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Menu Items</h2>
          <p className="text-gray-600">Manage your menu items, variants, and add-ons</p>
        </div>
        <button
          onClick={handleAddItem}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add New Item
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full md:w-64 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">All Categories</option>
          {categories.filter(cat => cat.isEnabled).map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            categories={categories}
            onEdit={handleEditItem}
            onToggleAvailability={handleToggleAvailability}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No items found in this category.</p>
        </div>
      )}

      {isModalOpen && (
        <ItemModal
          item={editingItem}
          categories={categories}
          onSave={handleSaveItem}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ItemManagement;
