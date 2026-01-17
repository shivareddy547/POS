import React from 'react';

interface WaitlistEntry {
  id: string;
  customerName: string;
  partySize: number;
  phone: string;
  checkInTime: string;
  waitTime: number;
  status: string;
  preferences: string;
  notes: string;
}

interface WaitlistQueueProps {
  waitlist: WaitlistEntry[];
  onUpdateStatus: (id: string, status: string) => void;
  onRemove: (id: string) => void;
}

const WaitlistQueue: React.FC<WaitlistQueueProps> = ({
  waitlist,
  onUpdateStatus,
  onRemove
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-orange-100 text-orange-800';
      case 'seated': return 'bg-green-100 text-green-800';
      case 'nearby': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-semibold mb-4">Current Waitlist</h3>
      {waitlist.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Waitlist is empty</p>
      ) : (
        <div className="space-y-3">
          {waitlist.map(entry => (
            <div key={entry.id} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium">{entry.customerName}</div>
                  <div className="text-sm text-gray-600">
                    Party of {entry.partySize} • Check-in: {entry.checkInTime}
                  </div>
                  <div className="mt-1 text-sm">
                    <span className="font-medium">Wait time:</span> {entry.waitTime} minutes
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(entry.status)}`}>
                    {entry.status}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onUpdateStatus(entry.id, 'seated')}
                      className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
                    >
                      Seat
                    </button>
                    <button
                      onClick={() => onRemove(entry.id)}
                      className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-600">
                <div>📞 {entry.phone}</div>
                {entry.preferences && (
                  <div className="mt-1">📍 {entry.preferences}</div>
                )}
                {entry.notes && (
                  <div className="mt-1">📝 {entry.notes}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WaitlistQueue;
