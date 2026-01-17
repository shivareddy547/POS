import React from 'react';

interface TableComponentProps {
  table: {
    id: string;
    x: number;
    y: number;
    type: string;
    seats: number;
    status: string;
    zone: string;
    shape: string;
  };
  isSelected: boolean;
  isDragging: boolean;
  onDragStart: () => void;
  onContextMenu: (e: React.MouseEvent) => void;
  onClick: () => void;
}

const TableComponent: React.FC<TableComponentProps> = ({
  table,
  isSelected,
  isDragging,
  onDragStart,
  onContextMenu,
  onClick
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return '#10B981'; // green
      case 'occupied': return '#EF4444'; // red
      case 'reserved': return '#F59E0B'; // yellow
      case 'needs-cleaning': return '#3B82F6'; // blue
      case 'hold': return '#F97316'; // orange
      default: return '#6B7280'; // gray
    }
  };

  const getTableIcon = (type: string) => {
    switch (type) {
      case 'standard': return '🪑';
      case 'booth': return '🛋️';
      case 'bar': return '🍸';
      case 'high-top': return '🪜';
      default: return '🪑';
    }
  };

  const getShapeClass = (shape: string) => {
    switch (shape) {
      case 'circle': return 'rounded-full';
      case 'square': return 'rounded-lg';
      case 'rectangle': return 'rounded-lg';
      default: return 'rounded-lg';
    }
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onContextMenu={onContextMenu}
      onClick={onClick}
      className={`absolute cursor-move transition-transform ${
        isDragging ? 'scale-110 opacity-90' : ''
      } ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
      style={{
        left: `${table.x}px`,
        top: `${table.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div
        className={`flex flex-col items-center justify-center ${getShapeClass(table.shape)} p-3 shadow-lg`}
        style={{
          width: table.shape === 'rectangle' ? '80px' : '60px',
          height: table.shape === 'rectangle' ? '50px' : '60px',
          backgroundColor: getStatusColor(table.status),
          color: 'white',
          border: `2px solid ${getStatusColor(table.status)}`
        }}
      >
        <div className="text-lg">{getTableIcon(table.type)}</div>
        <div className="text-xs font-bold mt-1">{table.id}</div>
        <div className="text-xs">{table.seats} seats</div>
      </div>
      
      {/* Status indicator dot */}
      <div
        className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white"
        style={{ backgroundColor: getStatusColor(table.status) }}
      />
    </div>
  );
};

export default TableComponent;
