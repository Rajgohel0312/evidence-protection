import React, { useEffect, useState } from 'react';

const LogsViewer = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/logs')
      .then(res => res.json())
      .then(data => setLogs(data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>📑 Evidence Activity Logs</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Action</th>
            <th>File</th>
            <th>Uploader</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, idx) => (
            <tr key={idx}>
              <td>{log.action}</td>
              <td>{log.file}</td>
              <td>{log.uploader}</td>
              <td>{new Date(log.time).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LogsViewer;
