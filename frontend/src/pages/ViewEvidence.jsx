import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const ViewEvidence = () => {
  const { contract } = useAuth();
  const [evidenceList, setEvidenceList] = useState([]);

  const loadEvidence = async () => {
    try {
      const count = await contract.methods.evidenceCount().call();
      const evidences = [];

      for (let i = 1; i <= count; i++) {
        const data = await contract.methods.getEvidence(i).call();
        evidences.push({
          id: i,
          fileHash: data[0],
          originalName: data[1], // assuming this is original filename
          savedName: data[5], // update your contract to store saved name in index 5
          fileType: data[2],
          timestamp: new Date(Number(data[3]) * 1000).toLocaleString(),
          uploadedBy: data[4],
        });
      }

      setEvidenceList(evidences);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (contract) loadEvidence();
  }, [contract]);

  const handleDownload = async (savedName) => {
    const privateKey = prompt("🔐 Enter your private key to download the file:");
    if (!privateKey || privateKey.length < 20) {
      alert("❌ Invalid private key. Access denied.");
      return;
    }

    try {
      const url = `http://localhost:5000/api/download/${encodeURIComponent(savedName)}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("File not found");

      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = savedName;
      link.click();
    } catch (error) {
      console.error("Error downloading file:", error);
      alert("❌ Failed to download file.");
    }
  };

  return (
    <div>
      <h2>📁 View Evidence</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Original Filename</th>
            <th>Hash</th>
            <th>Type</th>
            <th>Timestamp</th>
            <th>Uploaded By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {evidenceList.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.originalName}</td>
              <td>{e.fileHash.slice(0, 20)}...</td>
              <td>{e.fileType}</td>
              <td>{e.timestamp}</td>
              <td>{e.uploadedBy}</td>
              <td>
                <button
                  onClick={() =>
                    window.open(
                      `http://localhost:5000/api/view/${encodeURIComponent(e.savedName)}`,
                      "_blank"
                    )
                  }
                >
                  🔍 View
                </button>
                <button onClick={() => handleDownload(e.savedName)}>🔐 Download</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewEvidence;
