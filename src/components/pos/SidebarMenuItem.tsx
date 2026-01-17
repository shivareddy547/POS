import React from 'react';
import { FaChevronRight, FaChevronDown } from 'react-icons/fa';

interface SubItem {
  id: string;
  label: string;
  description: string;
}

interface SidebarMenuItemProps {
  item: {
    id: string;
    label: string;
    icon: React.ReactElement;
    subItems: SubItem[];
  };
  isExpanded: boolean;
  activeSection: string;
  onClick: () => void;
  onSubItemClick: (mainItemId: string, subItemId: string) => void;
}

const SidebarMenuItem: React.FC<SidebarMenuItemProps> = ({
  item,
  isExpanded,
  activeSection,
  onClick,
  onSubItemClick
}) => {
  const isActive = activeSection === item.id || activeSection.startsWith(`${item.id}-`);
  
  return (
    <li className="mb-1">
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
          isActive
            ? 'bg-blue-50 text-blue-600'
            : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        <div className="flex items-center">
          <span className="text-lg mr-3">{item.icon}</span>
          <span className="font-medium">{item.label}</span>
        </div>
        {item.subItems.length > 0 && (
          <span className="text-gray-400">
            {isExpanded ? <FaChevronDown /> : <FaChevronRight />}
          </span>
        )}
      </button>
      
      {isExpanded && item.subItems.length > 0 && (
        <ul className="mt-1 ml-8 space-y-1">
          {item.subItems.map((subItem) => {
            const subItemActive = activeSection === `${item.id}-${subItem.id}`;
            return (
              <li key={subItem.id}>
                <button
                  onClick={() => onSubItemClick(item.id, subItem.id)}
                  className={`w-full text-left p-2 rounded transition-colors ${
                    subItemActive
                      ? 'bg-blue-100 text-blue-700 border-l-2 border-blue-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-medium">{subItem.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{subItem.description}</div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
};

export default SidebarMenuItem;
