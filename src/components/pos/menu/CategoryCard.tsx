import React from 'react';
import { FaBars, FaEdit, FaUtensils } from 'react-icons/fa';
import { Category } from './CategoryManagement';

interface CategoryCardProps {
  category: Category;
  index: number;
  onEdit: (category: Category) => void;
  onToggle: (categoryId: string) => void;
  onReorder: (sourceIndex: number, destinationIndex: number) => void;
  totalCategories: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  index,
  onEdit,
  onToggle,
  onReorder,
  totalCategories
}) => {
  const getTypeColor = (type: string) => {
    const colors = {
      'breakfast': 'bg-orange-100 text-orange-800',
      'lunch': 'bg-green-100 text-green-800',
      'dinner': 'bg-purple-100 text-purple-800',
      'all-day': 'bg-blue-100 text-blue-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      'breakfast': '☀️',
      'lunch': '🌞',
      'dinner': '🌙',
      'all-day': '🕒'
    };
    return icons[type as keyof typeof icons] || '📋';
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getTypeIcon(category.type)}</span>
          <h3 className="font-semibold text-gray-800">{category.name}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(category)}
            className="text-gray-400 hover:text-blue-600 transition-colors"
            title="Edit category"
          >
            <FaEdit size={16} />
          </button>
          <div
            className="text-gray-400 hover:text-gray-600 cursor-move"
            title="Drag to reorder"
          >
            <FaBars size={14} />
          </div>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-3">{category.description}</p>

      <div className="flex items-center justify-between mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(category.type)}`}>
          {category.type.replace('-', ' ')}
        </span>
        <span className="text-gray-500 text-sm flex items-center">
          <FaUtensils size={12} className="mr-1" />
          {category.itemCount} items
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className={`text-sm ${category.isEnabled ? 'text-green-600' : 'text-red-600'}`}>
          {category.isEnabled ? 'Enabled' : 'Disabled'}
        </span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={category.isEnabled}
            onChange={() => onToggle(category.id)}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      </div>
    </div>
  );
};

export default CategoryCard;
