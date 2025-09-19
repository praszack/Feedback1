# Google Sheets API Setup Guide

Follow these steps to set up Google Sheets integration for your feedback form:

## 1. Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click on it and press "Enable"

## 2. Create Service Account

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in the service account name (e.g., "feedback-sheets-service")
4. Skip optional steps and click "Done"

## 3. Generate Service Account Key

1. Click on the created service account
2. Go to "Keys" tab
3. Click "Add Key" > "Create new key"
4. Choose "JSON" format
5. Download the JSON file

## 4. Configure Your Application

1. **Replace the google-credentials.json file:**
   - Copy the downloaded JSON file content
   - Paste it into `google-credentials.json` in your project

2. **Create a Google Sheet:**
   - Go to [Google Sheets](https://sheets.google.com)
   - Create a new spreadsheet
   - Name it "Mayna Diamonds Feedback"
   - Copy the Sheet ID from the URL (the long string between `/d/` and `/edit`)

3. **Share the Sheet with Service Account:**
   - In your Google Sheet, click "Share"
   - Add your service account email (from the JSON file, `client_email` field)
   - Give it "Editor" permissions

4. **Update .env file:**
   - Open `.env` file
   - Replace `your_sheet_id_here` with your actual Google Sheet ID
   - Replace `your_service_account_email_here` with the service account email

## 5. Test the Integration

Run your application with:
```
npm start
```

The application should now save feedback data to your Google Sheet instead of Excel files.

## Environment Variables

Make sure your `.env` file looks like this:
```
GOOGLE_SHEET_ID=1abc123def456ghi789jkl_your_actual_sheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project-id.iam.gserviceaccount.com
NODE_ENV=development
PORT=8080
```

## Security Note

- Keep your `google-credentials.json` file secure and never commit it to version control
- The `.env` file is also sensitive and should not be shared publicly
- For production deployments, consider using environment variables or secure secret management instead of files