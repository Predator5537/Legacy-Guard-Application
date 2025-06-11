import React, { useState, useEffect } from 'react';
import './AddLegacy.css';
import uploadIcon from './upload-icon.jpg';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import ManageLocker from './ManageLocker';

function AddLegacy() {
  const location = useLocation();
  const lockerId = location.state?.lockerId || null;
  console.log('Locker ID:', lockerId);
  

  const [date, setDate] = useState('');
  const [selectedAttorney, setSelectedAttorney] = useState(null);
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [govIdFile, setGovIdFile] = useState(null);
  const navigate = useNavigate();
  

  // assuming you pass ?lockerId=XYZ while routing

  useEffect(() => {
    const storedAttorney = localStorage.getItem('selectedAttorney');
    if (storedAttorney) {
      setSelectedAttorney(JSON.parse(storedAttorney));
    }
  }, []);

  const handleInvolveAttorney = () => {
    navigate('/select-attorney');
  };

  const handleAddBeneficiary = async () => {
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();

      formData.append('lockerId', lockerId);
      formData.append('beneficiaryName', beneficiaryName);
      formData.append('relationship', relationship);
      formData.append('expirationDate', date);
      if (govIdFile) {
        formData.append('govId', govIdFile);
      }
      if (selectedAttorney) {
        formData.append('attorneyName', selectedAttorney.name);
        formData.append('attorneyExperience', selectedAttorney.experience);
        formData.append('attorneyLawFirm', selectedAttorney.lawFirm);
        formData.append('attorneyPhotoUrl', selectedAttorney.photoUrl);
      }

      await axios.post('/api/beneficiaries', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Beneficiary added successfully!');
      navigate('/lockers');  // go back to lockers or wherever you want
    } catch (err) {
      console.error('Failed to add beneficiary', err);
    }
  };

  return (
    <div className="add-beneficiary-page">
      <div className="legacy-card">
      <div className="legacy-header">
  <button className="back-btn" onClick={() => navigate(-1)}>←</button>
  Add Legacy
</div>

        <div className="legacy-body">
          <input 
            type="text" 
            placeholder="Beneficiary legal name"
            value={beneficiaryName}
            onChange={(e) => setBeneficiaryName(e.target.value)}
          />
          <input 
            type="text" 
            placeholder="Relationship"
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
          />

          <div className="date-field-wrapper">
            <label htmlFor="expirationDate" className="date-field-label">Set Expiration Date</label>
            <input
              type="date"
              id="expirationDate"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <label htmlFor="govId" className="upload-box">
            <img src={uploadIcon} alt="Upload" className="upload-icon" />
            <div className="upload-text">Government ID</div>
          </label>
          <input 
            type="file" 
            id="govId"
            accept="application/pdf"
            onChange={(e) => setGovIdFile(e.target.files[0])}
            style={{ display: 'none' }}
          />

          {/* Selected attorney preview */}
          {selectedAttorney && (
            <div className="selected-attorney-preview" style={{ marginTop: '20px' }}>
              <img src={selectedAttorney.photoUrl} alt={selectedAttorney.name} />
              <div>
                <h4>{selectedAttorney.name}</h4>
                <p>{selectedAttorney.lawFirm}</p>
                <p>Experience: {selectedAttorney.experience} years</p>
              </div>
            </div>
          )}
          {govIdFile && (
  <div style={{ marginTop: '20px' }}>
    <h4>Preview Uploaded Document</h4>
    <iframe
      src={URL.createObjectURL(govIdFile)}
      title="Gov ID Preview"
      width="100%"
      height="400px"
      style={{ borderRadius: '8px', border: '1px solid #ccc' }}
    />
  </div>
)}

        </div>

        <button className="main-action" onClick={handleInvolveAttorney}>
          {selectedAttorney ? 'Change Attorney' : 'Involve Attorney'}
        </button>

        <div className="btn-group">
          <button className="btn-primary" onClick={handleAddBeneficiary}>Add</button>
          <button className="btn-secondary">Save</button>
        </div>

      </div>
    </div>
  );
}

export default AddLegacy;
