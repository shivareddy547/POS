import React from 'react';
import { TableData } from './types';

interface TableProps {
  table: TableData;
  onSelect: (tableId: string) => void;
  onContextMenu: (tableId: string, e: React.MouseEvent) => void;
}

const Table: React.FC<TableProps> = ({ table, onSelect, onContextMenu }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'reserved': return 'bg-yellow-500';
      case 'cleaning': return 'bg-blue-500';
      case 'hold': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getTableShapeStyle = () => {
    switch (table.shape) {
      case 'circle':
        return { borderRadius: '50%' };
      case 'rectangle':
        return { borderRadius: '4px' };
      case 'square':
        return { borderRadius: '4px' };
      default:
        return { borderRadius: '4px' };
    }
  };

  return (
    <div
      className="absolute cursor-pointer transition-all hover:shadow-lg hover:scale-105 active:scale-95"
      style={{
        left: `${table.position.x}px`,
        top: `${table.position.y}px`,
        width: `${table.dimensions.width}px`,
        height: `${table.dimensions.height}px`,
        ...getTableShapeStyle()
      }}
      onClick={() => onSelect(table.id)}
      onContextMenu={(e) => onContextMenu(table.id, e)}
    >
      {/* Table surface */}
      <div
        className={`w-full h-full border-2 flex flex-col items-center justify-center relative ${table.canMerge ? 'border-dashed' : 'border-solid'}`}
        style={{
          backgroundColor: table.shape === 'booth' ? '#f3f4f6' : '#fef3c7',
          borderColor: getStatusColor(table.status).replace('bg-', 'border-')
        }}
      >
        {/* Status indicator */}
        <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${getStatusColor(table.status)}`}></div>

        {/* Table ID */}
        <div className="font-bold text-gray-800">{table.id}</div>
        
        {/* Seat count */}
        <div className="text-xs text-gray-600 mt-1">
          {table.seats.min}-{table.seats.max} seats
        </div>

        {/* Additional info */}
        {table.currentParty && (
          <div className="absolute -bottom-6 left-0 right-0 text-xs text-center">
            <div className="font-medium">{table.currentParty.name}</div>
            <div className="text-gray-500">{table.currentParty.size} guests</div>
          </div>
        )}

        {table.estimatedDeparture && (
          <div className="absolute -top-6 left-0 right-0 text-xs text-center text-gray-600">
            Est. departure: {table.estimatedDeparture}
          </div>
        )}
      </div>

      {/* Merge indicator */}
      {table.canMerge && (
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">+</span>
        </div>
      )}
    </div>
  );
};

export default Table;
