const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const Item = require('./models/Item');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const PORT = 8000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// GET /api/items - Get all items
app.get('/api/items', async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/items - Create a new item
app.post('/api/items', async (req, res) => {
    const item = new Item({
        name: req.body.name,
        description: req.body.description,
    });

    try {
        const newItem = await item.save();
        res.status(201).json(newItem);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT /api/items/:id - Update an item
app.put('/api/items/:id', async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ message: 'Item not found' });

        if (req.body.name) item.name = req.body.name;
        if (req.body.description) item.description = req.body.description;

        const updatedItem = await item.save();
        res.json(updatedItem);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE /api/items/:id - Delete an item
app.delete('/api/items/:id', async (req, res) => {
    try {
        // Implement delete logic safely
        // Using findByIdAndDelete which is cleaner
        const result = await Item.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ message: 'Item not found' });

        res.json({ message: 'Item deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
