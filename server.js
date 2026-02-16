// Simple Express server to serve design.html
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve the design.html file at the root URL
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'design.html'));
});

// Serve static files if needed (e.g., CSS, JS)
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
