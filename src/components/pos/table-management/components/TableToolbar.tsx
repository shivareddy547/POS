import React from 'react';

interface TableToolbarProps {
  selectedTool: string;
  onToolSelect: (tool: string) => void;
  onAddTable: (tableType: string) => void;
}

const TableToolbar: React.FC<TableToolbarProps> = ({
  selectedTool,
  onToolSelect,
  onAddTable
}) => {
  const tools = [
    { id: 'select', label: 'Select', icon: '🖱️' },
    { id: 'move', label: 'Move', icon: '↔️' },
    { id: 'delete', label: 'Delete', icon: '🗑️' }
  ];

  const tableTypes = [
    { type: 'standard', label: 'Standard (4 seats)', icon: '🪑' },
    { type: 'booth', label: 'Booth (6 seats)', icon: '🛋️' },
    { type: 'bar', label: 'Bar (2 seats)', icon: '🍸' },
    { type: 'high-top', label: 'High Top (4 seats)', icon: '🪜' }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-bold text-gray-800 mb-3">Tools</h3>
      
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {tools.map(tool => (
            <button
              key={tool.id}
              onClick={() => onToolSelect(tool.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-lg border ${
                selectedTool === tool.id
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span className="text-lg mb-1">{tool.icon}</span>
              <span className="text-xs">{tool.label}</span>
            </button>
          ))}
        </div>

        <div>
          <h4 className="font-medium text-gray-700 mb-2">Add Table</h4>
          <div className="space-y-2">
            {tableTypes.map(table => (
              <button
                key={table.type}
                onClick={() => onAddTable(table.type)}
                className="w-full flex items-center p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg mr-3">{table.icon}</span>
                <span className="text-sm text-gray-700">{table.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableToolbar;
