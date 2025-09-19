# Google Apps Script Setup Instructions

## Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Mayna Diamonds Feedback" (or any name you prefer)
4. Keep this tab open - you'll need the spreadsheet later

## Step 2: Create Google Apps Script
1. Go to [Google Apps Script](https://script.google.com)
2. Click "New project"
3. Delete the default code
4. Copy and paste the entire content from `google-apps-script.js` file in this folder
5. Save the project (Ctrl+S) and give it a name like "Mayna Feedback Handler"

## Step 3: Connect Script to Your Google Sheet
1. In the Apps Script editor, click the "Resources" menu (or "Extensions" in newer interface)
2. Select the Google Sheet you created in Step 1
3. Or manually: In your script, make sure it's pointing to the right spreadsheet

## Step 4: Deploy as Web App
1. In Google Apps Script, click "Deploy" → "New deployment"
2. Choose type: "Web app"
3. Set execute as: "Me"
4. Set access: "Anyone" (this allows your server to send data)
5. Click "Deploy"
6. **Copy the Web App URL** - this is what you need!

## Step 5: Update Your .env File
1. Open the `.env` file in this folder
2. Replace `your_google_apps_script_url_here` with the Web App URL from Step 4
3. Save the file

Example:
```
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbzXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec
```

## Step 6: Test Your Setup
1. Start your server: `node server.js`
2. Open http://localhost:3000 in your browser
3. Fill out and submit the feedback form
4. Check your Google Sheet - you should see the data appear!

## Troubleshooting
- Make sure the Web App is deployed with "Anyone" access
- Verify the URL in your .env file is correct (should end with `/exec`)
- Check the server console for any error messages
- Make sure your Google Sheet allows the script to write to it

## Security Note
The Web App URL is safe to use as it's designed for this purpose. However, don't share it publicly as anyone with the URL could potentially send data to your sheet.