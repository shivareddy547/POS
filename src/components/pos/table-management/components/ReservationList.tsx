import React from 'react';

interface Reservation {
  id: string;
  customerName: string;
  partySize: number;
  phone: string;
  time: string;
  date: string;
  table: string;
  status: string;
  specialRequests: string;
}

interface ReservationListProps {
  reservations: Reservation[];
}

const ReservationList: React.FC<ReservationListProps> = ({ reservations }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-semibold mb-4">Today's Reservations</h3>
      {reservations.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No reservations for today</p>
      ) : (
        <div className="space-y-3">
          {reservations.map(reservation => (
            <div key={reservation.id} className="p-3 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium">{reservation.customerName}</div>
                  <div className="text-sm text-gray-600">
                    Party of {reservation.partySize} • {reservation.time} • Table {reservation.table}
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(reservation.status)}`}>
                  {reservation.status}
                </span>
              </div>
              <div className="mt-2 text-sm text-gray-600">
                <div>📞 {reservation.phone}</div>
                {reservation.specialRequests && (
                  <div className="mt-1">📝 {reservation.specialRequests}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReservationList;
