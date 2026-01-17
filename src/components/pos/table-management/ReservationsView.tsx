import React, { useState } from 'react';
import { FaPhone, FaSms, FaClock, FaUsers, FaStar, FaCheckCircle, FaBan } from 'react-icons/fa';

interface Reservation {
  id: string;
  name: string;
  partySize: number;
  time: string;
  phone: string;
  status: 'confirmed' | 'seated' | 'cancelled' | 'no-show';
  source: 'online' | 'phone' | 'walk-in';
  specialRequests?: string;
  isVip: boolean;
}

const ReservationsView: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([
    { id: '1', name: 'Johnson Party', partySize: 4, time: '18:30', phone: '555-0101', status: 'confirmed', source: 'online', isVip: true },
    { id: '2', name: 'Smith Dinner', partySize: 2, time: '19:00', phone: '555-0202', status: 'confirmed', source: 'phone', specialRequests: 'Anniversary - quiet corner', isVip: false },
    { id: '3', name: 'Williams Group', partySize: 8, time: '19:30', phone: '555-0303', status: 'seated', source: 'online', isVip: false },
    { id: '4', name: 'Brown Family', partySize: 5, time: '20:00', phone: '555-0404', status: 'confirmed', source: 'walk-in', specialRequests: 'High chair needed', isVip: false },
  ]);

  const handleAction = (id: string, action: 'seat' | 'cancel' | 'no-show') => {
    // Mock action handler
    console.log(`Action ${action} for reservation ${id}`);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'confirmed': return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Confirmed</span>;
      case 'seated': return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Seated</span>;
      case 'cancelled': return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">Cancelled</span>;
      case 'no-show': return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">No Show</span>;
      default: return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Today's Reservations</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          + New Reservation
        </button>
      </div>

      {/* Horizontal Timeline View */}
      <div className="mb-6 overflow-x-auto pb-2">
        <div className="flex space-x-4 min-w-max">
          {['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'].map(time => (
            <div key={time} className="flex flex-col items-center">
              <div className="text-sm font-medium text-gray-500 mb-2">{time}</div>
              <div className="w-px h-8 bg-gray-200"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reservations.map(res => (
          <div key={res.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow relative bg-white">
            {res.isVip && (
              <div className="absolute top-2 right-2 text-yellow-500" title="VIP Customer">
                <FaStar />
              </div>
            )}
            
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-gray-800">{res.name}</h3>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                  <FaUsers className="mr-1" size={12} /> {res.partySize} Guests
                </p>
              </div>
              {getStatusBadge(res.status)}
            </div>

            <div className="flex items-center text-gray-600 mb-3">
              <FaClock className="mr-2 text-blue-500" />
              <span className="font-medium">{res.time}</span>
              <span className="mx-2 text-gray-300">|</span>
              <span className="text-sm capitalize bg-gray-100 px-2 py-0.5 rounded">{res.source}</span>
            </div>

            {res.specialRequests && (
              <div className="bg-yellow-50 text-yellow-800 text-xs p-2 rounded mb-3">
                <strong>Note:</strong> {res.specialRequests}
              </div>
            )}

            <div className="flex space-x-2 mt-4 pt-3 border-t border-gray-100">
              <button className="flex-1 flex items-center justify-center space-x-1 bg-green-50 text-green-700 py-1.5 rounded hover:bg-green-100">
                <FaCheckCircle />
                <span>Seat</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-1 bg-gray-50 text-gray-700 py-1.5 rounded hover:bg-gray-100">
                <FaPhone />
              </button>
              <button className="flex-1 flex items-center justify-center space-x-1 bg-blue-50 text-blue-700 py-1.5 rounded hover:bg-blue-100">
                <FaSms />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReservationsView;
