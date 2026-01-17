import React from 'react';

interface ReservationCalendarProps {
  viewMode: 'day' | 'week' | 'month' | 'timeline';
  selectedDate: Date;
  reservations: any[];
  onDateChange: (date: Date) => void;
}

const ReservationCalendar: React.FC<ReservationCalendarProps> = ({
  viewMode,
  selectedDate,
  reservations,
  onDateChange
}) => {
  return (
    <div className="p-4 border border-gray-300 rounded-lg">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Reservation Calendar ({viewMode} view)</h3>
        <p className="text-gray-600">Selected: {selectedDate.toLocaleDateString()}</p>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="p-2 border rounded text-center">
              <div className="font-medium">Day {i + 1}</div>
              <div className="text-sm text-gray-500">Reservations: {Math.floor(Math.random() * 3)}</div>
            </div>
          ))}
        </div>
        <button 
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={() => onDateChange(new Date())}
        >
          Today
        </button>
      </div>
    </div>
  );
};

export default ReservationCalendar;
