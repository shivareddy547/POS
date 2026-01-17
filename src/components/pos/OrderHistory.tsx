import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaCalendarAlt, FaReceipt, FaRedo, FaFileExport, FaPrint } from 'react-icons/fa';
import { FaUtensils, FaShoppingBag, FaTruck } from 'react-icons/fa';

interface HistoricalOrder {
  id: string;
  orderNumber: string;
  date: string;
  time: string;
  type: 'dine-in' | 'takeaway' | 'delivery';
  customer: string;
  itemsCount: number;
  totalAmount: number;
  status: 'completed' | 'cancelled' | 'refunded';
  paymentMethod: string;
  staffName: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
}

const OrderHistory: React.FC = () => {
  const [orders, setOrders] = useState<HistoricalOrder[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<HistoricalOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('today');
  const [selectedOrder, setSelectedOrder] = useState<HistoricalOrder | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sample data
  const sampleOrders: HistoricalOrder[] = [
    {
      id: '1',
      orderNumber: 'ORD-0991',
      date: '2023-10-28',
      time: '18:30',
      type: 'dine-in',
      customer: 'John Doe',
      itemsCount: 4,
      totalAmount: 78.95,
      status: 'completed',
      paymentMethod: 'Credit Card',
      staffName: 'Alex Johnson',
      items: [
        { name: 'Beef Steak', quantity: 1, price: 24.99 },
        { name: 'Wine', quantity: 2, price: 19.98 },
        { name: 'Caesar Salad', quantity: 1, price: 8.99 },
        { name: 'Chocolate Cake', quantity: 1, price: 7.99 }
      ]
    },
    {
      id: '2',
      orderNumber: 'ORD-0992',
      date: '2023-10-28',
      time: '19:15',
      type: 'delivery',
      customer: 'Sarah Williams',
      itemsCount: 3,
      totalAmount: 42.97,
      status: 'completed',
      paymentMethod: 'Cash',
      staffName: 'Maria Garcia',
      items: [
        { name: 'Vegetable Curry', quantity: 2, price: 29.98 },
        { name: 'Fresh Juice', quantity: 1, price: 4.99 }
      ]
    },
    {
      id: '3',
      orderNumber: 'ORD-0993',
      date: '2023-10-27',
      time: '20:45',
      type: 'takeaway',
      customer: 'Michael Brown',
      itemsCount: 2,
      totalAmount: 21.98,
      status: 'cancelled',
      paymentMethod: 'Credit Card',
      staffName: 'Alex Johnson',
      items: [
        { name: 'Chicken Alfredo', quantity: 1, price: 16.99 },
        { name: 'Garlic Bread', quantity: 1, price: 4.99 }
      ]
    },
    {
      id: '4',
      orderNumber: 'ORD-0994',
      date: '2023-10-27',
      time: '14:20',
      type: 'dine-in',
      customer: 'Robert Johnson',
      itemsCount: 5,
      totalAmount: 65.93,
      status: 'completed',
      paymentMethod: 'Debit Card',
      staffName: 'James Wilson',
      items: [
        { name: 'Grilled Salmon', quantity: 2, price: 37.98 },
        { name: 'Spring Rolls', quantity: 1, price: 6.99 },
        { name: 'Coffee', quantity: 2, price: 6.98 }
      ]
    },
    {
      id: '5',
      orderNumber: 'ORD-0995',
      date: '2023-10-26',
      time: '12:45',
      type: 'delivery',
      customer: 'Emily Davis',
      itemsCount: 3,
      totalAmount: 38.97,
      status: 'refunded',
      paymentMethod: 'Credit Card',
      staffName: 'Maria Garcia',
      items: [
        { name: 'Ice Cream Sundae', quantity: 3, price: 17.97 }
      ]
    },
    {
      id: '6',
      orderNumber: 'ORD-0996',
      date: '2023-10-26',
      time: '13:30',
      type: 'takeaway',
      customer: 'David Miller',
      itemsCount: 4,
      totalAmount: 52.96,
      status: 'completed',
      paymentMethod: 'Cash',
      staffName: 'Alex Johnson',
      items: [
        { name: 'Beef Steak', quantity: 1, price: 24.99 },
        { name: 'Tiramisu', quantity: 2, price: 17.98 },
        { name: 'Coca Cola', quantity: 1, price: 2.99 }
      ]
    }
  ];

  // Add more sample orders to reach 20
  const generateMoreOrders = () => {
    const moreOrders: HistoricalOrder[] = [];
    for (let i = 7; i <= 20; i++) {
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 7));
      moreOrders.push({
        id: `${i}`,
        orderNumber: `ORD-0${990 + i}`,
        date: date.toISOString().split('T')[0],
        time: `${Math.floor(Math.random() * 12) + 12}:${Math.random() > 0.5 ? '30' : '45'}`,
        type: ['dine-in', 'takeaway', 'delivery'][Math.floor(Math.random() * 3)] as any,
        customer: ['Emma Wilson', 'Chris Taylor', 'Lisa Anderson', 'Mark Thompson'][Math.floor(Math.random() * 4)],
        itemsCount: Math.floor(Math.random() * 5) + 1,
        totalAmount: Math.floor(Math.random() * 100) + 20,
        status: ['completed', 'cancelled', 'refunded'][Math.floor(Math.random() * 3)] as any,
        paymentMethod: ['Credit Card', 'Cash', 'Debit Card'][Math.floor(Math.random() * 3)],
        staffName: ['Alex Johnson', 'Maria Garcia', 'James Wilson'][Math.floor(Math.random() * 3)],
        items: [
          { name: 'Sample Item', quantity: 1, price: 10.00 }
        ]
      });
    }
    return [...sampleOrders, ...moreOrders];
  };

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [orders, searchQuery, statusFilter, typeFilter]);

  const loadOrders = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const allOrders = generateMoreOrders();
      setOrders(allOrders);
      setFilteredOrders(allOrders);
      setLoading(false);
    }, 1500);
  };

  const applyFilters = () => {
    let filtered = orders;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(order =>
        order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    // Apply type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(order => order.type === typeFilter);
    }

    // Apply date range filter (simplified)
    if (dateRange === 'today') {
      const today = new Date().toISOString().split('T')[0];
      filtered = filtered.filter(order => order.date === today);
    } else if (dateRange === 'yesterday') {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      filtered = filtered.filter(order => order.date === yesterdayStr);
    }

    setFilteredOrders(filtered);
  };

  const handleViewReceipt = (order: HistoricalOrder) => {
    setSelectedOrder(order);
    setShowReceipt(true);
  };

  const handleReorder = (order: HistoricalOrder) => {
    alert(`Reordering ${order.orderNumber}. This would add items to a new order.`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOrderTypeIcon = (type: string) => {
    switch (type) {
      case 'dine-in': return <FaUtensils />;
      case 'takeaway': return <FaShoppingBag />;
      case 'delivery': return <FaTruck />;
      default: return null;
    }
  };

  const calculateStatistics = () => {
    const completedOrders = orders.filter(o => o.status === 'completed');
    const totalRevenue = completedOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    const avgOrderValue = completedOrders.length > 0 ? totalRevenue / completedOrders.length : 0;

    return {
      totalOrders: orders.length,
      completedOrders: completedOrders.length,
      totalRevenue,
      avgOrderValue
    };
  };

  const stats = calculateStatistics();

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-gray-800">Order History</h2>
        <p className="text-gray-600">Browse past orders and receipts</p>
      </div>

      <div className="p-6">
        {/* Summary Statistics */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-700">{stats.totalOrders}</div>
            <div className="text-sm text-blue-600 font-medium">Total Orders</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-700">{stats.completedOrders}</div>
            <div className="text-sm text-green-600 font-medium">Completed</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-700">${stats.totalRevenue.toFixed(2)}</div>
            <div className="text-sm text-purple-600 font-medium">Total Revenue</div>
          </div>
          <div className="bg-teal-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-teal-700">${stats.avgOrderValue.toFixed(2)}</div>
            <div className="text-sm text-teal-600 font-medium">Avg Order Value</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by order number or customer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
            <div className="flex space-x-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="refunded">Refunded</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Types</option>
                <option value="dine-in">Dine-in</option>
                <option value="takeaway">Takeaway</option>
                <option value="delivery">Delivery</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['today', 'yesterday', 'last-7-days', 'this-month'] as const).map(range => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-lg ${dateRange === range ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {range.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
              </button>
            ))}
            <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
              <FaCalendarAlt className="mr-2" />
              Custom Range
            </button>
          </div>
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading order history...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No orders found matching your criteria
          </div>
        ) : (
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left font-medium text-gray-700">Order #</th>
                  <th className="p-4 text-left font-medium text-gray-700">Date/Time</th>
                  <th className="p-4 text-left font-medium text-gray-700">Type</th>
                  <th className="p-4 text-left font-medium text-gray-700">Customer</th>
                  <th className="p-4 text-left font-medium text-gray-700">Items</th>
                  <th className="p-4 text-left font-medium text-gray-700">Amount</th>
                  <th className="p-4 text-left font-medium text-gray-700">Status</th>
                  <th className="p-4 text-left font-medium text-gray-700">Payment</th>
                  <th className="p-4 text-left font-medium text-gray-700">Staff</th>
                  <th className="p-4 text-left font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredOrders.slice(0, 10).map(order => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <div className="font-medium text-blue-600">{order.orderNumber}</div>
                    </td>
                    <td className="p-4">
                      <div>{order.date}</div>
                      <div className="text-sm text-gray-600">{order.time}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        {getOrderTypeIcon(order.type)}
                        <span className="ml-2 capitalize">{order.type}</span>
                      </div>
                    </td>
                    <td className="p-4">{order.customer}</td>
                    <td className="p-4">{order.itemsCount} items</td>
                    <td className="p-4">
                      <div className="font-bold">${order.totalAmount.toFixed(2)}</div>
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm">{order.paymentMethod}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm">{order.staffName}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleViewReceipt(order)}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded hover:bg-blue-200"
                        >
                          <FaReceipt />
                        </button>
                        <button
                          onClick={() => handleReorder(order)}
                          className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200"
                        >
                          <FaRedo />
                        </button>
                        <button
                          onClick={() => alert(`Exporting ${order.orderNumber}`)}
                          className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300"
                        >
                          <FaFileExport />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 border-t bg-gray-50 flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Showing {Math.min(10, filteredOrders.length)} of {filteredOrders.length} orders
              </div>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                  Previous
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Receipt Modal */}
      {showReceipt && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Receipt - {selectedOrder.orderNumber}</h3>
                <button
                  onClick={() => setShowReceipt(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Receipt Content */}
              <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">BlueApp Restaurant</h2>
                  <p className="text-gray-600">123 Main Street, City, State 12345</p>
                  <p className="text-gray-600">Phone: (555) 123-4567</p>
                </div>

                <div className="mb-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-600">Order #</div>
                      <div className="font-bold">{selectedOrder.orderNumber}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Date</div>
                      <div className="font-bold">{selectedOrder.date} {selectedOrder.time}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Customer</div>
                      <div className="font-bold">{selectedOrder.customer}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Type</div>
                      <div className="font-bold capitalize">{selectedOrder.type}</div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-bold text-gray-700 mb-3">Order Items</h4>
                  <div className="border rounded-lg">
                    <div className="p-3 bg-gray-50 font-medium text-gray-700">
                      <div className="grid grid-cols-4 gap-4">
                        <div>Item</div>
                        <div>Qty</div>
                        <div>Price</div>
                        <div>Total</div>
                      </div>
                    </div>
                    <div className="divide-y">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="p-3 grid grid-cols-4 gap-4">
                          <div>{item.name}</div>
                          <div>{item.quantity}</div>
                          <div>${item.price.toFixed(2)}</div>
                          <div>${(item.price * item.quantity).toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (8.5%):</span>
                      <span>${(selectedOrder.totalAmount * 0.085).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service Charge (10%):</span>
                      <span>${(selectedOrder.totalAmount * 0.10).toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Grand Total:</span>
                        <span>${(selectedOrder.totalAmount * 1.185).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-bold text-gray-700 mb-2">Payment Information</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Method</div>
                      <div className="font-bold">{selectedOrder.paymentMethod}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Status</div>
                      <div className="font-bold capitalize">{selectedOrder.status}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Staff</div>
                      <div className="font-bold">{selectedOrder.staffName}</div>
                    </div>
                  </div>
                </div>

                <div className="text-center text-gray-500 text-sm">
                  Thank you for dining with us!
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-6">
                <button
                  onClick={() => setShowReceipt(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                  Close
                </button>
                <button
                  onClick={() => alert('Printing receipt...')}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center"
                >
                  <FaPrint className="mr-2" />
                  Print Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
