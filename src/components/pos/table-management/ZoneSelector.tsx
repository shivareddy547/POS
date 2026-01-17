import React from 'react';

interface Zone {
  id: string;
  name: string;
  color: string;
  capacity: number;
  description?: string;
}

interface ZoneSelectorProps {
  zones: Zone[];
  selectedZone: string;
  onZoneSelect: (zoneId: string) => void;
}

const ZoneSelector: React.FC<ZoneSelectorProps> = ({
  zones,
  selectedZone,
  onZoneSelect
}) => {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => onZoneSelect('all')}
        className={`px-4 py-2 rounded-lg border font-medium transition-colors ${selectedZone === 'all'
          ? 'bg-blue-100 border-blue-500 text-blue-700'
          : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
          }`}
      >
        All Zones
      </button>
      
      {zones.map(zone => (
        <button
          key={zone.id}
          onClick={() => onZoneSelect(zone.id)}
          className={`px-4 py-2 rounded-lg border font-medium transition-colors ${selectedZone === zone.id
            ? 'border-blue-500 text-blue-700'
            : 'border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          style={{
            backgroundColor: selectedZone === zone.id ? `${zone.color}20` : 'white',
            borderColor: selectedZone === zone.id ? zone.color : undefined
          }}
        >
          {zone.name}
          <span className="ml-2 text-xs px-2 py-1 rounded-full bg-gray-200">
            {zone.capacity}
          </span>
        </button>
      ))}
    </div>
  );
};

export default ZoneSelector;
