const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, 'logs.json');

const readLogs = () => {
  if (!fs.existsSync(logPath)) fs.writeFileSync(logPath, '[]');
  const data = fs.readFileSync(logPath);
  return JSON.parse(data);
};

const addLog = (log) => {
  const logs = readLogs();
  logs.push({ ...log, time: new Date().toISOString() });
  fs.writeFileSync(logPath, JSON.stringify(logs, null, 2));
};

module.exports = { readLogs, addLog };
