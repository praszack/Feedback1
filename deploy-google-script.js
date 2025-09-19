#!/usr/bin/env node

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Colors for console output
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m'
};

function colorLog(color, message) {
    console.log(color + message + colors.reset);
}

function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function updateEnvFile(scriptUrl) {
    const envPath = path.join(__dirname, '.env');
    
    try {
        let envContent = '';
        if (fs.existsSync(envPath)) {
            envContent = fs.readFileSync(envPath, 'utf8');
        }
        
        // Update or add the Google Apps Script URL
        const urlLine = `GOOGLE_APPS_SCRIPT_URL=${scriptUrl}`;
        
        if (envContent.includes('GOOGLE_APPS_SCRIPT_URL=')) {
            // Replace existing URL
            envContent = envContent.replace(/GOOGLE_APPS_SCRIPT_URL=.*/, urlLine);
        } else {
            // Add new URL line
            if (!envContent.includes('# Google Apps Script Configuration')) {
                envContent = '# Google Apps Script Configuration\n' + urlLine + '\n\n' + envContent;
            } else {
                envContent = envContent.replace(
                    '# Google Apps Script Configuration',
                    '# Google Apps Script Configuration\n' + urlLine
                );
            }
        }
        
        fs.writeFileSync(envPath, envContent);
        colorLog(colors.green, '✅ Updated .env file with Google Apps Script URL');
        
    } catch (error) {
        colorLog(colors.red, '❌ Error updating .env file: ' + error.message);
    }
}

async function main() {
    console.log('\n' + colors.bright + colors.blue + '🚀 Google Apps Script Deployment Assistant' + colors.reset);
    console.log('========================================\n');
    
    colorLog(colors.cyan, 'This script will help you deploy your Google Apps Script and configure your application.\n');
    
    // Step 1: Instructions
    colorLog(colors.yellow, '📋 STEP 1: Follow these instructions to deploy your Google Apps Script:');
    console.log('');
    console.log('1. Go to https://sheets.google.com');
    console.log('2. Create a new spreadsheet');
    console.log('3. Name it "Mayna Diamonds Feedback"');
    console.log('4. Go to Extensions → Apps Script');
    console.log('5. Delete any default code in the editor');
    console.log('6. Copy the code from google-apps-script.js and paste it');
    console.log('7. Save the project (Ctrl+S)');
    console.log('8. Name your project "Mayna Diamonds Feedback Handler"');
    console.log('');
    
    colorLog(colors.yellow, '🚀 STEP 2: Deploy as Web App:');
    console.log('');
    console.log('1. Click Deploy → New deployment');
    console.log('2. Click the gear icon ⚙️ next to "Type"');
    console.log('3. Select "Web app"');
    console.log('4. Set Description: "Mayna Diamonds Feedback Webhook"');
    console.log('5. Set Execute as: "Me"');
    console.log('6. Set Who has access: "Anyone"');
    console.log('7. Click Deploy');
    console.log('8. Copy the Web App URL (it will look like:');
    console.log('   https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec)');
    console.log('');
    
    const proceed = await question(colorLog(colors.magenta, 'Have you completed the above steps? (y/N): '));
    
    if (proceed.toLowerCase() !== 'y' && proceed.toLowerCase() !== 'yes') {
        colorLog(colors.yellow, '👋 No problem! Come back when you\'re ready.');
        rl.close();
        return;
    }
    
    console.log('');
    const scriptUrl = await question(colorLog(colors.cyan, 'Please paste your Google Apps Script Web App URL here: '));
    
    if (!scriptUrl || !scriptUrl.includes('script.google.com')) {
        colorLog(colors.red, '❌ Invalid URL. Please make sure you copied the correct Google Apps Script Web App URL.');
        rl.close();
        return;
    }
    
    // Update .env file
    await updateEnvFile(scriptUrl.trim());
    
    console.log('');
    colorLog(colors.green, '🎉 Configuration completed successfully!');
    console.log('');
    colorLog(colors.blue, '📝 Next steps:');
    console.log('1. Run: npm start');
    console.log('2. Open: http://localhost:8080');
    console.log('3. Test the feedback form');
    console.log('4. Check your Google Sheet for data');
    console.log('');
    
    const testNow = await question(colorLog(colors.magenta, 'Would you like to test the configuration now? (y/N): '));
    
    if (testNow.toLowerCase() === 'y' || testNow.toLowerCase() === 'yes') {
        console.log('');
        colorLog(colors.blue, '🧪 Testing Google Apps Script connection...');
        
        const https = require('https');
        const testData = {
            liked_most: ['Test'],
            planning_to_buy: 'Test',
            jewel_types: ['Test'],
            experience_rating: '5',
            name: 'Test User',
            whatsapp: '+91 1234567890'
        };
        
        const postData = JSON.stringify(testData);
        const url = new URL(scriptUrl.trim());
        
        const options = {
            hostname: url.hostname,
            port: 443,
            path: url.pathname + url.search,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };
        
        const req = https.request(options, (res) => {
            let responseData = '';
            
            res.on('data', (chunk) => {
                responseData += chunk;
            });
            
            res.on('end', () => {
                try {
                    const response = JSON.parse(responseData);
                    if (response.success) {
                        colorLog(colors.green, '✅ Test successful! Check your Google Sheet for test data.');
                    } else {
                        colorLog(colors.red, '❌ Test failed: ' + response.message);
                    }
                } catch (error) {
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        colorLog(colors.green, '✅ Test successful! (Non-JSON response but HTTP status OK)');
                    } else {
                        colorLog(colors.red, '❌ Test failed with HTTP status: ' + res.statusCode);
                    }
                }
                rl.close();
            });
        });
        
        req.on('error', (error) => {
            colorLog(colors.red, '❌ Test failed: ' + error.message);
            rl.close();
        });
        
        req.write(postData);
        req.end();
    } else {
        rl.close();
    }
}

main().catch(error => {
    colorLog(colors.red, '❌ Error: ' + error.message);
    rl.close();
});