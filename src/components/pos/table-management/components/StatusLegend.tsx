import React from 'react';

const StatusLegend: React.FC = () => {
  const statuses = [
    { status: 'available', label: 'Available', color: '#10B981', description: 'Ready for seating' },
    { status: 'occupied', label: 'Occupied', color: '#EF4444', description: 'Currently in use' },
    { status: 'reserved', label: 'Reserved', color: '#F59E0B', description: 'Reserved for later' },
    { status: 'needs-cleaning', label: 'Needs Cleaning', color: '#3B82F6', description: 'Requires cleaning' },
    { status: 'hold', label: 'On Hold', color: '#F97316', description: 'Temporary hold' }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-bold text-gray-800 mb-3">Table Status</h3>
      <div className="space-y-2">
        {statuses.map(status => (
          <div key={status.status} className="flex items-center">
            <div 
              className="w-4 h-4 rounded-full mr-3"
              style={{ backgroundColor: status.color }}
            />
            <div className="flex-1">
              <div className="font-medium text-gray-800">{status.label}</div>
              <div className="text-xs text-gray-500">{status.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusLegend;
