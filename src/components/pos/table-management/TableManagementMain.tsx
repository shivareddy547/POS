import React, { useState, useEffect } from 'react';
import FloorPlanManagement from './FloorPlanManagement';
import ReservationsSystem from './ReservationsSystem';
import WaitlistManagement from './WaitlistManagement';
import TableManagementSettings from './TableManagementSettings';

interface TableManagementMainProps {
  activeSubSection?: string;
}

const TableManagementMain: React.FC<TableManagementMainProps> = ({ 
  activeSubSection = 'floor-plan' 
}) => {
  const [currentSection, setCurrentSection] = useState<string>(activeSubSection);

  useEffect(() => {
    setCurrentSection(activeSubSection);
  }, [activeSubSection]);

  const sections = [
    { id: 'floor-plan', label: 'Floor Plan', icon: '📊' },
    { id: 'reservations', label: 'Reservations', icon: '📅' },
    { id: 'waitlist', label: 'Waitlist', icon: '📋' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="border-b border-gray-200">
        <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="text-2xl mr-3">🍽️</div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Table Management System</h1>
            <p className="text-gray-600">Manage floor plan, reservations, and waitlist</p>
          </div>
        </div>
        
        <div className="flex border-b border-gray-200">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setCurrentSection(section.id)}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                currentSection === section.id
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="mr-2">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {currentSection === 'floor-plan' && <FloorPlanManagement />}
        {currentSection === 'reservations' && <ReservationsSystem />}
        {currentSection === 'waitlist' && <WaitlistManagement />}
        {currentSection === 'settings' && <TableManagementSettings />}
      </div>
    </div>
  );
};

export default TableManagementMain;
