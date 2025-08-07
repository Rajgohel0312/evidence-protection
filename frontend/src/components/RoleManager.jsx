import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const RoleManager = () => {
  const { contract, account, role } = useAuth();
  const [userAddress, setUserAddress] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [message, setMessage] = useState('');

  const handleAssign = async () => {
    if (!userAddress || !selectedRole) {
      return setMessage('Fill all fields.');
    }

    try {
      await contract.methods.assignRole(userAddress, selectedRole).send({ from: account });
      setMessage('✅ Role assigned successfully.');
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to assign role.');
    }
  };

  if (role !== 'Admin') {
    return <p>🚫 Only Admins can assign roles.</p>;
  }

  return (
    <div>
      <h3>🧠 Assign Role</h3>
      <input
        type="text"
        placeholder="User Wallet Address"
        value={userAddress}
        onChange={(e) => setUserAddress(e.target.value)}
      />
      <select onChange={(e) => setSelectedRole(e.target.value)} value={selectedRole}>
        <option value="">Select Role</option>
        <option value="1">Admin</option>
        <option value="2">Forensic</option>
        <option value="3">Police</option>
      </select>
      <button onClick={handleAssign}>Assign Role</button>
      <p>{message}</p>
    </div>
  );
};

export default RoleManager;
