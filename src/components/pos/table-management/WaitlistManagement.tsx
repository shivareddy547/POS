import React, { useState } from 'react';
import { FaUser, FaUsers, FaPhone, FaClock, FaCheck, FaTimes, FaTrash, FaExclamation } from 'react-icons/fa';

interface WaitlistEntry {
  id: string;
  customerName: string;
  phone: string;
  partySize: number;
  waitTime: number; // in minutes
  status: 'waiting' | 'seated' | 'cancelled';
  notes: string;
  estimatedSeatingTime: string;
  timestamp: string;
}

const WaitlistManagement: React.FC = () => {
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([
    { id: '1', customerName: 'Michael Brown', phone: '555-0201', partySize: 3, waitTime: 15, status: 'waiting', notes: 'First time customer', estimatedSeatingTime: '19:45', timestamp: '19:30' },
    { id: '2', customerName: 'Jennifer Lee', phone: '555-0202', partySize: 2, waitTime: 25, status: 'waiting', notes: 'Prefers booth', estimatedSeatingTime: '19:55', timestamp: '19:20' },
    { id: '3', customerName: 'David Wilson', phone: '555-0203', partySize: 4, waitTime: 10, status: 'waiting', notes: 'Celebrating anniversary', estimatedSeatingTime: '19:40', timestamp: '19:35' },
    { id: '4', customerName: 'Lisa Taylor', phone: '555-0204', partySize: 5, waitTime: 35, status: 'seated', notes: '', estimatedSeatingTime: '19:25', timestamp: '19:10' },
  ]);

  const [newEntry, setNewEntry] = useState({
    customerName: '',
    phone: '',
    partySize: 2,
    notes: ''
  });

  const handleAddToWaitlist = () => {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const estimatedTime = new Date(now.getTime() + 30 * 60000); // 30 minutes later
    const estimatedSeatingTime = `${estimatedTime.getHours().toString().padStart(2, '0')}:${estimatedTime.getMinutes().toString().padStart(2, '0')}`;

    const entry: WaitlistEntry = {
      id: Date.now().toString(),
      ...newEntry,
      waitTime: 0,
      status: 'waiting',
      estimatedSeatingTime,
      timestamp: currentTime
    };

    setWaitlist([...waitlist, entry]);
    setNewEntry({
      customerName: '',
      phone: '',
      partySize: 2,
      notes: ''
    });
  };

  const handleUpdateStatus = (id: string, status: WaitlistEntry['status']) => {
    setWaitlist(waitlist.map(entry =>
      entry.id === id ? { ...entry, status } : entry
    ));
  };

  const handleRemoveEntry = (id: string) => {
    setWaitlist(waitlist.filter(entry => entry.id !== id));
  };

  const updateWaitTimes = () => {
    setWaitlist(waitlist.map(entry =>
      entry.status === 'waiting' ? { ...entry, waitTime: entry.waitTime + 5 } : entry
    ));
  };

  const getStatusColor = (status: WaitlistEntry['status']) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-800';
      case 'seated': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: WaitlistEntry['status']) => {
    switch (status) {
      case 'waiting': return 'Waiting';
      case 'seated': return 'Seated';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const waitingEntries = waitlist.filter(entry => entry.status === 'waiting');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Waitlist Management</h2>
        <div className="flex space-x-4">
          <button 
            onClick={updateWaitTimes}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg flex items-center"
          >
            <FaClock className="mr-2" /> Update Wait Times
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
            <FaUser className="mr-2" /> {waitingEntries.length} Waiting
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Party Size</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Wait Time</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estimated Seating</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {waitlist.map(entry => (
                    <tr key={entry.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{entry.customerName}</div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <FaPhone className="mr-1 text-xs" /> {entry.phone}
                        </div>
                        {entry.notes && (
                          <div className="text-xs text-gray-500 mt-1">
                            <FaExclamation className="inline mr-1" /> {entry.notes}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <FaUsers className="mr-2 text-gray-500" />
                          <span className="font-medium">{entry.partySize}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <FaClock className="mr-2 text-gray-500" />
                          <span className={`font-medium ${entry.waitTime > 30 ? 'text-red-600' : 'text-gray-800'}`}>
                            {entry.waitTime} min
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-gray-900">{entry.estimatedSeatingTime}</div>
                        <div className="text-xs text-gray-500">Arrived: {entry.timestamp}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(entry.status)}`}>
                          {getStatusText(entry.status)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex space-x-2">
                          {entry.status === 'waiting' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(entry.id, 'seated')}
                                className="text-green-600 hover:text-green-800"
                                title="Mark as Seated"
                              >
                                <FaCheck />
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(entry.id, 'cancelled')}
                                className="text-red-600 hover:text-red-800"
                                title="Cancel"
                              >
                                <FaTimes />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => handleRemoveEntry(entry.id)}
                            className="text-gray-600 hover:text-gray-800"
                            title="Remove"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {waitlist.length === 0 && (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
              <FaUser className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No customers on waitlist</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4">Add to Waitlist</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input
                  type="text"
                  value={newEntry.customerName}
                  onChange={(e) => setNewEntry({ ...newEntry, customerName: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={newEntry.phone}
                  onChange={(e) => setNewEntry({ ...newEntry, phone: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="555-0101"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Party Size</label>
                <select
                  value={newEntry.partySize}
                  onChange={(e) => setNewEntry({ ...newEntry, partySize: parseInt(e.target.value) })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
                <textarea
                  value={newEntry.notes}
                  onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  rows={2}
                  placeholder="Special requests, celebrations, etc."
                />
              </div>
              <button
                onClick={handleAddToWaitlist}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center"
              >
                <FaUser className="mr-2" /> Add to Waitlist
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">Waitlist Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Waiting:</span>
                <span className="font-bold text-blue-600">{waitingEntries.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Average Wait Time:</span>
                <span className="font-bold text-yellow-600">
                  {waitingEntries.length > 0 
                    ? Math.round(waitingEntries.reduce((sum, entry) => sum + entry.waitTime, 0) / waitingEntries.length) 
                    : 0} min
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Longest Wait:</span>
                <span className="font-bold text-red-600">
                  {waitingEntries.length > 0 
                    ? Math.max(...waitingEntries.map(entry => entry.waitTime)) 
                    : 0} min
                </span>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-bold text-yellow-800 mb-2">Waitlist Tips</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Update wait times every 5-10 minutes</li>
              <li>• Seat parties in order of arrival</li>
              <li>• Notify customers when tables are ready</li>
              <li>• Keep wait times under 45 minutes when possible</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitlistManagement;
