const express = require('express');
const cors = require('cors');
const https = require('https');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000; // Changed default from 8080 to 3000

// Trust proxy for HTTPS deployment
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (your HTML form)
app.use(express.static(path.join(__dirname)));

// Google Apps Script configuration
const GOOGLE_APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;

// Google Apps Script helper function
async function sendToGoogleSheet(data) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify(data);
        
        // Validate URL
        let url;
        try {
            url = new URL(GOOGLE_APPS_SCRIPT_URL);
        } catch (error) {
            reject(new Error('Invalid Google Apps Script URL: ' + GOOGLE_APPS_SCRIPT_URL));
            return;
        }
        
        const options = {
            hostname: url.hostname,
            port: 443,
            path: url.pathname + url.search,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            },
            timeout: 10000 // 10 second timeout
        };
        
        const req = https.request(options, (res) => {
            let responseData = '';
            
            res.on('data', (chunk) => {
                responseData += chunk;
            });
            
            res.on('end', () => {
                console.log('Google Apps Script response status:', res.statusCode);
                console.log('Google Apps Script raw response:', responseData);
                
                try {
                    const response = JSON.parse(responseData);
                    resolve(response);
                } catch (error) {
                    // If response isn't JSON, assume success if status is good
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({ success: true, message: 'Data sent successfully' });
                    } else {
                        reject(new Error('HTTP Error ' + res.statusCode + ': ' + responseData));
                    }
                }
            });
        });
        
        req.on('error', (error) => {
            console.error('HTTPS request error:', error);
            reject(error);
        });
        
        req.on('timeout', () => {
            req.destroy();
            reject(new Error('Request timed out after 10 seconds'));
        });
        
        req.write(postData);
        req.end();
    });
}

// Function to send data to Google Apps Script
async function appendToGoogleSheet(data) {
    try {
        console.log('Sending data to Google Apps Script:', data);
        
        const result = await sendToGoogleSheet(data);
        
        console.log('Google Apps Script response:', result);
        
        return { 
            success: result.success !== false, 
            message: result.message || 'Data saved successfully!' 
        };
        
    } catch (error) {
        console.error('Error sending to Google Apps Script:', error);
        return { 
            success: false, 
            message: 'Error saving data: ' + error.message 
        };
    }
}


// Initialize Google Apps Script
(async () => {
    try {
        if (!GOOGLE_APPS_SCRIPT_URL) {
            console.warn('⚠️  GOOGLE_APPS_SCRIPT_URL not found in environment variables.');
            console.warn('   Please check GOOGLE_APPS_SCRIPT_SETUP.md for setup instructions.');
        } else {
            console.log('🔗 Google Apps Script integration initialized');
            console.log('📊 Webhook URL:', GOOGLE_APPS_SCRIPT_URL);
        }
    } catch (error) {
        console.error('Error during Google Apps Script initialization:', error.message);
    }
})();

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'mayna-diamonds-feedback.html'));
});

// Feedback submission endpoint
app.post('/submit-feedback', async (req, res) => {
    console.log('Received feedback data:', req.body);
    
    // Validate required configuration
    if (!GOOGLE_APPS_SCRIPT_URL || GOOGLE_APPS_SCRIPT_URL === 'your_google_apps_script_url_here') {
        console.error('Google Apps Script URL not configured');
        return res.status(500).json({
            success: false,
            message: 'Google Apps Script not configured. Please check setup instructions.'
        });
    }
    
    // Basic validation of request data
    if (!req.body || typeof req.body !== 'object') {
        return res.status(400).json({
            success: false,
            message: 'Invalid request data. Please check your form submission.'
        });
    }
    
    try {
        const result = await appendToGoogleSheet(req.body);
        
        if (result.success) {
            res.status(200).json({
                success: true,
                message: 'Thank you for your valuable feedback! Your response has been recorded.'
            });
        } else {
            res.status(500).json({
                success: false,
                message: result.message
            });
        }
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error occurred while saving your feedback.'
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'Server is running!', 
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development',
        port: PORT,
        uptime: process.uptime()
    });
});

// Get feedback data from Google Apps Script (GET request)
app.get('/view-feedback', async (req, res) => {
    try {
        if (!GOOGLE_APPS_SCRIPT_URL) {
            return res.status(500).json({
                success: false,
                message: 'Google Apps Script not configured. Please check setup instructions.'
            });
        }
        
        // Make GET request to Google Apps Script
        const url = new URL(GOOGLE_APPS_SCRIPT_URL);
        const options = {
            hostname: url.hostname,
            port: 443,
            path: url.pathname + url.search,
            method: 'GET'
        };
        
        const response = await new Promise((resolve, reject) => {
            const req = https.request(options, (res) => {
                let data = '';
                
                res.on('data', (chunk) => {
                    data += chunk;
                });
                
                res.on('end', () => {
                    try {
                        resolve(JSON.parse(data));
                    } catch (error) {
                        resolve({ success: false, message: 'Error parsing response' });
                    }
                });
            });
            
            req.on('error', reject);
            req.end();
        });
        
        res.json(response);
        
    } catch (error) {
        console.error('Error reading from Google Apps Script:', error);
        res.status(500).json({
            success: false,
            message: 'Error reading feedback data: ' + error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Data will be saved via Google Apps Script:`, GOOGLE_APPS_SCRIPT_URL ? 'Configured' : 'Not configured');
    console.log(`📝 Submit feedback at: http://localhost:${PORT}`);
    console.log(`👀 View feedback data at: http://localhost:${PORT}/view-feedback`);
    console.log(`⚙️  Health check at: http://localhost:${PORT}/health`);
    
    if (!GOOGLE_APPS_SCRIPT_URL) {
        console.log('');
        console.log('⚠️  WARNING: Google Apps Script not configured!');
        console.log('   Please check GOOGLE_APPS_SCRIPT_SETUP.md for setup instructions.');
    }
});
