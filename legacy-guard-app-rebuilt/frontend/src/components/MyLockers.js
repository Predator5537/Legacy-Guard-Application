
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MyLockers.css';
import { useNavigate } from 'react-router-dom';

function MyLockersList() {
  const [lockers, setLockers] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchLockers = async () => {
      try {
        const token = localStorage.getItem('token')
        console.log("Token being sent:", token);
        const res = await axios.get('/api/lockers', {
          headers: { Authorization:`Bearer ${token}` }
        });

        if (Array.isArray(res.data)) {
          setLockers(res.data);
        } else {
          console.error('Expected array from API:', res.data);
        }
      } catch (err) {
        console.error('Failed to fetch lockers:', err);
      }
    };

    fetchLockers();
  }, []);

  return (
    <div className="locker-list-container">
      <button className="create-locker-btn" onClick={() => navigate("/create-locker")}>+ Create New Locker</button>
      <div className="header">
        <span className="username">Noaman Rukdikar</span>
        <div className="icons">
          <span className="icon">🔒</span>
          <span className="icon">💳</span>
        </div>
      </div>

      <div className="locker-list">
        {lockers.map(locker => (
          <div className="locker-tile" key={locker._id}>
            <h3>{locker.name}</h3>
            <p>{locker.description}</p>
            <p><strong>Admin:</strong> {locker.ownerEmail || 'noaman@legacy.com'}</p>
            <div className="actions">
              <button className="manage-btn" onClick={() => navigate(`/manage-locker/${locker._id}`)}>Manage</button>
              <button className="share-btn">Share</button>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyLockersList;
