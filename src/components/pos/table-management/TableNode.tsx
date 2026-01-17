import React, { useState, useRef } from 'react';
import { 
  FaCheck, 
  FaUser, 
  FaClock, 
  FaBroom, 
  FaUtensils
} from 'react-icons/fa';

type TableStatus = 'vacant' | 'occupied' | 'reserved' | 'cleaning' | 'partially-seated';

interface Table {
  id: string;
  name: string;
  status: TableStatus;
  x: number;
  y: number;
  duration?: number;
  reservationTime?: string;
  server?: string;
  currentParty?: {
    name: string;
  };
  estimatedDeparture?: string;
}

interface TableNodeProps {
  table: Table;
  isSelected: boolean;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
  onDragEnd: (id: string, x: number, y: number) => void;
}

const TableNode: React.FC<TableNodeProps> = ({ table, isSelected, onClick, onRightClick, onDragEnd }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: table.x, y: table.y });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const nodeRef = useRef<HTMLDivElement>(null);

  const getStatusColor = (status: TableStatus): string => {
    switch (status) {
      case 'vacant': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'reserved': return 'bg-blue-500';
      case 'cleaning': return 'bg-yellow-500';
      case 'partially-seated': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: TableStatus) => {
    switch (status) {
      case 'vacant': return <FaCheck className="text-white" />;
      case 'occupied': return <FaUser className="text-white" />;
      case 'reserved': return <FaClock className="text-white" />;
      case 'cleaning': return <FaBroom className="text-white" />;
      case 'partially-seated': return <FaUser className="text-white" />;
      default: return null;
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) { // Left click only
      setIsDragging(true);
      const rect = nodeRef.current?.getBoundingClientRect();
      if (rect) {
        setDragOffset({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && nodeRef.current) {
      // Calculate position relative to parent container
      // This is a simplified drag logic assuming the parent has relative positioning
      // In a real app with zoom, coordinate transformation is needed
      const parentRect = nodeRef.current.parentElement?.getBoundingClientRect();
      if (parentRect) {
        const newX = (e.clientX - parentRect.left - dragOffset.x) * (1); // Adjust for zoom if passed as prop
        const newY = (e.clientY - parentRect.top - dragOffset.y) * (1);
        
        // Snap to grid (20px)
        const snappedX = Math.round(newX / 20) * 20;
        const snappedY = Math.round(newY / 20) * 20;

        setPosition({ x: snappedX, y: snappedY });
      }
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      onDragEnd(table.id, position.x, position.y);
    }
  };

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  return (
    <div
      ref={nodeRef}
      className={`absolute w-16 h-16 rounded-full flex flex-col items-center justify-center cursor-pointer shadow-lg transition-transform hover:scale-105 ${
        getStatusColor(table.status)
      } ${isSelected ? 'ring-4 ring-blue-300 ring-offset-2' : ''}`}
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(0, 0)' // Override any default transforms
      }}
      onMouseDown={handleMouseDown}
      onClick={(e) => {
        if (!isDragging) onClick();
      }}
      onContextMenu={onRightClick}
    >
      <span className="text-white font-bold text-sm">{table.name}</span>
      <div className="mt-1">
        {getStatusIcon(table.status)}
      </div>
      
      {/* Status Badges / Overlays */}
      {table.status === 'occupied' && table.duration && (
        <div className="absolute -bottom-6 bg-gray-800 text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap">
          {table.duration}m
        </div>
      )}
      
      {table.status === 'reserved' && table.reservationTime && (
        <div className="absolute -bottom-6 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap">
          {table.reservationTime}
        </div>
      )}

      {table.server && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-700 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white" title={table.server}>
          {table.server.charAt(0)}
        </div>
      )}
    </div>
  );
};

export default TableNode;
