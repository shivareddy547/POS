import React, { useState } from 'react';
import { FaCalendar, FaUser, FaUsers, FaPhone, FaEnvelope, FaCheck, FaTimes, FaEdit, FaTrash } from 'react-icons/fa';

interface Reservation {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  partySize: number;
  reservationDate: string;
  reservationTime: string;
  tableId: string;
  tableName: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  specialRequests: string;
}

const ReservationsSystem: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([
    { id: '1', customerName: 'John Smith', phone: '555-0101', email: 'john@example.com', partySize: 4, reservationDate: '2024-01-15', reservationTime: '19:00', tableId: '1', tableName: 'Table 1', status: 'confirmed', specialRequests: 'Window seat preferred' },
    { id: '2', customerName: 'Sarah Johnson', phone: '555-0102', email: 'sarah@example.com', partySize: 2, reservationDate: '2024-01-15', reservationTime: '18:30', tableId: '2', tableName: 'Table 2', status: 'pending', specialRequests: 'Birthday celebration' },
    { id: '3', customerName: 'Robert Chen', phone: '555-0103', email: 'robert@example.com', partySize: 6, reservationDate: '2024-01-16', reservationTime: '20:00', tableId: '3', tableName: 'Table 3', status: 'confirmed', specialRequests: 'Allergies: nuts' },
    { id: '4', customerName: 'Maria Garcia', phone: '555-0104', email: 'maria@example.com', partySize: 3, reservationDate: '2024-01-15', reservationTime: '19:30', tableId: '4', tableName: 'Table 4', status: 'cancelled', specialRequests: '' },
  ]);

  const [newReservation, setNewReservation] = useState({
    customerName: '',
    phone: '',
    email: '',
    partySize: 2,
    reservationDate: new Date().toISOString().split('T')[0],
    reservationTime: '19:00',
    tableId: '',
    tableName: '',
    specialRequests: ''
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const handleAddReservation = () => {
    const reservation: Reservation = {
      id: Date.now().toString(),
      ...newReservation,
      status: 'pending',
      tableName: newReservation.tableId ? `Table ${newReservation.tableId}` : 'To be assigned'
    };

    setReservations([...reservations, reservation]);
    setNewReservation({
      customerName: '',
      phone: '',
      email: '',
      partySize: 2,
      reservationDate: new Date().toISOString().split('T')[0],
      reservationTime: '19:00',
      tableId: '',
      tableName: '',
      specialRequests: ''
    });
  };

  const handleUpdateReservation = (id: string, updates: Partial<Reservation>) => {
    setReservations(reservations.map(res =>
      res.id === id ? { ...res, ...updates } : res
    ));
    setEditingId(null);
  };

  const handleDeleteReservation = (id: string) => {
    setReservations(reservations.filter(res => res.id !== id));
  };

  const getStatusColor = (status: Reservation['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: Reservation['status']) => {
    switch (status) {
      case 'confirmed': return 'Confirmed';
      case 'pending': return 'Pending';
      case 'cancelled': return 'Cancelled';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  const filteredReservations = filterStatus === 'all' 
    ? reservations 
    : reservations.filter(res => res.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Reservations System</h2>
        <div className="flex space-x-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2"
          >
            <option value="all">All Reservations</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
            <FaCalendar className="mr-2" /> Today: {filteredReservations.length}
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
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Party Size</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Table</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredReservations.map(reservation => (
                    <tr key={reservation.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{reservation.customerName}</div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <FaPhone className="mr-1 text-xs" /> {reservation.phone}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{reservation.reservationDate}</div>
                        <div className="text-sm text-gray-500">{reservation.reservationTime}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <FaUsers className="mr-2 text-gray-500" />
                          <span className="font-medium">{reservation.partySize}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                          {reservation.tableName}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                          {getStatusText(reservation.status)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex space-x-2">
                          {reservation.status === 'pending' && (
                            <button
                              onClick={() => handleUpdateReservation(reservation.id, { status: 'confirmed' })}
                              className="text-green-600 hover:text-green-800"
                              title="Confirm"
                            >
                              <FaCheck />
                            </button>
                          )}
                          <button
                            onClick={() => setEditingId(reservation.id === editingId ? null : reservation.id)}
                            className="text-blue-600 hover:text-blue-800"
                            title="Edit"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDeleteReservation(reservation.id)}
                            className="text-red-600 hover:text-red-800"
                            title="Delete"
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

          {filteredReservations.length === 0 && (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
              <FaCalendar className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No reservations found for the selected filter</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4">Create New Reservation</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input
                  type="text"
                  value={newReservation.customerName}
                  onChange={(e) => setNewReservation({ ...newReservation, customerName: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="Enter customer name"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={newReservation.phone}
                    onChange={(e) => setNewReservation({ ...newReservation, phone: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    placeholder="555-0101"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={newReservation.email}
                    onChange={(e) => setNewReservation({ ...newReservation, email: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    placeholder="customer@example.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={newReservation.reservationDate}
                    onChange={(e) => setNewReservation({ ...newReservation, reservationDate: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  <input
                    type="time"
                    value={newReservation.reservationTime}
                    onChange={(e) => setNewReservation({ ...newReservation, reservationTime: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Party Size</label>
                <select
                  value={newReservation.partySize}
                  onChange={(e) => setNewReservation({ ...newReservation, partySize: parseInt(e.target.value) })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                <textarea
                  value={newReservation.specialRequests}
                  onChange={(e) => setNewReservation({ ...newReservation, specialRequests: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  rows={3}
                  placeholder="Allergies, celebrations, seating preferences..."
                />
              </div>
              <button
                onClick={handleAddReservation}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center"
              >
                <FaCalendar className="mr-2" /> Create Reservation
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">Reservations Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {reservations.filter(r => r.status === 'confirmed').length}
                </div>
                <div className="text-sm text-gray-600">Confirmed</div>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {reservations.filter(r => r.status === 'pending').length}
                </div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationsSystem;
