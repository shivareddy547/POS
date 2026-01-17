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

interface WaitlistStatsProps {
  waitlist: WaitlistEntry[];
}

const WaitlistStats: React.FC<WaitlistStatsProps> = ({ waitlist }) => {
  const totalCustomers = waitlist.reduce((sum, entry) => sum + entry.partySize, 0);
  const averageWaitTime = waitlist.length > 0
    ? Math.round(waitlist.reduce((sum, entry) => sum + entry.waitTime, 0) / waitlist.length)
    : 0;
  
  const statusCounts = waitlist.reduce((counts, entry) => {
    counts[entry.status] = (counts[entry.status] || 0) + 1;
    return counts;
  }, {} as Record<string, number>);
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-semibold mb-4">Waitlist Statistics</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{waitlist.length}</div>
          <div className="text-sm text-gray-600">Total Parties</div>
        </div>
        <div className="p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{totalCustomers}</div>
          <div className="text-sm text-gray-600">Total Customers</div>
        </div>
        <div className="p-3 bg-orange-50 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">{averageWaitTime}</div>
          <div className="text-sm text-gray-600">Avg Wait (min)</div>
        </div>
        <div className="p-3 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">
            {waitlist.length > 0 ? Math.max(...waitlist.map(e => e.waitTime)) : 0}
          </div>
          <div className="text-sm text-gray-600">Max Wait (min)</div>
        </div>
      </div>
      
      <div className="mt-6">
        <h4 className="font-medium text-gray-700 mb-2">Status Distribution</h4>
        <div className="space-y-2">
          {Object.entries(statusCounts).map(([status, count]) => (
            <div key={status} className="flex justify-between items-center">
              <span className="text-sm text-gray-600 capitalize">{status}</span>
              <span className="font-medium">{count} parties</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WaitlistStats;
