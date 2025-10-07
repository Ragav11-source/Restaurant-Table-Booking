import React from 'react';
import Navbar from '../components/Navbar';
import BookingForm from '../components/BookingForm';

export default function Home() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '1rem' }}>
        <h1>Restaurant Table Booking</h1>
        <BookingForm />
      </main>
    </div>
  );
}
