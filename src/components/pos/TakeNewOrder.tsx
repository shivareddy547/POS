import React, { useState, useEffect } from 'react';
import { FaUtensils, FaShoppingBag, FaTruck, FaPlus, FaMinus, FaTrash, FaSave, FaPaperPlane } from 'react-icons/fa';

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}

interface Table {
  id: number;
  number: string;
  capacity: number;
  status: 'vacant' | 'occupied' | 'reserved';
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  notes: string;
}

const TakeNewOrder: React.FC = () => {
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway' | 'delivery'>('dine-in');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('appetizers');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Sample data
  const tables: Table[] = [
    { id: 1, number: 'T1', capacity: 4, status: 'vacant' },
    { id: 2, number: 'T2', capacity: 6, status: 'occupied' },
    { id: 3, number: 'T3', capacity: 2, status: 'vacant' },
    { id: 4, number: 'T4', capacity: 8, status: 'reserved' },
    { id: 5, number: 'T5', capacity: 4, status: 'vacant' },
    { id: 6, number: 'T6', capacity: 6, status: 'occupied' }
  ];

  const menuItems: MenuItem[] = [
    { id: 1, name: 'Spring Rolls', category: 'appetizers', price: 6.99, description: 'Crispy vegetable rolls', image: '🍣' },
    { id: 2, name: 'Garlic Bread', category: 'appetizers', price: 4.99, description: 'Toasted bread with garlic butter', image: '🍞' },
    { id: 3, name: 'Caesar Salad', category: 'appetizers', price: 8.99, description: 'Fresh romaine with caesar dressing', image: '🥗' },
    { id: 4, name: 'Grilled Salmon', category: 'main-course', price: 18.99, description: 'Atlantic salmon with herbs', image: '🐟' },
    { id: 5, name: 'Beef Steak', category: 'main-course', price: 24.99, description: 'Ribeye steak with mashed potatoes', image: '🥩' },
    { id: 6, name: 'Chicken Alfredo', category: 'main-course', price: 16.99, description: 'Pasta with creamy alfredo sauce', image: '🍝' },
    { id: 7, name: 'Vegetable Curry', category: 'main-course', price: 14.99, description: 'Mixed vegetables in curry sauce', image: '🍛' },
    { id: 8, name: 'Chocolate Cake', category: 'desserts', price: 7.99, description: 'Rich chocolate layer cake', image: '🍰' },
    { id: 9, name: 'Ice Cream Sundae', category: 'desserts', price: 5.99, description: 'Vanilla ice cream with toppings', image: '🍨' },
    { id: 10, name: 'Tiramisu', category: 'desserts', price: 8.99, description: 'Classic Italian dessert', image: '🧁' },
    { id: 11, name: 'Coca Cola', category: 'drinks', price: 2.99, description: 'Regular or diet', image: '🥤' },
    { id: 12, name: 'Fresh Juice', category: 'drinks', price: 4.99, description: 'Orange, apple, or mixed', image: '🧃' },
    { id: 13, name: 'Coffee', category: 'drinks', price: 3.49, description: 'Regular or decaf', image: '☕' },
    { id: 14, name: 'Wine', category: 'drinks', price: 9.99, description: 'Red or white wine glass', image: '🍷' },
    { id: 15, name: 'Beer', category: 'drinks', price: 5.99, description: 'Domestic or imported', image: '🍺' }
  ];

  const categories = ['appetizers', 'main-course', 'desserts', 'drinks'];

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.085; // 8.5% tax
  };

  const calculateServiceCharge = () => {
    return calculateSubtotal() * 0.10; // 10% service charge
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateServiceCharge();
  };

  const addToCart = (item: MenuItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, {
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          notes: ''
        }];
      }
    });
  };

  const updateQuantity = (itemId: number, delta: number) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (itemId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
    setSelectedTable(null);
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      alert(`Order placed successfully! Order total: $${calculateTotal().toFixed(2)}`);
      clearCart();
      setLoading(false);
    }, 1500);
  };

  const handleSaveDraft = () => {
    setLoading(true);
    setTimeout(() => {
      alert('Order saved as draft');
      setLoading(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'vacant': return 'bg-green-100 text-green-800';
      case 'occupied': return 'bg-red-100 text-red-800';
      case 'reserved': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-gray-800">Take New Order</h2>
        <p className="text-gray-600">Create dine-in, takeaway, or delivery orders</p>
      </div>
      
      <div className="p-6">
        {/* Order Type Selection */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Order Type</h3>
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setOrderType('dine-in')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 ${orderType === 'dine-in' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <FaUtensils className="text-2xl mb-2" />
              <span className="font-medium">Dine-in</span>
            </button>
            <button
              onClick={() => setOrderType('takeaway')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 ${orderType === 'takeaway' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <FaShoppingBag className="text-2xl mb-2" />
              <span className="font-medium">Takeaway</span>
            </button>
            <button
              onClick={() => setOrderType('delivery')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 ${orderType === 'delivery' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <FaTruck className="text-2xl mb-2" />
              <span className="font-medium">Delivery</span>
            </button>
          </div>
        </div>

        {/* Table Selection (only for dine-in) */}
        {orderType === 'dine-in' && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Select Table</h3>
            <div className="grid grid-cols-3 gap-4">
              {tables.map(table => (
                <button
                  key={table.id}
                  onClick={() => setSelectedTable(table)}
                  className={`p-4 rounded-lg border-2 ${selectedTable?.id === table.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <div className="text-center">
                    <div className="text-xl font-bold">Table {table.number}</div>
                    <div className="text-sm text-gray-600">Capacity: {table.capacity}</div>
                    <div className={`mt-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(table.status)}`}>
                      {table.status.charAt(0).toUpperCase() + table.status.slice(1)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Customer Details (for delivery) */}
        {orderType === 'delivery' && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Customer Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                  rows={2}
                  placeholder="123 Main St, City, State 12345"
                />
              </div>
            </div>
          </div>
        )}

        {/* Menu Categories and Items */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Menu</h3>
          <div className="flex space-x-2 mb-6">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg ${activeCategory === category ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {menuItems
              .filter(item => item.category === activeCategory)
              .map(item => (
                <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="text-3xl mr-4">{item.image}</div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-blue-600">${item.price.toFixed(2)}</span>
                        <button
                          onClick={() => addToCart(item)}
                          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Order Summary</h3>
            {cart.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No items in cart. Add items from the menu.
              </div>
            ) : (
              <div className="border rounded-lg">
                <div className="p-4 border-b">
                  <div className="grid grid-cols-5 gap-4 font-medium text-gray-700">
                    <div className="col-span-2">Item</div>
                    <div>Price</div>
                    <div>Quantity</div>
                    <div>Total</div>
                  </div>
                </div>
                <div className="divide-y">
                  {cart.map(item => (
                    <div key={item.id} className="p-4 grid grid-cols-5 gap-4 items-center">
                      <div className="col-span-2">
                        <div className="font-medium">{item.name}</div>
                      </div>
                      <div>${item.price.toFixed(2)}</div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 rounded-full bg-gray-200 hover:bg-gray-300"
                          >
                            <FaMinus className="text-xs" />
                          </button>
                          <span className="font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 rounded-full bg-gray-200 hover:bg-gray-300"
                          >
                            <FaPlus className="text-xs" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 text-red-500 hover:text-red-700"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Order Total</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${calculateSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (8.5%)</span>
                  <span className="font-medium">${calculateTax().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Charge (10%)</span>
                  <span className="font-medium">${calculateServiceCharge().toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={clearCart}
                  className="w-full py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
                  disabled={loading}
                >
                  Clear Order
                </button>
                <button
                  onClick={handleSaveDraft}
                  className="w-full py-2 px-4 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 font-medium flex items-center justify-center"
                  disabled={loading}
                >
                  <FaSave className="mr-2" />
                  Save Draft
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="w-full py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium flex items-center justify-center"
                  disabled={loading || cart.length === 0}
                >
                  <FaPaperPlane className="mr-2" />
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TakeNewOrder;
