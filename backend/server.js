const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
    const mongoURI = process.env.MONGODB_URI || 'mongodb+srv://Zarkhman:nhEU9a8xe1OHBLeu@cluster0.dabjld5.mongodb.net/mushaimCollection?retryWrites=true&w=majority';
    
    try {
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ MongoDB Atlas connected successfully!');
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        console.log('⚠️  Server will continue running without database connection');
    }
};

// Connect to database
connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/orders', require('./routes/orderRoutes')); // Add this line

// Simple test route
app.get('/', (req, res) => {
    res.json({ 
        message: 'Mushaim Collection Backend is running!',
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});