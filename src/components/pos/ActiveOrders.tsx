import React, { useState, useEffect } from 'react';
import { FaClock, FaCheckCircle, FaUtensils, FaShoppingBag, FaTruck, FaRedo, FaEye, FaTimes, FaPlay } from 'react-icons/fa';

interface Order {
  id: string;
  orderNumber: string;
  type: 'dine-in' | 'takeaway' | 'delivery';
  tableNumber?: string;
  customerName?: string;
  itemsCount: number;
  totalAmount: number;
  status: 'preparing' | 'ready' | 'served';
  timeElapsed: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
}

const ActiveOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'all' | 'preparing' | 'ready' | 'served'>('all');
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Sample data
  const sampleOrders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD-1001',
      type: 'dine-in',
      tableNumber: 'T2',
      itemsCount: 3,
      totalAmount: 45.97,
      status: 'preparing',
      timeElapsed: '15 min',
      items: [
        { name: 'Spring Rolls', quantity: 1, price: 6.99 },
        { name: 'Grilled Salmon', quantity: 1, price: 18.99 },
        { name: 'Coca Cola', quantity: 2, price: 5.98 }
      ]
    },
    {
      id: '2',
      orderNumber: 'ORD-1002',
      type: 'takeaway',
      customerName: 'Jane Smith',
      itemsCount: 2,
      totalAmount: 22.98,
      status: 'ready',
      timeElapsed: '25 min',
      items: [
        { name: 'Chicken Alfredo', quantity: 1, price: 16.99 },
        { name: 'Garlic Bread', quantity: 1, price: 4.99 }
      ]
    },
    {
      id: '3',
      orderNumber: 'ORD-1003',
      type: 'delivery',
      customerName: 'Robert Johnson',
      itemsCount: 4,
      totalAmount: 58.95,
      status: 'preparing',
      timeElapsed: '10 min',
      items: [
        { name: 'Beef Steak', quantity: 1, price: 24.99 },
        { name: 'Caesar Salad', quantity: 1, price: 8.99 },
        { name: 'Chocolate Cake', quantity: 1, price: 7.99 },
        { name: 'Wine', quantity: 1, price: 9.99 }
      ]
    },
    {
      id: '4',
      orderNumber: 'ORD-1004',
      type: 'dine-in',
      tableNumber: 'T5',
      itemsCount: 1,
      totalAmount: 16.99,
      status: 'served',
      timeElapsed: '35 min',
      items: [
        { name: 'Vegetable Curry', quantity: 1, price: 14.99 }
      ]
    },
    {
      id: '5',
      orderNumber: 'ORD-1005',
      type: 'takeaway',
      customerName: 'Sarah Williams',
      itemsCount: 3,
      totalAmount: 28.47,
      status: 'ready',
      timeElapsed: '20 min',
      items: [
        { name: 'Ice Cream Sundae', quantity: 2, price: 11.98 },
        { name: 'Coffee', quantity: 1, price: 3.49 }
      ]
    },
    {
      id: '6',
      orderNumber: 'ORD-1006',
      type: 'delivery',
      customerName: 'Michael Brown',
      itemsCount: 2,
      totalAmount: 11.98,
      status: 'preparing',
      timeElapsed: '5 min',
      items: [
        { name: 'Fresh Juice', quantity: 2, price: 9.98 }
      ]
    }
  ];

  useEffect(() => {
    loadOrders();
    // Simulate auto-refresh every 30 seconds
    const interval = setInterval(() => {
      updateTimestamp();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadOrders = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setOrders(sampleOrders);
      updateTimestamp();
      setLoading(false);
    }, 1000);
  };

  const updateTimestamp = () => {
    const now = new Date();
    setLastUpdated(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const cancelOrder = (orderId: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      setOrders(prevOrders => prevOrders.filter(order => order.id !== orderId));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'served': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'preparing': return <FaClock className="text-yellow-500" />;
      case 'ready': return <FaCheckCircle className="text-green-500" />;
      case 'served': return <FaUtensils className="text-blue-500" />;
      default: return null;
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

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  const statusCounts = {
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    served: orders.filter(o => o.status === 'served').length,
    all: orders.length
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Active Orders</h2>
            <p className="text-gray-600">View and manage ongoing orders</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              Last updated: {lastUpdated || 'Loading...'}
            </div>
            <button
              onClick={loadOrders}
              className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              disabled={loading}
            >
              <FaRedo className={`mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Status Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <div className="text-2xl font-bold text-blue-700">{statusCounts.all}</div>
            <div className="text-sm text-blue-600 font-medium">All Active</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
            <div className="text-2xl font-bold text-yellow-700">{statusCounts.preparing}</div>
            <div className="text-sm text-yellow-600 font-medium">Preparing</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-100">
            <div className="text-2xl font-bold text-green-700">{statusCounts.ready}</div>
            <div className="text-sm text-green-600 font-medium">Ready</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <div className="text-2xl font-bold text-blue-700">{statusCounts.served}</div>
            <div className="text-sm text-blue-600 font-medium">Served</div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Filter by Status</h3>
          <div className="flex space-x-2">
            {(['all', 'preparing', 'ready', 'served'] as const).map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg ${filter === status ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                {status !== 'all' && ` (${statusCounts[status]})`}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No active orders found
          </div>
        ) : (
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left font-medium text-gray-700">Order #</th>
                  <th className="p-4 text-left font-medium text-gray-700">Type</th>
                  <th className="p-4 text-left font-medium text-gray-700">Customer/Table</th>
                  <th className="p-4 text-left font-medium text-gray-700">Items</th>
                  <th className="p-4 text-left font-medium text-gray-700">Amount</th>
                  <th className="p-4 text-left font-medium text-gray-700">Status</th>
                  <th className="p-4 text-left font-medium text-gray-700">Time</th>
                  <th className="p-4 text-left font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <div className="font-medium text-blue-600">{order.orderNumber}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        {getOrderTypeIcon(order.type)}
                        <span className="ml-2 capitalize">{order.type}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {order.type === 'dine-in' 
                        ? `Table ${order.tableNumber}`
                        : order.customerName}
                    </td>
                    <td className="p-4">
                      <div className="text-sm">
                        {order.itemsCount} items
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold">${order.totalAmount.toFixed(2)}</div>
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-2 capitalize">{order.status}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-600">{order.timeElapsed}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        {order.status === 'preparing' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'ready')}
                            className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
                          >
                            Mark Ready
                          </button>
                        )}
                        {order.status === 'ready' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'served')}
                            className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                          >
                            Serve
                          </button>
                        )}
                        <button
                          onClick={() => alert(`Viewing details for ${order.orderNumber}`)}
                          className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300"
                        >
                          <FaEye />
                        </button>
                        <button
                          onClick={() => cancelOrder(order.id)}
                          className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200"
                        >
                          <FaTimes />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveOrders;
