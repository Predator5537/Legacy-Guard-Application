import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SelectAttorney.css'; // Use the CSS I gave earlier
import { useNavigate } from 'react-router-dom';

function SelectAttorney() {
  const [attorneys, setAttorneys] = useState([]);
  const [selectedAttorneyId, setSelectedAttorneyId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAttorneys = async () => {
      try {
        const res = await axios.get('/api/attorneys'); // Your endpoint
        setAttorneys(res.data);
      } catch (err) {
        console.error('Failed to fetch attorneys', err);
      }
    };
    fetchAttorneys();
  }, []);

  const handleAddAttorney = () => {
    const selectedAttorney = attorneys.find(a => a._id === selectedAttorneyId);
    if (selectedAttorney) {
      localStorage.setItem('selectedAttorney', JSON.stringify(selectedAttorney)); 
      navigate('/add-legacy'); // ✅ Navigate back to add-legacy page
    } else {
      alert('Please select an attorney first!');
    }
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
<div className="attorney-list-page">
  <div className="attorney-list-container">
    {Array.isArray(attorneys) && attorneys.map((attorney) => (
      <div
        key={attorney._id}
        className={`attorney-card ${selectedAttorneyId === attorney._id ? 'selected' : ''}`}
        onClick={() => setSelectedAttorneyId(attorney._id)}
      >
        <img src={attorney.photoUrl} alt={attorney.name} className="attorney-photo" />
        <div className="attorney-info">
          <h4>{attorney.name}</h4>
          <p>Experience: {attorney.experience} years</p>
          <p>{attorney.lawFirm}</p>
          <p>Verified Attorney ✔️</p>
        </div>
      </div>
    ))}
  </div>

  {/* Buttons at bottom */}
  <div className="attorney-button-group">
    <button className="btn-primary" onClick={handleAddAttorney}>Add</button>
    <button className="btn-secondary" onClick={handleRefresh}>Refresh</button>
  </div>
</div>

  );
}

export default SelectAttorney;
