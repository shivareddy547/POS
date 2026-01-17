import React from 'react';
import { FaSearchPlus, FaSearchMinus, FaMapMarkedAlt } from 'react-icons/fa';

interface FloorControlBarProps {
  floors: string[];
  activeFloor: string;
  onFloorChange: (floor: string) => void;
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

const FloorControlBar: React.FC<FloorControlBarProps> = ({
  floors,
  activeFloor,
  onFloorChange,
  scale,
  onZoomIn,
  onZoomOut
}) => {
  return (
    <div className="bg-white border-b p-4 flex justify-between items-center">
      <div className="flex space-x-2">
        {floors.map(floor => (
          <button
            key={floor}
            onClick={() => onFloorChange(floor)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeFloor === floor
                ? 'bg-blue-100 text-blue-700 border border-blue-300'
                : 'text-gray-600 hover:bg-gray-100 border border-transparent'
            }`}
          >
            {floor.charAt(0).toUpperCase() + floor.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
          <button 
            onClick={onZoomOut}
            className="w-8 h-8 flex items-center justify-center rounded bg-white hover:bg-gray-50 shadow-sm text-gray-600"
          >
            <FaSearchMinus />
          </button>
          <span className="text-sm font-medium text-gray-600 w-12 text-center">
            {Math.round(scale * 100)}%
          </span>
          <button 
            onClick={onZoomIn}
            className="w-8 h-8 flex items-center justify-center rounded bg-white hover:bg-gray-50 shadow-sm text-gray-600"
          >
            <FaSearchPlus />
          </button>
        </div>
        
        <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <FaMapMarkedAlt />
          <span className="text-sm font-medium">Reset View</span>
        </button>
      </div>
    </div>
  );
};

export default FloorControlBar;
