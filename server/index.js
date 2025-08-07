const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const mime = require("mime-types");

const generateReceipt = require("./pdfGenerator");
const { addLog, readLogs } = require("./logsUtils");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // frontend port
    credentials: true,
  })
);
app.use(express.json());

// ✅ Directories
const evidenceDir = path.join(__dirname, "../evidence_files");
const receiptDir = path.join(__dirname, "../receipts");

if (!fs.existsSync(evidenceDir)) fs.mkdirSync(evidenceDir);
if (!fs.existsSync(receiptDir)) fs.mkdirSync(receiptDir);

app.use("/evidence_files", express.static(evidenceDir));
app.use("/receipts", express.static(receiptDir));

// ✅ Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, evidenceDir),
  filename: (req, file, cb) => {
    const sanitizedName = file.originalname.replace(/\s+/g, "_");
    cb(null, `${Date.now()}-${sanitizedName}`);
  },
});
const upload = multer({ storage });

// ✅ Upload route
app.post("/api/upload", (req, res) => {
  upload.single("evidence")(req, res, async function (err) {
    if (err instanceof multer.MulterError) {
      return res.status(500).send("Multer error during upload.");
    } else if (err) {
      return res.status(400).send("Only PDF files are allowed.");
    }

    if (!req.file) return res.status(400).send("No file uploaded.");

    const uploader = req.headers["x-uploader"] || "unknown";
    const hash = "sample_file_hash_here"; // placeholder
    const txnHash = "sample_transaction_hash_here"; // placeholder

    try {
      const receiptFilePath = path.join(receiptDir, `${req.file.filename}-receipt.pdf`);

      await generateReceipt(
        {
          uploader,
          fileName: req.file.originalname,
          hash,
          txnHash,
        },
        receiptFilePath
      );

      // Log saved data
      addLog({
        action: "Upload",
        file: req.file.filename,
        uploader,
      });

      res.status(200).json({
        message: "PDF uploaded and receipt generated",
        originalName: req.file.originalname,
        savedName: req.file.filename,
        receipt: `${req.file.filename}-receipt.pdf`,
      });
    } catch (err) {
      console.error("Upload error:", err);
      res.status(500).send("Internal Server Error");
    }
  });
});

// ✅ View file
app.get("/api/view/:filename", (req, res) => {
  const filePath = path.join(evidenceDir, decodeURIComponent(req.params.filename));
  if (fs.existsSync(filePath)) {
    res.setHeader("Content-Type", mime.lookup(filePath) || "application/octet-stream");
    res.sendFile(filePath);
  } else {
    res.status(404).send("File not found");
  }
});

// ✅ Download file
app.get("/api/download/:filename", (req, res) => {
  const filePath = path.join(evidenceDir, decodeURIComponent(req.params.filename));
  if (fs.existsSync(filePath)) {
    res.download(filePath);
  } else {
    res.status(404).send("File not found");
  }
});

// ✅ Login route (JWT)
app.post("/api/login", (req, res) => {
  const { authenticateUser, generateToken } = require("./utils/users");
  const { username, password } = req.body;
  const user = authenticateUser(username, password);

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = generateToken(user);
  res.json({ token, role: user.role });
});

// ✅ Logs route
app.get("/api/logs", (req, res) => {
  const logs = readLogs();
  res.json(logs);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
