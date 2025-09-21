const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const app = express();

const PORT = process.env.PORT || 4000;
// Middleware to parse JSON bodies
app.use(express.json());
app.use(cors());
// Simple route to check server
app.get('/', (req, res) => {
  res.send('Hello from backend API!');
});
// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
const getAIResponse = async (message) => {
  // This is a mock response - replace with your actual AI API call
  const responses = [
    "Ithal is a good girl",
    "Ithal is daddys kumbava",
    "Ithals best friend is deya",
    "Ithal loves to play with her toys",
    "Ithal is very smart",
    "Ithal loves to play outside"
  ];
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return responses[Math.floor(Math.random() * responses.length)];
};

// Routes
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await getAIResponse(message);
    
    res.json({
      response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
app.get('/api/health', async (req, res) => {
  const response = await getAIResponse('message');
  res.json({
      response,
      timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});