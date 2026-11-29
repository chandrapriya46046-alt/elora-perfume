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

  const orderData = {
    ...form,
    items: items.map((item) => ({
      name: item.edition.name,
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

    alert(`Order request received! Order ID: ${data.orderId}`);
  } catch (error) {
    alert('Unable to submit order. Please try again.');
  }
};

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
          <input name="name" value={form.name} onChange={handleChange} required placeholder="Enter full name" />

          <label>Mobile Number</label>
          <input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={form.phone} onChange={handleChange} required placeholder="10-digit mobile number" />

          <label>Full Address</label>
          <textarea name="address" value={form.address} onChange={handleChange} required placeholder="House number, street, area" />

          <label>City</label>
          <input name="city" value={form.city} onChange={handleChange} required />

          <label>State</label>
          <input name="state" value={form.state} onChange={handleChange} required />

          <label>PIN Code</label>
          <input name="pin" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={form.pin} onChange={handleChange} required />

          <h3>Payment Method</h3>

          <label>
            <input type="radio" name="payment" value="COD" checked={form.payment === 'COD'} onChange={handleChange} />
            Cash on Delivery
          </label>

          <label>
            <input type="radio" name="payment" value="Online" checked={form.payment === 'Online'} onChange={handleChange} />
            Online Payment
          </label>

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{total.toLocaleString('en-IN')}</strong>
          </div>

          <button type="submit" className="btn-gold checkout-submit">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}