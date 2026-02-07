const express = require('express');
const cors = require('cors');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');
const { cleanData } = require('./utils/cleanData');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Multer setup for file uploads
const upload = multer({ dest: 'uploads/' });

// Data File Path
const DATA_FILE = path.join(__dirname, 'data', 'waste_collection.json');

// Helper to read data
const readData = () => {
    if (!fs.existsSync(DATA_FILE)) {
        return [];
    }
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Helper to write data
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// --- ROUTES ---

// 1. Upload Waste Data (CSV)
app.post('/upload-waste-data', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const results = [];
    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            // Clean Data
            const { cleanedRows, removedRows } = cleanData(results);

            // Merge with existing data
            const existingData = readData();
            const newData = [...existingData, ...cleanedRows];
            writeData(newData);

            // Cleanup uploaded file
            fs.unlinkSync(req.file.path);

            res.json({
                message: 'File processed successfully',
                uploadedRows: results.length,
                cleanedRows: cleanedRows.length,
                removedRows: removedRows.length,
                details: { removedRows }
            });
        });
});

// 2. Get All Waste Data
app.get('/waste-data', (req, res) => {
    const data = readData();
    res.json(data);
});

// 3. Analytics: Waste by Type
app.get('/analytics/waste-by-type', (req, res) => {
    const data = readData();
    const stats = data.reduce((acc, curr) => {
        acc[curr.waste_type] = (acc[curr.waste_type] || 0) + curr.weight_kg;
        return acc;
    }, {});

    // Format for chart (labels, values)
    res.json(stats);
});

// 4. Analytics: Daily Waste (Trend)
app.get('/analytics/daily-waste', (req, res) => {
    const data = readData();
    const stats = data.reduce((acc, curr) => {
        const date = curr.date.split('T')[0]; // YYYY-MM-DD
        acc[date] = (acc[date] || 0) + curr.weight_kg;
        return acc;
    }, {});

    // Sort by date
    const sortedStats = Object.entries(stats)
        .sort(([dateA], [dateB]) => new Date(dateA) - new Date(dateB))
        .reduce((acc, [date, weight]) => {
            acc[date] = weight;
            return acc;
        }, {});

    res.json(sortedStats);
});

// 5. Analytics: By Location
app.get('/analytics/by-location', (req, res) => {
    const data = readData();
    const stats = data.reduce((acc, curr) => {
        acc[curr.location] = (acc[curr.location] || 0) + curr.weight_kg;
        return acc;
    }, {});
    res.json(stats);
});

// 6. Analytics: Total Waste
app.get('/analytics/total-waste', (req, res) => {
    const data = readData();
    const totalWeight = data.reduce((sum, curr) => sum + curr.weight_kg, 0);
    const totalRecords = data.length;
    res.json({ totalWeight, totalRecords });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
