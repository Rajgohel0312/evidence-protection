import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import sha256 from "crypto-js/sha256";
import encHex from "crypto-js/enc-hex";

const FileUploader = () => {
  const { contract, account, role } = useAuth();
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return setStatus("Please select a file first.");

    setStatus("Hashing file...");

    const reader = new FileReader();
    reader.onload = async (e) => {
      const fileBuffer = e.target.result;
      const wordArray = sha256(fileBuffer);
      const fileHash = wordArray.toString(encHex);

      const fileName = file.name;
      const fileType = file.type || "application/octet-stream";

      setStatus("Uploading to blockchain...");

      try {
        await contract.methods
          .addEvidence(fileHash, fileName, fileType)
          .send({ from: account });

        // Save file locally to `evidence_files/` via backend later
        const blob = new Blob([fileBuffer]);
        const formData = new FormData();
        formData.append("evidence", blob, fileName);
     
        await fetch("http://localhost:5000/api/upload", {
          method: "POST",
          body: formData,
          headers: {
            "x-uploader": account,
          },
        });
        setStatus("✅ Evidence uploaded and saved successfully.");
      } catch (err) {
        console.error(err);
        setStatus("❌ Failed to upload evidence.");
      }
    };
    reader.readAsArrayBuffer(file);
  };

  if (role === "None") {
    return <p>🚫 You are not authorized to upload evidence.</p>;
  }

  return (
    <div>
      <h3>📤 Upload Evidence</h3>
      <input type="file" onChange={handleChange} />
      <button onClick={handleUpload}>Upload</button>
      <p>{status}</p>
    </div>
  );
};

export default FileUploader;
