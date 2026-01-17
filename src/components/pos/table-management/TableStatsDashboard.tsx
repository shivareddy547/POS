import React from 'react';
import { 
  FaCheckCircle, 
  FaUser, 
  FaClock, 
  FaHourglassHalf
} from 'react-icons/fa';
import { FiUsers } from 'react-icons/fi';

const TableStatsDashboard: React.FC = () => {
  const stats = [
    { label: 'Currently Occupied', value: '12/40', icon: <FaUser className="text-blue-500" />, color: 'bg-blue-50' },
    { label: 'Reservations Today', value: '24', icon: <FaClock className="text-green-500" />, color: 'bg-green-50' },
    { label: 'Average Turn Time', value: '45min', icon: <FaHourglassHalf className="text-orange-500" />, color: 'bg-orange-50' },
    { label: 'Waitlist', value: '8 parties', icon: <FiUsers className="text-purple-500" />, color: 'bg-purple-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className={`${stat.color} rounded-lg p-4 flex items-center justify-between shadow-sm`}>
          <div>
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
          <div className="text-3xl">{stat.icon}</div>
        </div>
      ))}
    </div>
  );
};

export default TableStatsDashboard;
