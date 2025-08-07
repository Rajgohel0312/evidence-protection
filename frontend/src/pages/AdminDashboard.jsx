import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { contract, account } = useAuth();
  const [userAddress, setUserAddress] = useState('');
  const [roleId, setRoleId] = useState('2'); // Default to Forensic

  const handleAssign = async () => {
    if (!contract) return alert("Contract not loaded");

    try {
      await contract.methods.assignRole(userAddress, roleId).send({ from: account });
      alert("Role assigned successfully!");
    } catch (err) {
      console.error("Error assigning role:", err);
      alert("Failed to assign role.");
    }
  };

  return (
    <div>
      <h3>🛠 Admin Panel</h3>
      <input
        type="text"
        placeholder="User wallet address"
        value={userAddress}
        onChange={(e) => setUserAddress(e.target.value)}
      />
      <select value={roleId} onChange={(e) => setRoleId(e.target.value)}>
        <option value="1">Admin</option>
        <option value="2">Forensic</option>
        <option value="3">Police</option>
      </select>
      <button onClick={handleAssign}>Assign Role</button>
    </div>
  );
};

export default AdminDashboard;
