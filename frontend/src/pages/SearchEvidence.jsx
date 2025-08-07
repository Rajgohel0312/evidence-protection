import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const SearchEvidence = () => {
  const { contract } = useAuth();
  const [searchKey, setSearchKey] = useState('');
  const [filterType, setFilterType] = useState('hash');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const count = await contract.methods.evidenceCount().call();
    const matches = [];

    for (let i = 1; i <= count; i++) {
      const data = await contract.methods.getEvidence(i).call();
      const evidence = {
        id: i,
        fileHash: data[0],
        fileName: data[1],
        fileType: data[2],
        timestamp: new Date(data[3] * 1000).toLocaleString(),
        uploadedBy: data[4],
      };

      if (
        (filterType === 'hash' && evidence.fileHash.includes(searchKey)) ||
        (filterType === 'uploader' && evidence.uploadedBy.toLowerCase().includes(searchKey.toLowerCase()))
      ) {
        matches.push(evidence);
      }
    }

    setResults(matches);
  };

  const handleDownload = async (filename) => {
    const response = await fetch(`http://localhost:5000/api/download/${filename}`);
    const blob = await response.blob();

    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🔍 Search Evidence</h2>
      <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
        <option value="hash">By Hash</option>
        <option value="uploader">By Uploader</option>
      </select>
      <input
        type="text"
        placeholder={`Search by ${filterType}`}
        value={searchKey}
        onChange={(e) => setSearchKey(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <hr />
      {results.length > 0 ? (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>ID</th>
              <th>File Name</th>
              <th>Hash</th>
              <th>Uploaded By</th>
              <th>Time</th>
              <th>Download</th>
            </tr>
          </thead>
          <tbody>
            {results.map((e, i) => (
              <tr key={i}>
                <td>{e.id}</td>
                <td>{e.fileName}</td>
                <td>{e.fileHash.slice(0, 15)}...</td>
                <td>{e.uploadedBy}</td>
                <td>{e.timestamp}</td>
                <td>
                  <button onClick={() => handleDownload(e.fileName)}>Download</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No matching records found.</p>
      )}
    </div>
  );
};

export default SearchEvidence;
