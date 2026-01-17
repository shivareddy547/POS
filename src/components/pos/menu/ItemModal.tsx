import React, { useState, useEffect } from 'react';
import { MenuItem, Variant, Addon } from './ItemManagement';
import VariantsSection from './VariantsSection';
import AddonsSection from './AddonsSection';

// Define Category interface locally since it's not exported from ItemManagement
interface Category {
  id: string;
  name: string;
  isEnabled: boolean;
}

interface ItemModalProps {
  item: MenuItem | null;
  categories: Category[];
  onSave: (itemData: Omit<MenuItem, 'id'>) => void;
  onClose: () => void;
}

const ItemModal: React.FC<ItemModalProps> = ({ item, categories, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '/api/placeholder/200/200',
    dineInPrice: 0,
    onlinePrice: 0,
    deliveryPrice: 0,
    isVegetarian: true,
    hasGst: true,
    isAvailable: true,
    categoryId: '',
    variants: [] as Variant[],
    addons: [] as Addon[]
  });

  const [activeSection, setActiveSection] = useState<'basic' | 'variants' | 'addons'>('basic');

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        description: item.description,
        image: item.image,
        dineInPrice: item.dineInPrice,
        onlinePrice: item.onlinePrice,
        deliveryPrice: item.deliveryPrice,
        isVegetarian: item.isVegetarian,
        hasGst: item.hasGst,
        isAvailable: item.isAvailable,
        categoryId: item.categoryId,
        variants: item.variants,
        addons: item.addons
      });
    } else if (categories.length > 0) {
      setFormData(prev => ({
        ...prev,
        categoryId: categories[0].id
      }));
    }
  }, [item, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: string, value: string | number | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleVariantsChange = (variants: Variant[]) => {
    setFormData(prev => ({ ...prev, variants }));
  };

  const handleAddonsChange = (addons: Addon[]) => {
    setFormData(prev => ({ ...prev, addons }));
  };

  const sections = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'variants', label: 'Variants' },
    { id: 'addons', label: 'Add-ons' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold">
            {item ? 'Edit Menu Item' : 'Add New Menu Item'}
          </h2>
        </div>

        {/* Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeSection === section.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {activeSection === 'basic' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Item Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter item name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      placeholder="Describe this item"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category *
                    </label>
                    <select
                      value={formData.categoryId}
                      onChange={(e) => handleChange('categoryId', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select a category</option>
                      {categories.filter(cat => cat.isEnabled).map(category => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Pricing & Options */}
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Dine-in Price *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.01"
                        value={formData.dineInPrice}
                        onChange={(e) => handleChange('dineInPrice', parseFloat(e.target.value))}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Online Price *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.01"
                        value={formData.onlinePrice}
                        onChange={(e) => handleChange('onlinePrice', parseFloat(e.target.value))}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Delivery Price *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.01"
                        value={formData.deliveryPrice}
                        onChange={(e) => handleChange('deliveryPrice', parseFloat(e.target.value))}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="isVegetarian"
                        checked={formData.isVegetarian}
                        onChange={(e) => handleChange('isVegetarian', e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="isVegetarian" className="ml-2 text-sm text-gray-700">
                        Vegetarian Item
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="hasGst"
                        checked={formData.hasGst}
                        onChange={(e) => handleChange('hasGst', e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="hasGst" className="ml-2 text-sm text-gray-700">
                        Include GST/Tax
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="isAvailable"
                        checked={formData.isAvailable}
                        onChange={(e) => handleChange('isAvailable', e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="isAvailable" className="ml-2 text-sm text-gray-700">
                        Available for Order
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'variants' && (
              <VariantsSection
                variants={formData.variants}
                onChange={handleVariantsChange}
              />
            )}

            {activeSection === 'addons' && (
              <AddonsSection
                addons={formData.addons}
                onChange={handleAddonsChange}
              />
            )}

            {/* Navigation & Submit */}
            <div className="flex justify-between items-center pt-6 border-t border-gray-200">
              <div className="flex space-x-3">
                {sections.map((section, index) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id as any)}
                    className={`px-4 py-2 rounded-lg border ${
                      activeSection === section.id
                        ? 'border-blue-500 text-blue-600 bg-blue-50'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {item ? 'Update' : 'Create'} Item
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ItemModal;
