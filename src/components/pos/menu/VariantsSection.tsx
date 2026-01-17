import React from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { Variant } from './ItemManagement';

interface VariantsSectionProps {
  variants: Variant[];
  onChange: (variants: Variant[]) => void;
}

const VariantsSection: React.FC<VariantsSectionProps> = ({ variants, onChange }) => {
  const addVariant = () => {
    const newVariant: Variant = {
      id: Date.now().toString(),
      name: '',
      price: 0
    };
    onChange([...variants, newVariant]);
  };

  const updateVariant = (id: string, field: string, value: string | number) => {
    onChange(variants.map(variant =>
      variant.id === id ? { ...variant, [field]: value } : variant
    ));
  };

  const removeVariant = (id: string) => {
    onChange(variants.filter(variant => variant.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Size Variants</h3>
        <button
          type="button"
          onClick={addVariant}
          className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <FaPlus size={12} />
          <span>Add Variant</span>
        </button>
      </div>

      {variants.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No variants added. Click "Add Variant" to create size options.
        </div>
      ) : (
        <div className="space-y-3">
          {variants.map((variant, index) => (
            <div key={variant.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-1 grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={variant.name}
                    onChange={(e) => updateVariant(variant.id, 'name', e.target.value)}
                    placeholder="e.g., Small, Medium, Large"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={variant.price}
                    onChange={(e) => updateVariant(variant.id, 'price', parseFloat(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeVariant(variant.id)}
                className="text-red-600 hover:text-red-800 p-2 transition-colors"
                title="Remove variant"
              >
                <FaTrash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="text-xs text-gray-500 mt-4">
        💡 Tip: Common variants include Small, Medium, Large, or Regular, Family Size.
      </div>
    </div>
  );
};

export default VariantsSection;
