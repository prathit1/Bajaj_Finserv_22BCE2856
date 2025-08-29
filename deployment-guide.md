# VIT Full Stack Question Paper - Complete Solution Guide

## 📋 Project Overview

This is a comprehensive solution for the VIT Full Stack Question Paper that requires building and hosting a REST API. The API processes input arrays and returns categorized data according to specific requirements.

## 🎯 Assignment Requirements

**Objective**: Build and host a REST API (Method: POST) that takes in an array and returns:

1. **Status** (is_success: true/false)
2. **User ID** in format: "full_name_ddmmyyyy"
3. **Email ID**
4. **College Roll Number**
5. **Array for even numbers**
6. **Array for odd numbers**
7. **Array for alphabets** (converted to uppercase)
8. **Array for special characters**
9. **Sum of numbers** (returned as string)
10. **Concatenation of alphabetical characters** in reverse order with alternating caps

## 🛠 Tech Stack Used

- **Backend**: Node.js with Express.js
- **Hosting**: Vercel (serverless functions)
- **Language**: JavaScript
- **HTTP Method**: POST
- **Route**: `/bfhl`

## 📁 Project Structure

```
bfhl-api/
├── api/
│   └── index.js          # Main API serverless function
├── package.json          # Dependencies and scripts
├── vercel.json          # Vercel deployment configuration
├── README.md            # Comprehensive documentation
├── .gitignore           # Git ignore patterns
└── deployment-guide.md   # This deployment guide
```

## 🚀 Local Development Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager
- Git for version control

### Step-by-Step Setup

1. **Initialize Project**
   ```bash
   mkdir bfhl-api
   cd bfhl-api
   npm init -y
   ```

2. **Install Dependencies**
   ```bash
   npm install express
   npm install --save-dev nodemon
   ```

3. **Create Project Files**
   - Copy the provided `api/index.js` file
   - Copy the `package.json` configuration
   - Copy the `vercel.json` configuration

4. **Local Testing**
   ```bash
   npm run dev
   # Server will start on http://localhost:3000
   ```

5. **Test the API**
   ```bash
   curl -X POST http://localhost:3000/bfhl \
   -H "Content-Type: application/json" \
   -d '{"data": ["a","1","334","4","R", "$"]}'
   ```

## ☁️ Deployment to Vercel

### Method 1: Vercel CLI (Recommended)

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

4. **Follow Interactive Setup**
   - Choose your project name
   - Select "Node.js" as framework
   - Use default settings
   - Confirm deployment

### Method 2: GitHub Integration

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: BFHL API"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Deploy with default settings

## 🧪 API Testing

### Test Cases

**Test Case 1:**
```bash
curl -X POST https://your-api-url.vercel.app/bfhl \
-H "Content-Type: application/json" \
-d '{"data": ["a","1","334","4","R", "$"]}'
```

**Expected Response:**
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

**Test Case 2:**
```bash
curl -X POST https://your-api-url.vercel.app/bfhl \
-H "Content-Type: application/json" \
-d '{"data": ["2","a", "y", "4", "&", "-", "*", "5","92","b"]}'
```

**Expected Response:**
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

## ⚙️ Customization Before Submission

**IMPORTANT**: Update the following details in `api/index.js`:

```javascript
const response = {
  is_success: true,
  user_id: "your_name_ddmmyyyy",        // Update with YOUR details
  email: "your_email@domain.com",       // Update with YOUR email
  roll_number: "YOUR_ROLL_NUMBER",      // Update with YOUR roll number
  // ... rest remains same
};
```

## 📝 Submission Checklist

- [ ] Code pushed to public GitHub repository
- [ ] API deployed and accessible via HTTPS
- [ ] POST /bfhl endpoint working correctly
- [ ] All test cases pass
- [ ] Personal details updated (user_id, email, roll_number)
- [ ] API URL ends with `/bfhl`
- [ ] Returns status code 200 for successful requests
- [ ] Numbers returned as strings

## 🔍 Troubleshooting

### Common Issues and Solutions

**1. CORS Errors**
- The API includes CORS headers for all origins
- If issues persist, check browser console

**2. 404 Not Found**
- Ensure URL ends with `/bfhl`
- Check Vercel deployment logs

**3. 500 Internal Server Error**
- Check request body format (must be valid JSON)
- Ensure `data` field exists in request body

**4. Deployment Fails**
- Verify `vercel.json` configuration
- Check Node.js version compatibility

### Debugging Commands

```bash
# Check API status
curl https://your-api-url.vercel.app/bfhl

# View Vercel logs
vercel logs

# Test locally
npm run dev
```

## 📊 Performance Considerations

- **Serverless Function**: Automatically scales with demand
- **Cold Start**: First request may be slower (~2-3 seconds)
- **Memory Usage**: Optimized for minimal memory footprint
- **Response Time**: Typical response time < 100ms after cold start

## 🛡️ Security Features

- Input validation for array data
- Error handling to prevent crashes
- CORS configuration for web access
- No sensitive data exposure in error messages

## 📈 Best Practices Implemented

- ✅ RESTful API design principles
- ✅ Proper HTTP status codes
- ✅ JSON request/response handling
- ✅ Comprehensive error handling
- ✅ Clean code structure and documentation
- ✅ Environment-ready configuration
- ✅ Git version control ready

## 🎓 Learning Outcomes

This project demonstrates proficiency in:
- Node.js and Express.js backend development
- RESTful API design and implementation
- Cloud deployment with Vercel
- JSON data processing and manipulation
- Error handling and validation
- Version control with Git
- API documentation and testing

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify all files are correctly configured
3. Test locally before deploying
4. Check Vercel deployment logs for errors

## 🏆 Submission

1. **Final checklist completed** ✅
2. **API tested and working** ✅
3. **GitHub repository public** ✅
4. **Submit API URL** to the provided form: `https://your-api-url.vercel.app/bfhl`

---

**Good luck with your submission! 🚀**