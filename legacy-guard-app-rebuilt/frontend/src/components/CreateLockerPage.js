import React, { useState } from 'react';
import axios from 'axios';
import './CreateLockerPage.css';
import { useNavigate } from 'react-router-dom';

function CreateLockerPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [passwords, setPasswords] = useState([{ username: '', password: '', loginUrl: '' }]);
  const [documents, setDocuments] = useState([]);
  const [uploadedDocument, setUploadedDocument] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);

    // Extract only passwords from password objects
    const passwordValues = passwords.map(p => p.password);
    const usernameValues = passwords.map(p => p.username);
    const loginUrlValues = passwords.map(p => p.loginUrl);
    
    formData.append('passwords', JSON.stringify(passwordValues));
    formData.append('usernames', JSON.stringify(usernameValues));
    formData.append('loginUrls', JSON.stringify(loginUrlValues));

    if (uploadedDocument) {
      formData.append('documents', uploadedDocument); // file itself
    }

    try {
      await axios.post('/api/lockers', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate('/lockers');
    } catch (err) {
      console.error('Failed to create locker:', err);
    }
  };

  const handleAddPassword = () => {
    setPasswords([...passwords, { username: '', password: '', loginUrl: '' }]);
  };

  const handlePasswordChange = (index, field, value) => {
    const updated = [...passwords];
    updated[index][field] = value;
    setPasswords(updated);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setUploadedDocument(file);
    } else {
      alert('Please upload a PDF file.');
    }
  };

  return (
    <div className="create-locker-page">
      <h2>Create New Locker</h2>
      <form onSubmit={handleSubmit}>
        
        <input 
          type="text" 
          placeholder="Locker Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        
        <textarea 
          placeholder="Description"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          rows="4"
        />

        <label>Passwords</label>
        {passwords.map((item, i) => (
          <div key={i} className="password-block">
            <input 
              type="text" 
              placeholder={`Username ${i + 1}`} 
              value={item.username}
              onChange={(e) => handlePasswordChange(i, 'username', e.target.value)}
            />
            <input 
              type="password" 
              placeholder={`Password ${i + 1}`} 
              value={item.password}
              onChange={(e) => handlePasswordChange(i, 'password', e.target.value)}
            />
            <input 
              type="text" 
              placeholder={`Login URL ${i + 1}`} 
              value={item.loginUrl}
              onChange={(e) => handlePasswordChange(i, 'loginUrl', e.target.value)}
            />
          </div>
        ))}
        <button type="button" onClick={handleAddPassword}>+ Add Password</button>

        <label>Documents</label>
        <div className="upload-section">
          <label htmlFor="upload-doc" className="upload-box">
            <div>⬆️</div>
            <span>Upload Documents</span>
          </label>
          <input 
            type="file" 
            id="upload-doc" 
            
            style={{ display: 'none' }} 
            onChange={handleFileUpload}
          />
          {uploadedDocument && <p>Uploaded: {uploadedDocument.name}</p>}
        </div>

        <button type="submit">Create Locker</button>
      </form>
    </div>
  );
}

export default CreateLockerPage;
