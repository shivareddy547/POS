// File: /Users/sadudodla/shiva/user_projects/1/new-my-blue-app/src/components/pos/table-management/FloorPlanManagement.tsx
// Component: FloorPlanManagement
// Project: new-my-blue-app

import React, { useState, useRef, useEffect } from 'react';
import { FaChair, FaTable, FaPlus, FaTrash, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';

interface Table {
  id: string;
  name: string;
  capacity: number;
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  position: { x: number; y: number };
  shape: 'rectangle' | 'circle' | 'square';
  dimensions: { width: number; height: number };
}

interface DragState {
  tableId: string | null;
  offset: { x: number; y: number };
  isDragging: boolean;
}

const FloorPlanManagement: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([
    { id: '1', name: 'Table 1', capacity: 4, status: 'available', position: { x: 100, y: 100 }, shape: 'rectangle', dimensions: { width: 100, height: 60 } },
    { id: '2', name: 'Table 2', capacity: 2, status: 'occupied', position: { x: 250, y: 100 }, shape: 'circle', dimensions: { width: 80, height: 80 } },
    { id: '3', name: 'Table 3', capacity: 6, status: 'reserved', position: { x: 100, y: 200 }, shape: 'square', dimensions: { width: 90, height: 90 } },
    { id: '4', name: 'Table 4', capacity: 8, status: 'available', position: { x: 250, y: 200 }, shape: 'rectangle', dimensions: { width: 120, height: 70 } },
  ]);

  const [dragState, setDragState] = useState<DragState>({
    tableId: null,
    offset: { x: 0, y: 0 },
    isDragging: false
  });
  const [editingTable, setEditingTable] = useState<string | null>(null);
  const [newTableForm, setNewTableForm] = useState({
    name: '',
    capacity: 4,
    shape: 'rectangle' as Table['shape'],
    width: 100,
    height: 60
  });

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent, tableId: string) => {
    const table = tables.find(t => t.id === tableId);
    if (!table || editingTable === tableId) return;

    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;

    const offsetX = e.clientX - containerRect.left - table.position.x;
    const offsetY = e.clientY - containerRect.top - table.position.y;

    setDragState({
      tableId,
      offset: { x: offsetX, y: offsetY },
      isDragging: true
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragState.isDragging || !dragState.tableId || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - containerRect.left - dragState.offset.x;
    const y = e.clientY - containerRect.top - dragState.offset.y;

    // Keep table within bounds
    const table = tables.find(t => t.id === dragState.tableId);
    if (!table) return;

    const maxX = containerRect.width - table.dimensions.width;
    const maxY = containerRect.height - table.dimensions.height;

    const clampedX = Math.max(0, Math.min(x, maxX));
    const clampedY = Math.max(0, Math.min(y, maxY));

    setTables(prev => prev.map(table =>
      table.id === dragState.tableId
        ? { ...table, position: { x: clampedX, y: clampedY } }
        : table
    ));
  };

  const handleMouseUp = () => {
    setDragState({
      tableId: null,
      offset: { x: 0, y: 0 },
      isDragging: false
    });
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (dragState.isDragging) {
        handleMouseUp();
      }
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [dragState.isDragging]);

  const handleAddTable = () => {
    const newTable: Table = {
      id: Date.now().toString(),
      name: newTableForm.name || `Table ${tables.length + 1}`,
      capacity: newTableForm.capacity,
      status: 'available',
      position: { x: 50 + tables.length * 30, y: 50 + tables.length * 30 },
      shape: newTableForm.shape,
      dimensions: { width: newTableForm.width, height: newTableForm.height }
    };

    setTables([...tables, newTable]);
    setNewTableForm({
      name: '',
      capacity: 4,
      shape: 'rectangle',
      width: 100,
      height: 60
    });
  };

  const handleDeleteTable = (id: string) => {
    setTables(tables.filter(table => table.id !== id));
  };

  const handleUpdateTable = (id: string, updates: Partial<Table>) => {
    setTables(tables.map(table =>
      table.id === id ? { ...table, ...updates } : table
    ));
    setEditingTable(null);
  };

  const getStatusColor = (status: Table['status']) => {
    switch (status) {
      case 'available': return 'bg-green-100 border-green-500 text-green-700';
      case 'occupied': return 'bg-red-100 border-red-500 text-red-700';
      case 'reserved': return 'bg-yellow-100 border-yellow-500 text-yellow-700';
      case 'maintenance': return 'bg-gray-100 border-gray-500 text-gray-700';
      default: return 'bg-blue-100 border-blue-500';
    }
  };

  const getStatusText = (status: Table['status']) => {
    switch (status) {
      case 'available': return 'Available';
      case 'occupied': return 'Occupied';
      case 'reserved': return 'Reserved';
      case 'maintenance': return 'Maintenance';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Floor Plan Management</h2>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
          <FaPlus className="mr-2" /> Add Table
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gray-50 rounded-lg border-2 border-gray-300 p-4 h-[500px] relative overflow-hidden">
            <div
              ref={containerRef}
              className="w-full h-full relative"
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
            >
              {tables.map(table => (
                <div
                  key={table.id}
                  className={`absolute cursor-move ${getStatusColor(table.status)} border-2 rounded-lg flex flex-col items-center justify-center transition-transform ${dragState.tableId === table.id ? 'z-10 shadow-lg' : 'z-0'}`}
                  style={{
                    left: `${table.position.x}px`,
                    top: `${table.position.y}px`,
                    width: `${table.dimensions.width}px`,
                    height: `${table.dimensions.height}px`,
                    borderRadius: table.shape === 'circle' ? '50%' : '8px',
                    transform: dragState.tableId === table.id && dragState.isDragging ? 'scale(1.05)' : 'scale(1)'
                  }}
                  onMouseDown={(e) => handleMouseDown(e, table.id)}
                >
                  {editingTable === table.id ? (
                    <div className="p-2 w-full">
                      <input
                        type="text"
                        defaultValue={table.name}
                        onBlur={(e) => handleUpdateTable(table.id, { name: e.target.value })}
                        className="w-full mb-2 p-1 border rounded"
                        placeholder="Table name"
                        autoFocus
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditingTable(null)}
                          className="flex-1 bg-green-500 text-white p-1 rounded text-sm"
                        >
                          <FaCheck />
                        </button>
                        <button
                          onClick={() => setEditingTable(null)}
                          className="flex-1 bg-red-500 text-white p-1 rounded text-sm"
                        >
                          <FaTimes />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="font-bold">{table.name}</div>
                      <div className="flex items-center text-sm">
                        <FaChair className="mr-1" /> {table.capacity}
                      </div>
                      <div className="text-xs mt-1">{getStatusText(table.status)}</div>
                      <div className="flex space-x-2 mt-2">
                        <button
                          onClick={() => setEditingTable(table.id)}
                          className="text-blue-600 hover:text-blue-800"
                          disabled={dragState.isDragging}
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteTable(table.id)}
                          className="text-red-600 hover:text-red-800"
                          disabled={dragState.isDragging}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
              {dragState.isDragging && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-blue-100 border-2 border-blue-300 border-dashed p-4 rounded-lg">
                    <p className="text-blue-700">Drag table to new position</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <p>💡 <strong>Instructions:</strong> Click and drag tables to rearrange. Click edit icon to modify table details.</p>
            <p className="mt-1">Tables automatically snap within bounds of the floor plan.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">Add New Table</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Table Name</label>
                <input
                  type="text"
                  value={newTableForm.name}
                  onChange={(e) => setNewTableForm({ ...newTableForm, name: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="e.g., Table 5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                <input
                  type="number"
                  value={newTableForm.capacity}
                  onChange={(e) => setNewTableForm({ ...newTableForm, capacity: parseInt(e.target.value) || 4 })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  min="1"
                  max="12"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Shape</label>
                <select
                  value={newTableForm.shape}
                  onChange={(e) => setNewTableForm({ ...newTableForm, shape: e.target.value as Table['shape'] })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                >
                  <option value="rectangle">Rectangle</option>
                  <option value="circle">Circle</option>
                  <option value="square">Square</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
                  <input
                    type="number"
                    value={newTableForm.width}
                    onChange={(e) => setNewTableForm({ ...newTableForm, width: parseInt(e.target.value) || 100 })}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    min="50"
                    max="200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
                  <input
                    type="number"
                    value={newTableForm.height}
                    onChange={(e) => setNewTableForm({ ...newTableForm, height: parseInt(e.target.value) || 60 })}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    min="50"
                    max="200"
                  />
                </div>
              </div>
              <button
                onClick={handleAddTable}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center"
              >
                <FaPlus className="mr-2" /> Add Table to Floor Plan
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">Table Status Legend</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-100 border-2 border-green-500 rounded mr-2"></div>
                <span className="text-sm">Available</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-red-100 border-2 border-red-500 rounded mr-2"></div>
                <span className="text-sm">Occupied</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-yellow-100 border-2 border-yellow-500 rounded mr-2"></div>
                <span className="text-sm">Reserved</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gray-100 border-2 border-gray-500 rounded mr-2"></div>
                <span className="text-sm">Maintenance</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">Floor Plan Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{tables.length}</div>
                <div className="text-sm text-gray-600">Total Tables</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {tables.filter(t => t.status === 'available').length}
                </div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloorPlanManagement;
