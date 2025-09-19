# Google Apps Script Setup (Simple Method)

This method uses Google Apps Script directly in Google Sheets - no Google Cloud Project needed!

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Mayna Diamonds Feedback"
4. Keep this tab open

## Step 2: Open Apps Script

1. In your Google Sheet, go to `Extensions` > `Apps Script`
2. This will open a new tab with the Apps Script editor
3. Delete any default code in the editor

## Step 3: Add the Script Code

1. Copy all the code from `google-apps-script.js` file (created automatically)
2. Paste it into the Apps Script editor
3. Save the project (Ctrl+S or File > Save)
4. Name your project "Mayna Diamonds Feedback Handler"

## Step 4: Deploy as Web App

1. Click `Deploy` > `New deployment`
2. Click the gear icon ⚙️ next to "Type"
3. Select `Web app`
4. Set the following:
   - **Description**: "Mayna Diamonds Feedback Webhook"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (this is safe - it only accepts data)
5. Click `Deploy`
6. **Important**: Copy the Web App URL - you'll need this for the Node.js server

The URL will look like:
```
https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

## Step 5: Update .env file

Add this line to your `.env` file:
```
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

## Step 6: Test the Script (Optional)

1. In Apps Script editor, select the `testScript` function
2. Click the Run button ▶️
3. Authorize the script when prompted
4. Check your Google Sheet - you should see test data appear

## That's it!

Your Google Sheet will now receive data in real-time when forms are submitted through your Node.js server.

## Benefits of this approach:

✅ No Google Cloud Project setup needed
✅ No API keys or service accounts
✅ Real-time updates
✅ Automatic formatting
✅ Easy to modify and debug
✅ Free forever (within Google's usage limits)

## Troubleshooting

- If you don't see data appearing, check the Apps Script execution log
- Make sure your .env file has the correct Web App URL
- Ensure the script is deployed and accessible to "Anyone"