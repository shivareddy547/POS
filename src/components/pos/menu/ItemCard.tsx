import React from 'react';
import { FaEdit, FaRupeeSign, FaLeaf, FaDrumstickBite, FaReceipt } from 'react-icons/fa';
import { MenuItem } from './ItemManagement';

// Define Category interface locally since it's not exported from ItemManagement
interface Category {
  id: string;
  name: string;
}

interface ItemCardProps {
  item: MenuItem;
  categories: Category[];
  onEdit: (item: MenuItem) => void;
  onToggleAvailability: (itemId: string) => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, categories, onEdit, onToggleAvailability }) => {
  const category = categories.find(cat => cat.id === item.categoryId);
  
  const getVariantPriceRange = () => {
    if (item.variants.length === 0) {
      return `₹${item.dineInPrice}`;
    }
    const prices = item.variants.map(v => v.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    return minPrice === maxPrice ? `₹${minPrice}` : `₹${minPrice} - ₹${maxPrice}`;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      {/* Item Image */}
      <div className="h-40 bg-gray-200 relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 flex space-x-1">
          {item.isVegetarian ? (
            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
              <FaLeaf size={10} className="mr-1" /> Veg
            </span>
          ) : (
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
              <FaDrumstickBite size={10} className="mr-1" /> Non-Veg
            </span>
          )}
          {item.hasGst && (
            <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
              <FaReceipt size={10} className="mr-1" /> GST
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        {/* Header */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-800 text-lg">{item.name}</h3>
          <button
            onClick={() => onEdit(item)}
            className="text-gray-400 hover:text-blue-600 transition-colors"
            title="Edit item"
          >
            <FaEdit size={16} />
          </button>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3">{item.description}</p>

        {/* Category */}
        {category && (
          <span className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs mb-3">
            {category.name}
          </span>
        )}

        {/* Pricing */}
        <div className="mb-3">
          <div className="flex items-center text-green-600 font-semibold">
            <FaRupeeSign size={12} />
            <span className="ml-1">{getVariantPriceRange()}</span>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Dine-in: ₹{item.dineInPrice} | Online: ₹{item.onlinePrice} | Delivery: ₹{item.deliveryPrice}
          </div>
        </div>

        {/* Variants & Add-ons Info */}
        {(item.variants.length > 0 || item.addons.length > 0) && (
          <div className="text-xs text-gray-500 mb-3">
            {item.variants.length > 0 && (
              <span className="mr-3">
                {item.variants.length} variant{item.variants.length > 1 ? 's' : ''}
              </span>
            )}
            {item.addons.length > 0 && (
              <span>
                {item.addons.length} add-on{item.addons.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
        )}

        {/* Availability Toggle */}
        <div className="flex items-center justify-between">
          <span className={`text-sm ${item.isAvailable ? 'text-green-600' : 'text-red-600'}`}>
            {item.isAvailable ? 'Available' : 'Not Available'}
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={item.isAvailable}
              onChange={() => onToggleAvailability(item.id)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
