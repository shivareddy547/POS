import React from 'react';
import MetricCard from './MetricCard';
import { FaDollarSign, FaShoppingCart, FaChair, FaUsers } from 'react-icons/fa';

const DashboardOverview: React.FC = () => {
  // Mock data for dashboard
  const metrics = [
    {
      title: "Today's Revenue",
      value: "$2,845",
      change: "+12.5%",
      icon: React.createElement(FaDollarSign, { className: "text-xl" }),
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Active Orders",
      value: "18",
      change: "+2",
      icon: React.createElement(FaShoppingCart, { className: "text-xl" }),
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Available Tables",
      value: "12/24",
      change: "50% available",
      icon: React.createElement(FaChair, { className: "text-xl" }),
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Staff On Duty",
      value: "8",
      change: "2 managers, 6 staff",
      icon: React.createElement(FaUsers, { className: "text-xl" }),
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const recentOrders = [
    { time: "14:30", table: "T-05", amount: "$48.50", status: "Completed" },
    { time: "14:15", table: "T-12", amount: "$62.75", status: "In Progress" },
    { time: "13:45", table: "Delivery", amount: "$35.20", status: "Completed" },
    { time: "13:30", table: "T-08", amount: "$89.90", status: "Completed" },
    { time: "13:15", table: "T-03", amount: "$27.50", status: "Pending" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Today's Overview</h1>
          <p className="text-gray-600">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            New Order
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            Print Reports
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            Manage Inventory
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Table #</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentOrders.map((order, index) => (
                <tr key={index}>
                  <td className="px-4 py-3 text-sm text-gray-900">{order.time}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{order.table}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-medium">{order.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
