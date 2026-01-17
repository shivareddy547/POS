import React, { useState } from 'react';
import TableComponent from './TableComponent';

interface Table {
  id: string;
  x: number;
  y: number;
  type: string;
  seats: number;
  status: string;
  zone: string;
  shape: string;
}

interface Zone {
  id: string;
  name: string;
  color: string;
  capacity: number;
  current: number;
}

interface TableGridProps {
  tables: Table[];
  zones: Zone[];
  selectedTable: string | null;
  onTableClick: (tableId: string) => void;
  onTableMove: (tableId: string, x: number, y: number) => void;
  onTableAction: (tableId: string, action: string) => void;
}

const TableGrid: React.FC<TableGridProps> = ({
  tables,
  zones,
  selectedTable,
  onTableClick,
  onTableMove,
  onTableAction
}) => {
  const [dragging, setDragging] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; tableId: string } | null>(null);

  const handleDragStart = (tableId: string) => {
    setDragging(tableId);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    if (dragging) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      onTableMove(dragging, x, y);
      setDragging(null);
    }
  };

  const handleContextMenu = (e: React.MouseEvent, tableId: string) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      tableId
    });
  };

  const handleActionSelect = (action: string) => {
    if (contextMenu) {
      onTableAction(contextMenu.tableId, action);
      setContextMenu(null);
    }
  };

  return (
    <div className="relative w-full h-[500px] bg-gray-100 rounded-lg overflow-hidden">
      {/* Zone backgrounds */}
      {zones.map(zone => (
        <div
          key={zone.id}
          className="absolute border-2 border-dashed rounded-lg"
          style={{
            left: zone.id === 'main' ? '10%' : zone.id === 'patio' ? '60%' : zone.id === 'bar' ? '10%' : '60%',
            top: zone.id === 'main' ? '10%' : zone.id === 'patio' ? '10%' : zone.id === 'bar' ? '60%' : '60%',
            width: zone.id === 'vip' ? '30%' : '40%',
            height: zone.id === 'vip' ? '30%' : '40%',
            borderColor: zone.color,
            backgroundColor: `${zone.color}20`
          }}
        >
          <div 
            className="absolute top-2 left-2 text-xs font-medium px-2 py-1 rounded"
            style={{ backgroundColor: zone.color }}
          >
            {zone.name}
          </div>
        </div>
      ))}

      {/* Tables */}
      {tables.map(table => (
        <TableComponent
          key={table.id}
          table={table}
          isSelected={selectedTable === table.id}
          isDragging={dragging === table.id}
          onDragStart={() => handleDragStart(table.id)}
          onContextMenu={(e) => handleContextMenu(e, table.id)}
          onClick={() => onTableClick(table.id)}
        />
      ))}

      {/* Context Menu */}
      {contextMenu && (
        <div
          className="fixed z-50 bg-white rounded-lg shadow-lg py-2 min-w-[180px]"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            onClick={() => handleActionSelect('seat')}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
          >
            🪑 Seat Party
          </button>
          <button
            onClick={() => handleActionSelect('reserve')}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
          >
            📅 Make Reservation
          </button>
          <button
            onClick={() => handleActionSelect('clean')}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
          >
            🧹 Mark for Cleaning
          </button>
          <button
            onClick={() => handleActionSelect('merge')}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
          >
            🔗 Merge Tables
          </button>
          <button
            onClick={() => handleActionSelect('transfer')}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
          >
            🔄 Transfer Party
          </button>
          <button
            onClick={() => handleActionSelect('close')}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
          >
            ❌ Close Table
          </button>
          <div className="border-t border-gray-200 mt-2 pt-2">
            <button
              onClick={() => setContextMenu(null)}
              className="w-full text-left px-4 py-2 text-gray-500"
            >
              Close Menu
            </button>
          </div>
        </div>
      )}

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e5e7eb 1px, transparent 1px),
            linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDragEnd}
      />
    </div>
  );
};

export default TableGrid;
