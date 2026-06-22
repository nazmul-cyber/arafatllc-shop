import { useState } from 'react';
import { Lock, Package, LogOut } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import type { Order } from '../types';

const ADMIN_PASSWORD = 'admin123';

const statusOptions: Order['status'][] = ['pending', 'processing', 'shipped', 'delivered'];

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { orders, updateOrderStatus } = useOrders();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center px-4">
        <div className="bg-white p-8 md:p-12 w-full max-w-md border border-silver/30">
          <div className="text-center mb-8">
            <Lock className="mx-auto text-burgundy mb-4" size={32} />
            <h1 className="font-serif text-2xl text-luxury-black">Admin Access</h1>
            <p className="text-sm text-silver mt-2">Arafat LLC Order Management</p>
          </div>
          <form onSubmit={handleLogin}>
            <label className="block text-xs tracking-wider uppercase text-silver mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-silver/40 focus:border-burgundy focus:outline-none mb-4 text-luxury-black"
              placeholder="Enter admin password"
            />
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <button
              type="submit"
              className="w-full py-4 bg-burgundy text-white text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors font-medium"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-luxury-black text-white py-4 px-4 sm:px-6 border-b border-silver/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package size={24} className="text-burgundy" />
            <div>
              <h1 className="font-serif text-xl">Arafat Admin</h1>
              <p className="text-xs text-silver">Order Management</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAuthenticated(false)}
            className="flex items-center gap-2 text-sm text-silver hover:text-burgundy transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="border border-silver/30 p-6 text-center">
            <p className="text-3xl font-serif text-burgundy">{orders.length}</p>
            <p className="text-xs tracking-wider uppercase text-silver mt-1">Total Orders</p>
          </div>
          <div className="border border-silver/30 p-6 text-center">
            <p className="text-3xl font-serif text-burgundy">
              {orders.filter((o) => o.status === 'pending').length}
            </p>
            <p className="text-xs tracking-wider uppercase text-silver mt-1">Pending</p>
          </div>
          <div className="border border-silver/30 p-6 text-center">
            <p className="text-3xl font-serif text-burgundy">
              {orders.filter((o) => o.status === 'shipped').length}
            </p>
            <p className="text-xs tracking-wider uppercase text-silver mt-1">Shipped</p>
          </div>
          <div className="border border-silver/30 p-6 text-center">
            <p className="text-3xl font-serif text-burgundy">
              ${orders.reduce((sum, o) => sum + o.total, 0).toFixed(0)}
            </p>
            <p className="text-xs tracking-wider uppercase text-silver mt-1">Revenue</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="border border-silver/30 p-12 text-center">
            <Package className="mx-auto text-silver/40 mb-4" size={48} />
            <p className="text-silver">No orders yet. Orders are stored in localStorage.</p>
          </div>
        ) : (
          <div className="border border-silver/30 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-silver/20 bg-luxury-black/5">
                  <th className="text-left p-4 text-xs tracking-wider uppercase text-silver">Order ID</th>
                  <th className="text-left p-4 text-xs tracking-wider uppercase text-silver">Date</th>
                  <th className="text-left p-4 text-xs tracking-wider uppercase text-silver">Customer</th>
                  <th className="text-left p-4 text-xs tracking-wider uppercase text-silver">Items</th>
                  <th className="text-left p-4 text-xs tracking-wider uppercase text-silver">Total</th>
                  <th className="text-left p-4 text-xs tracking-wider uppercase text-silver">Payment</th>
                  <th className="text-left p-4 text-xs tracking-wider uppercase text-silver">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-silver/10 hover:bg-silver/5">
                    <td className="p-4 font-mono text-xs text-luxury-black">{order.id}</td>
                    <td className="p-4 text-silver">
                      {new Date(order.date).toLocaleDateString('en-US')}
                    </td>
                    <td className="p-4">
                      <p className="text-luxury-black">{order.shipping.firstName} {order.shipping.lastName}</p>
                      <p className="text-xs text-silver">{order.shipping.email}</p>
                    </td>
                    <td className="p-4 text-silver">
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
                    </td>
                    <td className="p-4 text-burgundy font-medium">${order.total.toFixed(2)}</td>
                    <td className="p-4 text-silver text-xs uppercase">{order.paymentMethod}</td>
                    <td className="p-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                        className="px-2 py-1 border border-silver/40 text-xs bg-white text-luxury-black focus:outline-none focus:border-burgundy"
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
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
}