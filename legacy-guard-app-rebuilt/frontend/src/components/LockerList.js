import React, { useState, useEffect } from 'react';
import axios from 'axios';

function LockerList() {
  const [lockers, setLockers] = useState([]);

  useEffect(() => {
    const fetchLockers = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/lockers', {
        headers: { Authorization: token },
      });
      console.log('API Response:', res.data);
      setLockers(Array.isArray(res.data) ? res.data : []);
    };
    fetchLockers();
  }, []);

  return (
    <div>
      <h2>My Lockers</h2>
      <ul>
        {Array.isArray(lockers) && lockers.map(locker => (
          <li key={locker._id}>{locker.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default LockerList;
