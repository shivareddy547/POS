import React, { useState } from 'react';
import { FaPlus, FaTrash, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { Addon, AddonOption } from './ItemManagement';

interface AddonsSectionProps {
  addons: Addon[];
  onChange: (addons: Addon[]) => void;
}

const AddonsSection: React.FC<AddonsSectionProps> = ({ addons, onChange }) => {
  const [expandedAddons, setExpandedAddons] = useState<Set<string>>(new Set());

  const addAddon = () => {
    const newAddon: Addon = {
      id: Date.now().toString(),
      name: '',
      price: 0,
      type: 'checkbox',
      options: []
    };
    onChange([...addons, newAddon]);
  };

  const updateAddon = (id: string, field: string, value: string | number) => {
    onChange(addons.map(addon =>
      addon.id === id ? { ...addon, [field]: value } : addon
    ));
  };

  const removeAddon = (id: string) => {
    onChange(addons.filter(addon => addon.id !== id));
    setExpandedAddons(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const toggleAddonExpansion = (id: string) => {
    setExpandedAddons(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const addOption = (addonId: string) => {
    const newOption: AddonOption = {
      id: Date.now().toString(),
      name: '',
      price: 0
    };
    onChange(addons.map(addon =>
      addon.id === addonId 
        ? { ...addon, options: [...addon.options, newOption] }
        : addon
    ));
  };

  const updateOption = (addonId: string, optionId: string, field: string, value: string | number) => {
    onChange(addons.map(addon =>
      addon.id === addonId
        ? {
            ...addon,
            options: addon.options.map(option =>
              option.id === optionId ? { ...option, [field]: value } : option
            )
          }
        : addon
    ));
  };

  const removeOption = (addonId: string, optionId: string) => {
    onChange(addons.map(addon =>
      addon.id === addonId
        ? { ...addon, options: addon.options.filter(opt => opt.id !== optionId) }
        : addon
    ));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Add-ons & Extras</h3>
        <button
          type="button"
          onClick={addAddon}
          className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <FaPlus size={12} />
          <span>Add Add-on Group</span>
        </button>
      </div>

      {addons.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No add-ons added. Create groups for toppings, sauces, or extras.
        </div>
      ) : (
        <div className="space-y-3">
          {addons.map((addon) => {
            const isExpanded = expandedAddons.has(addon.id);
            
            return (
              <div key={addon.id} className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Addon Header */}
                <div className="bg-gray-50 p-4 flex justify-between items-center">
                  <div className="flex-1 grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
                      <input
                        type="text"
                        value={addon.name}
                        onChange={(e) => updateAddon(addon.id, 'name', e.target.value)}
                        placeholder="e.g., Extra Toppings, Sauces"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Selection Type</label>
                      <select
                        value={addon.type}
                        onChange={(e) => updateAddon(addon.id, 'type', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="checkbox">Multiple (Checkbox)</option>
                        <option value="radio">Single (Radio)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Max Selections {addon.type === 'checkbox' && '(0 = unlimited)'}
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={addon.maxSelection || 0}
                        onChange={(e) => updateAddon(addon.id, 'maxSelection', parseInt(e.target.value))}
                        disabled={addon.type === 'radio'}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      type="button"
                      onClick={() => toggleAddonExpansion(addon.id)}
                      className="text-gray-600 hover:text-gray-800 p-2 transition-colors"
                      title={isExpanded ? 'Collapse' : 'Expand'}
                    >
                      {isExpanded ? <FaChevronUp size={16} /> : <FaChevronDown size={16} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAddon(addon.id)}
                      className="text-red-600 hover:text-red-800 p-2 transition-colors"
                      title="Remove add-on group"
                    >
                      <FaTrash size={16} />
                    </button>
                  </div>
                </div>

                {/* Addon Options */}
                {isExpanded && (
                  <div className="p-4 bg-white">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium text-gray-800">Options</h4>
                      <button
                        type="button"
                        onClick={() => addOption(addon.id)}
                        className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                      >
                        <FaPlus size={10} />
                        <span>Add Option</span>
                      </button>
                    </div>

                    {addon.options.length === 0 ? (
                      <div className="text-center py-3 text-gray-500 text-sm">
                        No options added. Add choices like "Extra Cheese", "Spicy", etc.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {addon.options.map((option) => (
                          <div key={option.id} className="flex items-center space-x-3">
                            <div className="flex-1 grid grid-cols-2 gap-3">
                              <input
                                type="text"
                                value={option.name}
                                onChange={(e) => updateOption(addon.id, option.id, 'name', e.target.value)}
                                placeholder="Option name"
                                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={option.price}
                                onChange={(e) => updateOption(addon.id, option.id, 'price', parseFloat(e.target.value))}
                                placeholder="Price"
                                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => removeOption(addon.id, option.id)}
                              className="text-red-600 hover:text-red-800 p-2 transition-colors"
                              title="Remove option"
                            >
                              <FaTrash size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="text-xs text-gray-500 mt-4">
        💡 Tip: Use checkbox type for multiple selections (toppings) and radio for single choices (sauce selection).
      </div>
    </div>
  );
};

export default AddonsSection;
