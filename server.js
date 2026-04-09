const express = require('express');
const app = express();

const PORT = 3000;

// Root endpoint
app.get('/', (req, res) => {
    res.send('🚀 DevOps Demo App is Running!');
});

// Health check (important for K8s)
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP' });
});

// Version endpoint (useful later in CI/CD)
app.get('/version', (req, res) => {
    res.json({ version: 'v1' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});