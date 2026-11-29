import './CheckoutForm.css';
import { useState } from 'react';

export default function CheckoutForm({ items, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pin: '',
    payment: 'COD',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const total = items.reduce(
    (sum, item) => sum + Number(item.edition.price) * item.qty,
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const orderData = {
      ...form,
      items: items.map((item) => ({
        name: item.edition.name,
        volume: item.edition.volume,
        engraving: item.engraving || '',
        price: Number(item.edition.price),
        quantity: item.qty,
      })),
      total,
    };

    try {
      const response = await fetch(
        'https://elora-perfume.onrender.com/api/orders',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Order failed');
      }

      setOrder({
        orderId: data.orderId,
        ...orderData,
      });
    } catch (err) {
      setError(err.message || 'Unable to submit order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (order) {
    return (
      <div className="checkout-page">
        <div className="checkout-container">
          <h2>Thank You for Choosing ELORA</h2>
          <p>Your order has been successfully recorded.</p>

          <h3>Order Confirmation</h3>
          <p>Order ID: {order.orderId}</p>
          <p>Customer: {order.name}</p>
          <p>Mobile: {order.phone}</p>
          <p>Delivery Address: {order.address}, {order.city}, {order.state} - {order.pin}</p>

          <h3>Order Details</h3>
          {order.items.map((item, index) => (
            <p key={index}>
              {item.name} — {item.volume} × {item.quantity}
            </p>
          ))}

          <p>Payment Method: {order.payment}</p>
          <p>Payment Status: Pending</p>

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{order.total.toLocaleString('en-IN')}</strong>
          </div>

          <button
            type="button"
            className="btn-gold checkout-submit"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <button type="button" onClick={onClose} className="checkout-back">
          ← Back to Bag
        </button>

        <h2>ELORA Checkout</h2>
        <p>Delivery Details</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Enter full name"
          />

          <label>Mobile Number</label>
          <input
            name="phone"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength={10}
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="10-digit mobile number"
          />

          <label>Full Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="House number, street, area"
          />

          <label>City</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            required
          />

          <label>State</label>
          <input
            name="state"
            value={form.state}
            onChange={handleChange}
            required
          />

          <label>PIN Code</label>
          <input
            name="pin"
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            value={form.pin}
            onChange={handleChange}
            required
          />

          <h3>Payment Method</h3>

          <label>
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={form.payment === 'COD'}
              onChange={handleChange}
            />
            Cash on Delivery
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              checked={form.payment === 'UPI'}
              onChange={handleChange}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="PhonePe"
              checked={form.payment === 'PhonePe'}
              onChange={handleChange}
            />
            PhonePe
          </label>

          <p>Online payment setup is pending. No payment will be collected yet.</p>

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{total.toLocaleString('en-IN')}</strong>
          </div>

          {error && <p>{error}</p>}

          <button
            type="submit"
            className="btn-gold checkout-submit"
            disabled={loading}
          >
            {loading ? 'Submitting Order...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}