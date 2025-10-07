import React from 'react';
export default function Navbar() {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
      <a href="/">Home</a> | <a href="/admin">Admin</a>
    </nav>
  );
}
