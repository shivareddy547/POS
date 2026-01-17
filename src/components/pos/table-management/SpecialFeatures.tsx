import React, { useState } from 'react';

const SpecialFeatures: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<'customer' | 'staff' | 'operations'>('customer');

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Special Features</h2>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Generate Reports
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            Settings
          </button>
        </div>
      </div>

      {/* Feature Navigation */}
      <div className="flex space-x-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveFeature('customer')}
          className={`px-6 py-3 font-medium border-b-2 transition-colors ${
            activeFeature === 'customer'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          👤 Customer Relationship
        </button>
        <button
          onClick={() => setActiveFeature('staff')}
          className={`px-6 py-3 font-medium border-b-2 transition-colors ${
            activeFeature === 'staff'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          👨‍🍳 Staff Tools
        </button>
        <button
          onClick={() => setActiveFeature('operations')}
          className={`px-6 py-3 font-medium border-b-2 transition-colors ${
            activeFeature === 'operations'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          ⚙️ Operational Features
        </button>
      </div>

      {/* Feature Content */}
      <div className="mb-6">
        {activeFeature === 'customer' && (
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-4">Customer History</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Customer History component will be implemented here
            </div>
          </div>
        )}
        {activeFeature === 'staff' && (
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-4">Staff Tools</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Staff Tools component will be implemented here
            </div>
          </div>
        )}
        {activeFeature === 'operations' && (
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-4">Operational Features</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Operational Features component will be implemented here
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-700 mb-2">Quick Seating</h3>
          <p className="text-sm text-blue-600 mb-3">Bypass waitlist for VIP customers</p>
          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors">
            VIP Seating
          </button>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="font-semibold text-green-700 mb-2">Emergency Merge</h3>
          <p className="text-sm text-green-600 mb-3">Quickly combine tables for large parties</p>
          <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors">
            Merge Tables
          </button>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-purple-700 mb-2">Table Hold</h3>
          <p className="text-sm text-purple-600 mb-3">Temporarily reserve tables (10-15 mins)</p>
          <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition-colors">
            Hold Table
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpecialFeatures;
