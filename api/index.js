const express = require('express');
const app = express();

// Enable JSON parsing
app.use(express.json());

// Enable CORS for all origins (for testing purposes)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Function to process the input array
function processArray(data) {
  try {
    if (!Array.isArray(data)) {
      throw new Error('Input must be an array');
    }

    const numbers = [];
    const alphabets = [];
    const specialCharacters = [];

    // Categorize input elements
    data.forEach(item => {
      const strItem = String(item);

      if (/^\d+$/.test(strItem)) {
        // It's a number
        numbers.push(strItem);
      } else if (/^[a-zA-Z]+$/.test(strItem)) {
        // It's alphabetic
        alphabets.push(strItem.toUpperCase());
      } else {
        // It's a special character or mixed
        specialCharacters.push(strItem);
      }
    });

    // Separate odd and even numbers
    const oddNumbers = numbers.filter(num => parseInt(num) % 2 === 1);
    const evenNumbers = numbers.filter(num => parseInt(num) % 2 === 0);

    // Calculate sum of all numbers
    const sum = numbers.reduce((acc, num) => acc + parseInt(num), 0);

    // Concatenate all alphabetical characters in reverse order with alternating caps
    const allAlphabets = alphabets.join('');
    const reversedAlphabets = allAlphabets.split('').reverse().join('');

    let concatString = '';
    for (let i = 0; i < reversedAlphabets.length; i++) {
      if (i % 2 === 0) {
        concatString += reversedAlphabets[i].toUpperCase();
      } else {
        concatString += reversedAlphabets[i].toLowerCase();
      }
    }

    return {
      oddNumbers,
      evenNumbers,
      alphabets,
      specialCharacters,
      sum: sum.toString(),
      concatString
    };
  } catch (error) {
    throw error;
  }
}

// POST /bfhl endpoint
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;

    if (!data) {
      return res.status(400).json({
        is_success: false,
        error: 'Missing data field in request body'
      });
    }

    const result = processArray(data);

    const response = {
      is_success: true,
      user_id: "Pathit_Singh_11042004", // Replace with your actual details
      email: "prathit.singh2022@vitstudent.ac.in", // Replace with your actual email
      roll_number: "22BCE2856", // Replace with your actual roll number
      odd_numbers: result.oddNumbers,
      even_numbers: result.evenNumbers,
      alphabets: result.alphabets,
      special_characters: result.specialCharacters,
      sum: result.sum,
      concat_string: result.concatString
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      error: 'Internal server error'
    });
  }
});

// GET /bfhl endpoint for testing
app.get('/bfhl', (req, res) => {
  res.status(200).json({
    operation_code: 1
  });
});

// Health check endpoint
app.get('/', (req, res) => {
  res.send('BFHL API is running!');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    is_success: false,
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    is_success: false,
    error: 'Route not found'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;