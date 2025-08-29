# BFHL REST API - VIT Full Stack Question Paper Solution

A REST API built with Node.js and Express.js that processes arrays and returns categorized data according to VIT's full stack question paper requirements.

## 🎯 Features

- **POST /bfhl**: Process array data and return categorized results
- **GET /bfhl**: Health check endpoint
- **Error Handling**: Comprehensive error handling and validation
- **CORS Enabled**: Cross-origin resource sharing support
- **JSON Processing**: Automatic JSON request/response parsing

## 📋 Requirements

The API processes an input array and returns:

1. Status (is_success: true/false)
2. User ID in format: "full_name_ddmmyyyy"
3. Email ID
4. College Roll Number
5. Array of even numbers
6. Array of odd numbers
7. Array of alphabets (converted to uppercase)
8. Array of special characters
9. Sum of all numbers (as string)
10. Concatenation of alphabetical characters in reverse order with alternating caps

## 🚀 Quick Start

### Local Development

1. **Clone and Setup**
   ```bash
   git clone <your-repo-url>
   cd bfhl-api
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   # or
   npm start
   ```

3. **Test the API**
   ```bash
   curl -X POST http://localhost:3000/bfhl \
   -H "Content-Type: application/json" \
   -d '{"data": ["a","1","334","4","R", "$"]}'
   ```

### Deployment to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow the prompts and your API will be live!**

## 📚 API Documentation

### POST /bfhl

**Endpoint:** `POST /bfhl`  
**Content-Type:** `application/json`

**Request Body:**
```json
{
  "data": ["a","1","334","4","R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334","4"],
  "alphabets": ["A","R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /bfhl

**Endpoint:** `GET /bfhl`

**Response:**
```json
{
  "operation_code": 1
}
```

## 📝 Examples

### Example 1
**Request:**
```json
{
  "data": ["a","1","334","4","R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334","4"],
  "alphabets": ["A","R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### Example 2
**Request:**
```json
{
  "data": ["2","a", "y", "4", "&", "-", "*", "5","92","b"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["5"],
  "even_numbers": ["2","4","92"],
  "alphabets": ["A", "Y", "B"],
  "special_characters": ["&", "-", "*"],
  "sum": "103",
  "concat_string": "ByA"
}
```

### Example 3
**Request:**
```json
{
  "data": ["A","ABcD","DOE"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": [],
  "even_numbers": [],
  "alphabets": ["A","ABCD","DOE"],
  "special_characters": [],
  "sum": "0",
  "concat_string": "EoDdCbAa"
}
```

## 🛠 Project Structure

```
bfhl-api/
├── api/
│   └── index.js          # Main API file (Vercel serverless function)
├── package.json          # Dependencies and scripts
├── vercel.json          # Vercel deployment configuration
└── README.md            # Documentation
```

## 🧪 Testing

### Using curl
```bash
# POST request test
curl -X POST https://your-api-url.vercel.app/bfhl \
-H "Content-Type: application/json" \
-d '{"data": ["a","1","334","4","R", "$"]}'

# GET request test
curl https://your-api-url.vercel.app/bfhl
```

### Using Postman
1. Set method to POST
2. URL: `https://your-api-url.vercel.app/bfhl`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
   ```json
   {
     "data": ["a","1","334","4","R", "$"]
   }
   ```

## ⚙️ Configuration

### Environment Variables
No environment variables are required for basic operation, but you can customize:

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)

### Customization
Before deploying, update the following in `api/index.js`:

```javascript
const response = {
  is_success: true,
  user_id: "your_name_ddmmyyyy",     // Update with your details
  email: "your_email@domain.com",    // Update with your email
  roll_number: "YOUR_ROLL_NUMBER",   // Update with your roll number
  // ... rest of the response
};
```

## 🚨 Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Missing or invalid data
- **500 Internal Server Error**: Server-side processing errors
- **404 Not Found**: Invalid routes

## 📊 Best Practices Implemented

- ✅ RESTful API design
- ✅ JSON request/response handling
- ✅ CORS support
- ✅ Error handling middleware
- ✅ Input validation
- ✅ Proper HTTP status codes
- ✅ Clean code structure
- ✅ Documentation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- VIT University for the comprehensive full stack question paper
- Express.js team for the excellent web framework
- Vercel for the serverless deployment platform
