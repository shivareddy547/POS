import React, { useEffect, useRef } from 'react';
import { 
  FaUserCheck, 
  FaCalendarCheck, 
  FaBroom, 
  FaCheck,
  FaEllipsisH, 
  FaUserFriends,
  FaStickyNote,
  FaPrint,
  FaExchangeAlt
} from 'react-icons/fa';
import { FiUsers } from 'react-icons/fi';

type TableStatus = 'vacant' | 'occupied' | 'reserved' | 'cleaning' | 'partially-seated';

interface Table {
  id: string;
  name: string;
  status: TableStatus;
}

interface ContextMenuProps {
  x: number;
  y: number;
  table: Table;
  onClose: () => void;
  onStatusChange: (tableId: string, status: TableStatus) => void;
}

const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, table, onClose, onStatusChange }) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const actions = [
    { 
      label: 'Seat Guests (Occupied)', 
      icon: <FaUserCheck />, 
      action: () => onStatusChange(table.id, 'occupied'),
      color: 'text-green-600'
    },
    { 
      label: 'Mark Reserved', 
      icon: <FaCalendarCheck />, 
      action: () => onStatusChange(table.id, 'reserved'),
      color: 'text-blue-600'
    },
    { 
      label: 'Needs Cleaning', 
      icon: <FaBroom />, 
      action: () => onStatusChange(table.id, 'cleaning'),
      color: 'text-yellow-600'
    },
    { 
      label: 'Mark Vacant', 
      icon: <FaCheck />, 
      action: () => onStatusChange(table.id, 'vacant'),
      color: 'text-gray-600'
    },
    { divider: true },
    { label: 'Change Capacity', icon: <FiUsers />, action: () => {}, color: 'text-gray-600' },
    { label: 'Add Note', icon: <FaStickyNote />, action: () => {}, color: 'text-gray-600' },
    { label: 'Transfer Order', icon: <FaExchangeAlt />, action: () => {}, color: 'text-gray-600' },
  ];

  return (
    <div
      ref={menuRef}
      className="fixed bg-white rounded-lg shadow-xl border border-gray-200 py-2 w-56 z-50"
      style={{ top: y, left: x }}
    >
      <div className="px-4 py-2 border-b border-gray-100 bg-gray-50 mb-1">
        <p className="font-bold text-gray-800">{table.name} Actions</p>
        <p className="text-xs text-gray-500">Current: {table.status}</p>
      </div>
      {actions.map((action, idx) => {
        if ('divider' in action) {
          return <div key={idx} className="h-px bg-gray-200 my-1" />;
        }
        return (
          <button
            key={idx}
            onClick={() => {
              action.action();
              onClose();
            }}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center space-x-3 text-sm"
          >
            <span className={action.color}>{action.icon}</span>
            <span>{action.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ContextMenu;
