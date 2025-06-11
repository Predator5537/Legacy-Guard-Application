import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import Register from '../components/Register';
import Login from '../components/Login';
import CreateLockerPage from '../components/CreateLockerPage';
import LockerList from '../components/LockerList'; 
import MyLockers from '../components/MyLockers';
import Signup from '../components/Signup';
import ManageLocker from '../components/ManageLocker';
import AddLegacy from '../components/AddLegacy';
import SelectAttorney from '../components/SelectAttorney';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup  />} />
        <Route path="/lockers" element={<MyLockers />} />
        <Route path="/create-locker" element={<CreateLockerPage />} />
        <Route path="/manage-locker/:id" element={<ManageLocker />} />
        <Route path="/add-legacy" element={<AddLegacy />} />
        <Route path="/select-attorney" element={<SelectAttorney />} />


      </Routes>
    </Router>
  );
}
export default App;