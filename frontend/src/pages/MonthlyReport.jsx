import React, { useEffect, useState } from 'react';

const MonthlyReport = () => {
  const [logs, setLogs] = useState([]);
  const [monthLogs, setMonthLogs] = useState([]);

  const getCurrentMonth = () => new Date().getMonth();

  useEffect(() => {
    fetch('http://localhost:5000/api/logs')
      .then(res => res.json())
      .then(data => {
        const currentMonth = getCurrentMonth();
        const filtered = data.filter(log => new Date(log.time).getMonth() === currentMonth);
        setLogs(data);
        setMonthLogs(filtered);
      });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>📆 Monthly Upload Report</h2>
      <p>Total Logs This Month: {monthLogs.length}</p>
      <ul>
        {monthLogs.map((log, idx) => (
          <li key={idx}>
            [{log.time}] {log.uploader} uploaded {log.file}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MonthlyReport;
