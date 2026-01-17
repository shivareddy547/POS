import React, { useState } from 'react';
import SidebarMenuItem from './SidebarMenuItem';
import {
  FaTachometerAlt,
  FaShoppingCart,
  FaClipboardList,
  FaHistory,
  FaUtensils,
  FaTable,
  FaCalendarAlt,
  FaListAlt,
  FaCog
} from 'react-icons/fa';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactElement;
  subItems: SubItem[];
}

interface SubItem {
  id: string;
  label: string;
  description: string;
}

const PosSidebar: React.FC<{
  activeSection: string;
  onSectionChange: (section: string) => void;
}> = ({ activeSection, onSectionChange }) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    'order-management': false,
    'table-management': true // Expanded by default for table management
  });

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <FaTachometerAlt />,
      subItems: []
    },
    {
      id: 'order-management',
      label: 'Order Management',
      icon: <FaShoppingCart />,
      subItems: [
        { id: 'take-new-order', label: 'Take New Order', description: 'Create new orders' },
        { id: 'active-orders', label: 'Active Orders', description: 'View and manage active orders' },
        { id: 'order-history', label: 'Order History', description: 'View past orders' }
      ]
    },
    {
      id: 'menu-management',
      label: 'Menu Management',
      icon: <FaUtensils />,
      subItems: []
    },
    {
      id: 'table-management',
      label: 'Table Management',
      icon: <FaTable />,
      subItems: [
        { id: 'floor-plan', label: 'Floor Plan', description: 'Design and view floor layout' },
        { id: 'reservations', label: 'Reservations', description: 'Manage reservations and calendar' },
        { id: 'waitlist', label: 'Waitlist', description: 'Manage waitlist and queue' },
        { id: 'settings', label: 'Settings', description: 'Table management settings' }
      ]
    }
  ];

  const handleItemClick = (itemId: string) => {
    const item = menuItems.find(m => m.id === itemId);
    if (item && item.subItems.length > 0) {
      setExpandedItems(prev => ({
        ...prev,
        [itemId]: !prev[itemId]
      }));
    } else {
      onSectionChange(itemId);
    }
  };

  const handleSubItemClick = (mainItemId: string, subItemId: string) => {
    onSectionChange(`${mainItemId}-${subItemId}`);
  };

  return (
    <div className="p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-800">POS System</h1>
        <p className="text-sm text-gray-500">Restaurant Management</p>
      </div>
      
      <nav>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <SidebarMenuItem
              key={item.id}
              item={item}
              isExpanded={expandedItems[item.id] || false}
              activeSection={activeSection}
              onClick={() => handleItemClick(item.id)}
              onSubItemClick={handleSubItemClick}
            />
          ))}
        </ul>
      </nav>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="text-xs text-gray-500 mb-2">Current Status</div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
          <span className="text-sm text-gray-700">System Online</span>
        </div>
      </div>
    </div>
  );
};

export default PosSidebar;
