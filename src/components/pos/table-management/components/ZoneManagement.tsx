import React, { useState } from 'react';

interface Zone {
  id: string;
  name: string;
  color: string;
  capacity: number;
  current: number;
}

interface ZoneManagementProps {
  zones: Zone[];
  tables: any[];
  onZoneUpdate: (zones: Zone[]) => void;
}

const ZoneManagement: React.FC<ZoneManagementProps> = ({
  zones,
  tables,
  onZoneUpdate
}) => {
  const [editingZone, setEditingZone] = useState<string | null>(null);
  const [zoneName, setZoneName] = useState('');

  const calculateZoneCapacity = (zoneId: string) => {
    const zoneTables = tables.filter(table => table.zone === zoneId);
    const totalSeats = zoneTables.reduce((sum, table) => sum + table.seats, 0);
    return totalSeats;
  };

  const handleAddZone = () => {
    const newZone: Zone = {
      id: `zone-${Date.now()}`,
      name: zoneName || `Zone ${zones.length + 1}`,
      color: `#${Math.floor(Math.random()*16777215).toString(16)}`,
      capacity: 20,
      current: calculateZoneCapacity(`zone-${Date.now()}`)
    };
    onZoneUpdate([...zones, newZone]);
    setZoneName('');
  };

  const handleUpdateZone = (zoneId: string, updates: Partial<Zone>) => {
    const updatedZones = zones.map(zone => 
      zone.id === zoneId ? { ...zone, ...updates } : zone
    );
    onZoneUpdate(updatedZones);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-800">Zones</h3>
        <button
          onClick={handleAddZone}
          className="px-3 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600"
        >
          + Add Zone
        </button>
      </div>

      <div className="space-y-3">
        {zones.map(zone => {
          const zoneTables = tables.filter(table => table.zone === zone.id);
          const currentCapacity = calculateZoneCapacity(zone.id);
          const percentage = (currentCapacity / zone.capacity) * 100;

          return (
            <div key={zone.id} className="p-3 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-2"
                    style={{ backgroundColor: zone.color }}
                  />
                  {editingZone === zone.id ? (
                    <input
                      type="text"
                      value={zone.name}
                      onChange={(e) => handleUpdateZone(zone.id, { name: e.target.value })}
                      onBlur={() => setEditingZone(null)}
                      className="font-medium text-gray-800 border-b border-gray-300"
                      autoFocus
                    />
                  ) : (
                    <span 
                      className="font-medium text-gray-800 cursor-pointer"
                      onClick={() => setEditingZone(zone.id)}
                    >
                      {zone.name}
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  {zoneTables.length} tables
                </div>
              </div>

              <div className="mb-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Capacity: {currentCapacity}/{zone.capacity} seats</span>
                  <span>{Math.round(percentage)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      percentage > 80 ? 'bg-red-500' :
                      percentage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    const newColor = `#${Math.floor(Math.random()*16777215).toString(16)}`;
                    handleUpdateZone(zone.id, { color: newColor });
                  }}
                  className="text-xs px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  Change Color
                </button>
                <button
                  onClick={() => {
                    const newCapacity = parseInt(prompt('Enter new capacity:', zone.capacity.toString()) || '20');
                    if (!isNaN(newCapacity)) {
                      handleUpdateZone(zone.id, { capacity: newCapacity });
                    }
                  }}
                  className="text-xs px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  Set Capacity
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4">
        <input
          type="text"
          value={zoneName}
          onChange={(e) => setZoneName(e.target.value)}
          placeholder="New zone name"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
          onKeyPress={(e) => e.key === 'Enter' && handleAddZone()}
        />
      </div>
    </div>
  );
};

export default ZoneManagement;
