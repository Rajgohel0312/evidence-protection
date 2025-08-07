const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function generateReceipt(evidenceData, outputPath) {
    return new Promise((resolve) => {
        const doc = new PDFDocument();
        doc.pipe(fs.createWriteStream(outputPath));

        doc.fontSize(20).text("Evidence Upload Receipt", { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Uploader: ${evidenceData.uploader}`);
        doc.text(`File Name: ${evidenceData.fileName}`);
        doc.text(`Hash: ${evidenceData.hash}`);
        doc.text(`Blockchain Txn: ${evidenceData.txnHash}`);
        doc.text(`Uploaded At: ${new Date().toLocaleString()}`);

        doc.end();
        resolve();
    });
}

module.exports = generateReceipt;
