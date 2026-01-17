import React from 'react';

interface FloorPlanControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  scale: number;
}

const FloorPlanControls: React.FC<FloorPlanControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onReset,
  scale
}) => {
  return (
    <div className="flex items-center space-x-4">
      <button 
        onClick={onZoomIn}
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Zoom In
      </button>
      <button 
        onClick={onZoomOut}
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Zoom Out
      </button>
      <button 
        onClick={onReset}
        className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
      >
        Reset
      </button>
      <span className="text-sm text-gray-700">Scale: {scale.toFixed(1)}x</span>
    </div>
  );
};

export default FloorPlanControls;
