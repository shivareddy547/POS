import React, { useState, useCallback } from 'react';
import Table from './Table';
import ZoneSelector from './ZoneSelector';
import FloorPlanControls from './FloorPlanControls';
import { mockTables, mockZones } from './mockData';

const FloorPlan: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [scale, setScale] = useState<number>(1);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleZoneSelect = useCallback((zoneId: string) => {
    setSelectedZone(zoneId);
  }, []);

  const handleZoomIn = () => {
    setScale(Math.min(scale + 0.1, 2));
  };

  const handleZoomOut = () => {
    setScale(Math.max(scale - 0.1, 0.5));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const newOffset = {
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    };
    setOffset(newOffset);
  }, [isDragging, dragStart]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const filteredTables = selectedZone === 'all' 
    ? mockTables 
    : mockTables.filter(table => table.zoneId === selectedZone);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Interactive Floor Plan</h2>
        <FloorPlanControls 
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onReset={() => { setScale(1); setOffset({ x: 0, y: 0 }); }}
          scale={scale}
        />
      </div>

      <div className="mb-6">
        <ZoneSelector 
          zones={mockZones}
          selectedZone={selectedZone}
          onZoneSelect={handleZoneSelect}
        />
      </div>

      <div 
        className="relative bg-gray-100 rounded-lg border border-gray-300 overflow-hidden"
        style={{ height: '600px', cursor: isDragging ? 'grabbing' : 'grab' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div 
          className="absolute"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transformOrigin: '0 0',
            transition: isDragging ? 'none' : 'transform 0.2s ease'
          }}
        >
          {/* Floor grid background */}
          <div className="absolute inset-0 bg-grid-pattern bg-repeat"></div>

          {/* Zone overlays */}
          {mockZones.map(zone => (
            <div 
              key={zone.id}
              className="absolute border-2 rounded-lg opacity-20"
              style={{
                left: `${zone.position.x}px`,
                top: `${zone.position.y}px`,
                width: `${zone.position.width}px`,
                height: `${zone.position.height}px`,
                backgroundColor: zone.color,
                borderColor: zone.color
              }}
            >
              <div className="absolute -top-6 left-0 text-xs font-semibold" style={{ color: zone.color }}>
                {zone.name}
              </div>
            </div>
          ))}

          {/* Tables */}
          {filteredTables.map(table => (
            <Table 
              key={table.id}
              table={table}
              onSelect={(tableId) => console.log('Selected table:', tableId)}
              onContextMenu={(tableId, e) => {
                e.preventDefault();
                console.log('Context menu for table:', tableId);
              }}
            />
          ))}
        </div>

        {/* Status Legend */}
        <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-2">Status Legend</h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
              <span className="text-sm">Available</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
              <span className="text-sm">Occupied</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
              <span className="text-sm">Reserved</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
              <span className="text-sm">Cleaning</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>• Click and drag to pan • Scroll to zoom • Right-click on tables for actions</p>
      </div>
    </div>
  );
};

export default FloorPlan;
