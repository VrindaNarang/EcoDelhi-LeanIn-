const app = require('express')();
const cors = require('cors');
const multer = require('multer');
const { cleanData } = require('../server/utils/cleanData'); // Adjust path
// Note: 'fs' and persistent storage won't work on Vercel naturally. 
// We will mock readData for the demo.

app.use(cors());
app.use(require('express').json());

// Mock Data for Vercel Demo
const MOCK_DATA = [
    { waste_type: "Organic", weight_kg: 45, date: "2023-10-25", location: "Rohini" },
    { waste_type: "Plastic", weight_kg: 12, date: "2023-10-25", location: "Dwarka" },
    { waste_type: "Organic", weight_kg: 30, date: "2023-10-26", location: "Rohini" },
    { waste_type: "E-Waste", weight_kg: 5, date: "2023-10-26", location: "Pitampura" }
];

// Helper to simulate data read
const readData = () => MOCK_DATA;

app.get('/api/waste-data', (req, res) => {
    res.json(readData());
});

app.get('/api/analytics/waste-by-type', (req, res) => {
    const data = readData();
    const stats = data.reduce((acc, curr) => {
        acc[curr.waste_type] = (acc[curr.waste_type] || 0) + curr.weight_kg;
        return acc;
    }, {});
    res.json(stats);
});

app.get('/api/analytics/daily-waste', (req, res) => {
    const data = readData();
    const stats = data.reduce((acc, curr) => {
        const date = curr.date; // already YYYY-MM-DD in mock
        acc[date] = (acc[date] || 0) + curr.weight_kg;
        return acc;
    }, {});
    res.json(stats);
});

app.get('/api/analytics/by-location', (req, res) => {
    const data = readData();
    const stats = data.reduce((acc, curr) => {
        acc[curr.location] = (acc[curr.location] || 0) + curr.weight_kg;
        return acc;
    }, {});
    res.json(stats);
});

app.get('/api/analytics/total-waste', (req, res) => {
    const data = readData();
    const totalWeight = data.reduce((sum, curr) => sum + curr.weight_kg, 0);
    const totalRecords = data.length;
    res.json({ totalWeight, totalRecords });
});

app.post('/api/upload-waste-data', (req, res) => {
    // Cannot handle actual file upload persistence on Vercel free tier easily without ext storage
    res.json({
        message: 'File processed successfully (Demo Mode)',
        uploadedRows: 5,
        cleanedRows: 5,
        removedRows: 0,
        details: { removedRows: [] }
    });
});

module.exports = app;
