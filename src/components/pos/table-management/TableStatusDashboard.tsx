import React, { useState, useEffect } from 'react';
import { mockTables, mockAnalytics } from './mockData';

const TableStatusDashboard: React.FC = () => {
  const [timeFilter, setTimeFilter] = useState<'today' | 'week' | 'month'>('today');
  const [occupancyData, setOccupancyData] = useState<any[]>([]);
  const [refreshInterval, setRefreshInterval] = useState<number>(30);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      console.log('Refreshing table status...');
      // In a real app, this would fetch new data
    }, refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  const calculateOccupancy = () => {
    const totalTables = mockTables.length;
    const occupiedTables = mockTables.filter(t => t.status === 'occupied').length;
    const reservedTables = mockTables.filter(t => t.status === 'reserved').length;
    
    return {
      occupied: Math.round((occupiedTables / totalTables) * 100),
      reserved: Math.round((reservedTables / totalTables) * 100),
      available: Math.round(((totalTables - occupiedTables - reservedTables) / totalTables) * 100)
    };
  };

  const occupancy = calculateOccupancy();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Table Status & Occupancy Dashboard</h2>
          <p className="text-gray-600 mt-1">Live monitoring and analytics</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-2">Auto-refresh:</span>
            <select 
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              <option value="10">10 seconds</option>
              <option value="30">30 seconds</option>
              <option value="60">60 seconds</option>
              <option value="0">Off</option>
            </select>
          </div>
          <div className="flex space-x-2">
            {['today', 'week', 'month'].map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter as any)}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  timeFilter === filter 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Occupancy Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{occupancy.occupied}%</div>
          <div className="text-sm text-gray-600">Current Occupancy</div>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${occupancy.occupied}%` }}
            ></div>
          </div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">{occupancy.reserved}%</div>
          <div className="text-sm text-gray-600">Reserved</div>
          <div className="w-full bg-yellow-200 rounded-full h-2 mt-2">
            <div 
              className="bg-yellow-600 h-2 rounded-full" 
              style={{ width: `${occupancy.reserved}%` }}
            ></div>
          </div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{occupancy.available}%</div>
          <div className="text-sm text-gray-600">Available</div>
          <div className="w-full bg-green-200 rounded-full h-2 mt-2">
            <div 
              className="bg-green-600 h-2 rounded-full" 
              style={{ width: `${occupancy.available}%` }}
            ></div>
          </div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">
            {mockTables.filter(t => t.status === 'cleaning').length}
          </div>
          <div className="text-sm text-gray-600">Tables Cleaning</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-4">Table Status Grid</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Table Status Grid component will be implemented here
            </div>
          </div>
        </div>
        <div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-4">Occupancy Chart</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Occupancy Chart component will be implemented here
            </div>
          </div>
        </div>
      </div>

      {/* Turnover Analytics */}
      <div className="mb-6">
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-4">Turnover Analytics</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Turnover Analytics component will be implemented here
          </div>
        </div>
      </div>

      {/* Alerts and Notifications */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-700 mb-3">Active Alerts</h3>
        <div className="space-y-2">
          {mockTables.filter(t => t.estimatedDeparture && new Date(t.estimatedDeparture) < new Date(Date.now() + 30 * 60000)).map(table => (
            <div key={table.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                <div>
                  <div className="font-medium">Table {table.id} - Estimated departure soon</div>
                  <div className="text-sm text-gray-600">
                    Party: {table.currentParty?.name} • Departure: {table.estimatedDeparture}
                  </div>
                </div>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-800">
                Check Status
              </button>
            </div>
          ))}
          
          {mockTables.filter(t => t.status === 'cleaning').length > 0 && (
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                <div>
                  <div className="font-medium">Tables need cleaning</div>
                  <div className="text-sm text-gray-600">
                    {mockTables.filter(t => t.status === 'cleaning').length} tables marked for cleaning
                  </div>
                </div>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-800">
                Mark Clean
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TableStatusDashboard;
