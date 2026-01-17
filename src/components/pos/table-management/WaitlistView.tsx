import React, { useState } from 'react';
import { FaSms, FaBell, FaUserPlus, FaTrash, FaChair, FaClock, FaUsers } from 'react-icons/fa';

interface WaitlistItem {
  id: string;
  name: string;
  partySize: number;
  waitTime: number; // in minutes
  phone: string;
  status: 'waiting' | 'notified' | 'seated';
  notes?: string;
  quotedTime: string;
}

const WaitlistView: React.FC = () => {
  const [waitlist, setWaitlist] = useState<WaitlistItem[]>([
    { id: '1', name: 'Alice Walker', partySize: 2, waitTime: 15, phone: '555-9999', status: 'waiting', quotedTime: '20-30 min' },
    { id: '2', name: 'Bob Martin', partySize: 4, waitTime: 5, phone: '555-8888', status: 'notified', quotedTime: '15-20 min' },
    { id: '3', name: 'Charlie Davis', partySize: 6, waitTime: 35, phone: '555-7777', status: 'waiting', quotedTime: '45-60 min', notes: 'Gluten allergy' },
  ]);

  const notifyGuest = (id: string) => {
    setWaitlist(prev => prev.map(item => 
      item.id === id ? { ...item, status: 'notified' as const } : item
    ));
  };

  const seatGuest = (id: string) => {
    setWaitlist(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Waitlist Queue</h2>
          <p className="text-sm text-gray-500">{waitlist.length} parties waiting</p>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <FaUserPlus />
          <span>Add Party</span>
        </button>
      </div>

      <div className="space-y-4">
        {waitlist.map((guest, index) => (
          <div key={guest.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors">
            <div className="flex items-center space-x-4">
              <div className="flex flex-col items-center justify-center w-10 h-10 bg-white rounded-full shadow-sm border border-gray-200 font-bold text-gray-600">
                {index + 1}
              </div>
              <div>
                <h3 className="font-bold text-gray-800">{guest.name}</h3>
                <div className="flex items-center space-x-3 text-sm text-gray-500 mt-1">
                  <span className="flex items-center">
                    <FaUsers className="mr-1" size={12} /> {guest.partySize}
                  </span>
                  <span className="flex items-center">
                    <FaClock className="mr-1" size={12} /> Waited {guest.waitTime}m
                  </span>
                  {guest.notes && (
                    <span className="text-yellow-600 italic">"Note: {guest.notes}"</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-gray-500">Quoted</p>
                <p className="font-medium text-gray-800">{guest.quotedTime}</p>
              </div>

              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                guest.status === 'notified' ? 'bg-orange-100 text-orange-700' : 'bg-gray-200 text-gray-600'
              }`}>
                {guest.status}
              </div>

              <div className="flex space-x-2">
                {guest.status === 'waiting' && (
                  <button 
                    onClick={() => notifyGuest(guest.id)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                    title="Send Notification"
                  >
                    <FaSms />
                  </button>
                )}
                <button 
                  onClick={() => seatGuest(guest.id)}
                  className="flex items-center space-x-1 bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 transition-colors"
                >
                  <FaChair />
                  <span className="hidden sm:inline">Seat</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {waitlist.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <FaBell className="mx-auto text-4xl mb-3 opacity-50" />
          <p>Waitlist is clear</p>
        </div>
      )}
    </div>
  );
};

export default WaitlistView;
