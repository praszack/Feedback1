# Mayna Diamonds Feedback System

A complete feedback form system that stores data in Google Sheets using Google Apps Script with a modern, responsive design.

## 🚀 Features

- ✨ Modern, responsive feedback form
- 📊 Real-time data storage in Google Sheets
- 🔗 Google Apps Script integration (no API keys needed!)
- 🌟 5-star rating system
- ✅ Multi-select options for preferences
- 📱 Mobile-friendly design
- 🔄 Real-time form submission
- 📈 Easy data viewing directly in Google Sheets
- 🆓 Completely free solution

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## 🛠️ Setup Instructions

### 1. Install Dependencies
```bash
cd "C:\Users\prash\OneDrive\Documents\New workflow"
npm install
```

### 2. Set up Google Apps Script Integration
```bash
npm run setup
```

This will run an interactive script that guides you through:
- Creating a Google Sheet
- Setting up the Google Apps Script
- Configuring the webhook URL
- Testing the connection

**Alternative manual setup**: Follow the instructions in `GOOGLE_APPS_SCRIPT_SETUP.md`

### 3. Start the Server
```bash
npm start
```

### 3. Access the Application
- Open your browser and go to: `http://localhost:8080`
- The feedback form will be accessible at the root URL
- View submitted data at: `http://localhost:8080/view-feedback`

## 📁 File Structure

```
├── package.json              # Dependencies and scripts
├── server.js                 # Backend server with Google Apps Script integration
├── google-apps-script.js     # Google Apps Script code
├── deploy-google-script.js   # Interactive deployment helper
├── mayna-diamonds-feedback.html  # Frontend form
├── GOOGLE_APPS_SCRIPT_SETUP.md   # Manual setup guide
├── GOOGLE_SHEETS_SETUP.md    # Alternative Google Sheets API setup
├── .env                      # Environment configuration
└── README.md                 # This file
```

## 📊 Google Sheet Structure

The system automatically creates a Google Sheet with these columns:
- **Submission Date**: Date of form submission
- **Submission Time**: Time of form submission  
- **Liked Most**: What customers liked most (can be multiple)
- **Planning to Buy**: Customer's purchase intentions
- **Jewel Types**: Types of jewelry they're interested in
- **Experience Rating**: 1-5 star rating
- **Name**: Customer name
- **WhatsApp Number**: Contact number

✅ **Benefits of Google Sheets Integration:**
- Real-time data updates
- No file storage limitations
- Easy sharing and collaboration
- Built-in data analysis tools
- Automatic backups
- Free forever (within Google's limits)

## 🔗 API Endpoints

- `GET /` - Serves the feedback form
- `POST /submit-feedback` - Submits feedback data to Google Sheet
- `GET /view-feedback` - View all feedback data from Google Sheet as JSON
- `GET /health` - Server health check

## 🛠️ Available Scripts

- `npm start` - Start the server
- `npm run setup` - Interactive Google Apps Script setup
- `npm run deploy-script` - Re-run the deployment assistant

## 🌐 Hosting Options (Zero Cost)

### 1. **Render** (Recommended) ⭐
- **Free Tier**: 750 hours/month
- **Pros**: Easy deployment, automatic SSL, custom domains
- **Cons**: Sleeps after 15 mins of inactivity
- **Setup**: Connect GitHub repo and deploy

### 2. **Railway**
- **Free Tier**: $5 credit monthly
- **Pros**: Very easy setup, good performance
- **Cons**: Limited free credit
- **Setup**: Connect repo and deploy

### 3. **Cyclic**
- **Free Tier**: Unlimited for personal use
- **Pros**: No sleep mode, fast deployment
- **Cons**: Newer platform
- **Setup**: GitHub integration

### 4. **Glitch**
- **Free Tier**: Always available
- **Pros**: Great for prototyping, web-based editor
- **Cons**: Limited storage and CPU
- **Setup**: Import from GitHub

### 5. **Heroku** (Limited Free)
- **Free Tier**: 550-1000 hours/month
- **Pros**: Very reliable, good documentation
- **Cons**: Requires credit card for verification
- **Setup**: Use Heroku CLI or GitHub integration

## 🚀 Deployment Steps (Render Example)

1. Push your code to GitHub
2. Go to [render.com](https://render.com)
3. Create account and connect GitHub
4. Create "New Web Service"
5. Select your repository
6. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node.js
7. Deploy!

## ⚠️ Important Notes for Hosting

- Data is stored in Google Sheets (no server-side storage needed)
- Google Apps Script webhooks work from any hosting platform
- No API keys or complex authentication required
- Your Google Sheet can be accessed and shared with team members

## 🔧 Production Considerations

For a production setup, consider:
- Adding form validation and rate limiting
- Implementing authentication for viewing data
- Using environment variables for all configuration
- Setting up monitoring and alerts
- Adding HTTPS (most hosting platforms provide this automatically)

## 🐛 Troubleshooting

### Google Apps Script Issues
- **"Google Apps Script not configured"**: Run `npm run setup` again
- **Data not appearing in sheet**: Check the Apps Script execution log in Google Apps Script editor
- **Permission errors**: Make sure you deployed the script with "Execute as: Me" and "Access: Anyone"

### Server Issues
- **"Cannot connect to server"**: Make sure the server is running with `npm start`
- **"Invalid JSON"**: Check the form data structure in browser developer tools
- **Timeout errors**: Google Apps Script might be slow; this is normal for the first request

### Form Issues
- **Form not submitting**: Check browser console for errors
- **Data missing**: Ensure all required fields are filled
- **Mobile display issues**: The form is responsive, try refreshing the page

## 💡 Tips

- The Google Sheet headers are automatically set up by the script
- Data appears in real-time in your Google Sheet
- You can share the Google Sheet with team members for collaborative access
- Use Google Sheets' built-in features for data analysis and visualization
- The system works within Google's free usage limits (very generous for most use cases)
