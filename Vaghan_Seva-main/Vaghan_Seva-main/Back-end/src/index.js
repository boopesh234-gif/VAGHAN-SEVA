const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const connectDB = require('./config/db');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3011;

app.use(cors());
app.use(bodyParser.json());

// Serve static HTML assets
app.use('/html', express.static(path.join(__dirname, '../../html')));

// Serve React build if present
const reactBuildPath = path.join(__dirname, '../../Front-end/build');
app.use(express.static(reactBuildPath));

connectDB();

// Use the auth routes
app.use('/api/auth', authRoutes);

// Fallback to React index.html for client-side routes
app.get('*', (req, res) => {
	res.sendFile(path.join(reactBuildPath, 'index.html'));
});

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
