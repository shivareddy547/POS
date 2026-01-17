import React from 'react';

interface TableManagementSidebarProps {
  activeTab: string;
}

const TableManagementSidebar: React.FC<TableManagementSidebarProps> = ({ activeTab }) => {
  const menuItems = {
    'floor-plan': [
      { label: 'Design Layout', icon: '✏️' },
      { label: 'Add Table', icon: '➕' },
      { label: 'Edit Zones', icon: '🗺️' },
      { label: 'Save Layout', icon: '💾' },
      { label: 'Load Layout', icon: '📂' }
    ],
    'reservations': [
      { label: 'Calendar View', icon: '📅' },
      { label: 'Recurring', icon: '🔄' },
      { label: 'VIP List', icon: '⭐' },
      { label: 'No-show Tracking', icon: '🚫' },
      { label: 'Reminder Settings', icon: '🔔' }
    ],
    'waitlist': [
      { label: 'Quick Add', icon: '⚡' },
      { label: 'Queue Management', icon: '📋' },
      { label: 'Notification Log', icon: '📱' },
      { label: 'Wait Time Settings', icon: '⏰' },
      { label: 'VIP Priority', icon: '👑' }
    ],
    'table-status': [
      { label: 'Live Monitoring', icon: '👁️' },
      { label: 'Occupancy Report', icon: '📈' },
      { label: 'Turnover Analysis', icon: '🔄' },
      { label: 'Zone Capacity', icon: '📊' },
      { label: 'Alert Settings', icon: '⚠️' }
    ],
    'special-features': [
      { label: 'Customer History', icon: '📖' },
      { label: 'Staff Assignments', icon: '👨‍🍳' },
      { label: 'Performance Tracking', icon: '📈' },
      { label: 'Audit Trail', icon: '📝' },
      { label: 'Backup/Restore', icon: '💾' }
    ]
  };

  const currentItems = menuItems[activeTab as keyof typeof menuItems] || [];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
      <div className="space-y-2">
        {currentItems.map((item, index) => (
          <button
            key={index}
            className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center"
          >
            <span className="text-lg mr-3">{item.icon}</span>
            <span className="font-medium text-gray-700">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <h3 className="font-bold text-gray-800 mb-3">System Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Last Sync</span>
            <span className="text-sm font-medium text-green-600">Just now</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Tables Online</span>
            <span className="text-sm font-medium text-blue-600">24/24</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Reservations Today</span>
            <span className="text-sm font-medium text-purple-600">42</span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 rounded-lg transition-colors">
          Help & Tutorials
        </button>
      </div>
    </div>
  );
};

export default TableManagementSidebar;
