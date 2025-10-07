import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get('http://localhost:5000/api/bookings');
      setBookings(res.data);
    };
    fetch();
  }, []);
  return (
    <div>
      <Navbar />
      <main style={{ padding: '1rem' }}>
        <h1>Admin - Bookings</h1>
        <table border="1" cellPadding="6">
          <thead><tr><th>#</th><th>Name</th><th>Date</th><th>Time</th><th>Guests</th></tr></thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={b._id}>
                <td>{i+1}</td>
                <td>{b.name}</td>
                <td>{b.date}</td>
                <td>{b.time}</td>
                <td>{b.guests}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}
