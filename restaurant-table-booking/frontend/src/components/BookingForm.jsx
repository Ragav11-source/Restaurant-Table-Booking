import React, { useState } from 'react';
import axios from 'axios';

export default function BookingForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: 1 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/bookings', form);
      alert('Booking created: ' + res.data._id);
      setForm({ name: '', email: '', phone: '', date: '', time: '', guests: 1 });
    } catch (err) {
      console.error(err);
      alert('Error creating booking');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 420 }}>
      <h3>Reserve a Table</h3>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <br/>
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <br/>
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <br/>
      <input name="date" type="date" value={form.date} onChange={handleChange} required />
      <br/>
      <input name="time" type="time" value={form.time} onChange={handleChange} required />
      <br/>
      <input name="guests" type="number" min="1" value={form.guests} onChange={handleChange} />
      <br/>
      <button type="submit">Book Now</button>
    </form>
  );
}
