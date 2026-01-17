import React, { useState } from 'react';
import PosSidebar from '../components/pos/PosSidebar';
import DashboardOverview from '../components/pos/DashboardOverview';
import TopNavigation from '../components/pos/TopNavigation';
import TakeNewOrder from '../components/pos/TakeNewOrder';
import ActiveOrders from '../components/pos/ActiveOrders';
import OrderHistory from '../components/pos/OrderHistory';
import MenuManagement from '../components/pos/MenuManagement';
import TableManagementMain from '../components/pos/table-management/TableManagementMain';

const Pos: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('dashboard');

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <TopNavigation />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-1/4 md:w-64 bg-white border-r border-gray-200 overflow-y-auto">
          <PosSidebar 
            activeSection={activeSection} 
            onSectionChange={handleSectionChange} 
          />
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {activeSection === 'dashboard' && <DashboardOverview />}
          {activeSection === 'order-management-take-new-order' && <TakeNewOrder />}
          {activeSection === 'order-management-active-orders' && <ActiveOrders />}
          {activeSection === 'order-management-order-history' && <OrderHistory />}
          {activeSection === 'menu-management' && <MenuManagement />}
          {activeSection.startsWith('table-management') && (
            <TableManagementMain 
              activeSubSection={activeSection.replace('table-management-', '')} 
            />
          )}
          
          {activeSection !== 'dashboard' && 
            !activeSection.startsWith('order-management') &&
            activeSection !== 'menu-management' &&
            !activeSection.startsWith('table-management') && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} View
              </h2>
              <p className="text-gray-600">
                This is the {activeSection} section. Implementation details will be added here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pos;
