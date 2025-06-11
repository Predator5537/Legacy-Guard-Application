import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ManageLocker.css'; // Make sure to style the popup/modal

function ManageLocker() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [locker, setLocker] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [newDocument, setNewDocument] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showAddDocument, setShowAddDocument] = useState(false);
  console.log('Locker ID:', id);
  console.log('Locker:', locker);
  const goToAddLegacy = (lockerId) => {
    navigate('/add-legacy', { state: { lockerId } });
  };
  useEffect(() => {
    const fetchLocker = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await axios.get(`/api/lockers/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLocker(res.data);
      } catch (err) {
        console.error('Error fetching locker:', err);
      }
    };

    fetchLocker();
  }, [id]);

  const handleAddPassword = () => {
    if (newPassword) {
      setLocker(prev => ({
        ...prev,
        passwords: [...(prev.passwords || []), newPassword]
      }));
      setNewPassword('');
    }
  };

  const handleAddDocument = () => {
    if (newDocument) {
      setLocker(prev => ({
        ...prev,
        documents: [...(prev.documents || []), newDocument]
      }));
      setNewDocument('');
    }
  };

  if (!locker) return <div>Loading...</div>;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <div className="locker-info">
          <h2>{locker.name}</h2>
          <p>{locker.description}</p>
        </div>
        <div className="section">
  <div className="section-header">
    <h4>Passwords</h4>
    <button 
      className="icon-button" 
      onClick={() => setShowPasswordInput(prev => !prev)}
      title="Add Password"
    >
      ➕
    </button>
</div>
{locker.passwords?.map((pw, idx) => (
    <div key={idx} className="editable-item">
      <input type="password" defaultValue={pw} disabled />
      <button className="secondary">Change Password</button>
    </div>
  ))}
  {showPasswordInput && (
    <div className="add-password-group">
      <input
        type="text"
        placeholder="Add new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      {!showConfirm ? (
  <button onClick={() => setShowConfirm(true)} className="primary">Add</button>
) : (
  <>
    <input
      type="password"
      placeholder="Confirm new password"
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
    />
    <button
      onClick={() => {
        if (newPassword === confirmPassword) {
          handleAddPassword();
          setShowConfirm(false);
          setConfirmPassword('');
        } else {
          alert('Passwords do not match');
        }
      }}
      className="primary"
    >
      Add
    </button>
  </>
)}
    </div>
  )}
        </div>

        <div className="section">
  <div className="section-header">
    <h4>Documents</h4>
    <button className="icon-btn" onClick={() => setShowAddDocument(!showAddDocument)}>➕</button>
  </div>

  {locker.documents?.map((doc, idx) => (
    <div key={idx} className="editable-item">
      <a href={`/${doc}`} target="_blank" rel="noopener noreferrer">{doc}</a>
      <button className="edit-icon">✏️</button>
    </div>
  ))}

  {showAddDocument && (
    <>
      <input
        type="file"
        onChange={(e) => setNewDocument(e.target.files[0])}
      />
      <button onClick={handleAddDocument} className="primary">Add</button>
    </>
  )}
</div>

        <div className="section">
          <label>Admin:</label>
          <input type="email" defaultValue={locker.ownerEmail || 'you@owner.com'} />
        </div>

        <div className="actions">
          <button className="primary" onClick={() =>  goToAddLegacy(locker._id)}>Add Legacy</button>
          <button className="secondary">Apply</button>
          <button className="ghost">Reset</button>
        </div>
      </div>
    </div>
  );
}

export default ManageLocker;
