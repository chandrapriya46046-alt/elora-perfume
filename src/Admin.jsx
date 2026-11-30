import { useState } from 'react';
import { supabase } from './lib/supabase';

export default function Admin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState('');
  const [statusChanges, setStatusChanges] = useState({});

  async function loadOrders(accessToken) {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        'https://elora-perfume.onrender.com/api/orders',
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load orders');
      }

      setOrders(data);
      setToken(accessToken);
      setLoggedIn(true);

      const initialStatuses = {};
      data.forEach((order) => {
        initialStatuses[order.id] = order.status || 'Pending';
      });

      setStatusChanges(initialStatuses);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function login(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('Checking login...');

    try {
      await supabase.auth.signOut();

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });

      if (error) {
        throw new Error('Supabase Login: ' + error.message);
      }

      if (!data.session?.access_token) {
        throw new Error('Login session was not created.');
      }

      await loadOrders(data.session.access_token);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(orderId) {
    setMessage('');
    setLoading(true);

    try {
      const response = await fetch(
        `https://elora-perfume.onrender.com/api/orders/${orderId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            status: statusChanges[orderId]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed');
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId
            ? { ...order, status: data.order.status }
            : order
        )
      );

      setMessage('Order status updated successfully!');

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    setOrders([]);
    setLoggedIn(false);
    setPassword('');
    setToken('');
    setStatusChanges({});
    setMessage('');
  }

  if (loggedIn) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#111',
        color: '#fff',
        padding: '30px',
        fontFamily: 'sans-serif'
      }}>
        <h1>ELORA Orders</h1>

        <button onClick={logout}>Logout</button>

        <h3>Total Orders: {orders.length}</h3>

        {orders.map((order) => (
          <div key={order.id} style={{
            background: '#222',
            padding: '20px',
            margin: '20px 0',
            borderRadius: '10px'
          }}>
            <h3>{order.order_id}</h3>

            <p><b>Name:</b> {order.name}</p>
            <p><b>Phone:</b> {order.phone}</p>
            <p><b>Address:</b> {order.address}</p>
            <p><b>City:</b> {order.city}</p>
            <p><b>State:</b> {order.state}</p>
            <p><b>PIN:</b> {order.pin}</p>
            <p><b>Payment:</b> {order.payment}</p>
            <p><b>Total:</b> ₹{order.total}</p>

            <h4>Items</h4>

            {Array.isArray(order.items) &&
              order.items.map((item, index) => (
                <p key={index}>
                  {item.name || item.edition?.name || 'Product'}
                  {' - Qty: '}
                  {item.quantity || item.qty || 1}
                </p>
              ))}

            <p>
              <b>Ordered:</b>{' '}
              {new Date(order.created_at).toLocaleString()}
            </p>

            <p>
              <b>Current Status:</b> {order.status || 'Pending'}
            </p>

            <div style={{ marginTop: '15px' }}>
              <select
                value={statusChanges[order.id] || 'Pending'}
                onChange={(e) =>
                  setStatusChanges((previous) => ({
                    ...previous,
                    [order.id]: e.target.value
                  }))
                }
                style={{
                  padding: '10px',
                  marginRight: '10px'
                }}
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <button
                onClick={() => updateStatus(order.id)}
                disabled={loading}
                style={{
                  padding: '10px',
                  background: '#c6a66b',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Save Status
              </button>
            </div>
          </div>
        ))}

        {loading && <p>Loading...</p>}
        {message && <p>{message}</p>}
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#111',
      color: '#fff',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'sans-serif'
    }}>
      <form onSubmit={login} style={{
        width: '320px',
        padding: '30px',
        background: '#222',
        borderRadius: '12px'
      }}>
        <h2>ELORA Seller Login</h2>

        <input
          type="email"
          placeholder="Seller Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '12px',
            marginBottom: '12px'
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '12px',
            marginBottom: '12px'
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            background: '#c6a66b',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          {loading ? 'Please wait...' : 'Login'}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}