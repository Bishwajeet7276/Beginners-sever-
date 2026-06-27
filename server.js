const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set up EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes

// Home route - render the examination form
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Examination Form',
    responseMessage: null,
    responseData: null
  });
});

// Handle form submission
app.post('/submit', (req, res) => {
  const { name, message } = req.body;

  // Validate input
  if (!name || !message) {
    return res.status(400).render('index', {
      title: 'Examination Form',
      responseMessage: 'Error: Please fill in all fields',
      responseData: null,
      error: true
    });
  }

  // Process the form data
  const responseData = {
    name: name,
    message: message,
    timestamp: new Date().toLocaleString()
  };

  // Render the page with success response
  res.render('index', {
    title: 'Examination Form',
    responseMessage: `Hello, ${name}! Your message has been received.`,
    responseData: responseData,
    error: false
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { url: req.url });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server`);
});
