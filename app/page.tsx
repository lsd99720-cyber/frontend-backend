'use client';
import { useState } from 'react';
export default function Home() {
  const [users, setUsers] = useState([]);
  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:4000/users');
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>User Fetch Example</h1>
      <button onClick={fetchUsers}>Load Users</button>
      <ul style={{ marginTop: '10px' }}>
        {users.map((user: any) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}