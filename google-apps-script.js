// Google Apps Script for Mayna Diamonds Feedback Form
// This script receives POST requests and adds data to the Google Sheet

function doPost(e) {
  try {
    // Log incoming request for debugging
    console.log('Received POST request:', e);
    
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Validate request data
    if (!e.postData || !e.postData.contents) {
      throw new Error('No data received in request');
    }
    
    // Parse the incoming JSON data
    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseError) {
      throw new Error('Invalid JSON data: ' + parseError.toString());
    }
    
    // Set up headers if they don't exist
    setupHeaders(sheet);
    
    // Prepare the data to be inserted
    const now = new Date();
    const dateStr = Utilities.formatDate(now, Session.getScriptTimeZone(), 'dd/MM/yyyy');
    const timeStr = Utilities.formatDate(now, Session.getScriptTimeZone(), 'HH:mm:ss');
    
    // Format arrays as comma-separated strings
    const likedMost = Array.isArray(data.liked_most) ? data.liked_most.join(', ') : (data.liked_most || '');
    const jewelTypes = Array.isArray(data.jewel_types) ? data.jewel_types.join(', ') : (data.jewel_types || '');
    
    // Create row data array
    const newRow = [
      dateStr,
      timeStr,
      likedMost,
      data.planning_to_buy || '',
      jewelTypes,
      data.experience_rating || '',
      data.name || '',
      data.whatsapp || ''
    ];
    
    // Add the new row to the sheet
    sheet.appendRow(newRow);
    
    // Log the successful submission
    console.log('New feedback submitted:', newRow);
    
    // Return success response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Feedback saved successfully!',
        timestamp: now.toISOString(),
        rowNumber: sheet.getLastRow()
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Log the error
    console.error('Error processing feedback:', error);
    
    // Return error response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Error saving feedback: ' + error.toString(),
        timestamp: new Date().toISOString(),
        errorType: error.name || 'Unknown Error'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function setupHeaders(sheet) {
  // Check if headers already exist
  const range = sheet.getRange(1, 1, 1, 8);
  const headers = range.getValues()[0];
  
  const expectedHeaders = [
    'Submission Date',
    'Submission Time', 
    'Liked Most',
    'Planning to Buy',
    'Jewel Types',
    'Experience Rating',
    'Name',
    'WhatsApp Number'
  ];
  
  // If headers don't match or don't exist, set them up
  const headersExist = headers.length === 8 && 
    headers.every((header, index) => header === expectedHeaders[index]);
  
  if (!headersExist) {
    // Set headers
    sheet.getRange(1, 1, 1, 8).setValues([expectedHeaders]);
    
    // Format header row
    const headerRange = sheet.getRange(1, 1, 1, 8);
    headerRange.setBackground('#f0f0f0');
    headerRange.setFontWeight('bold');
    headerRange.setBorder(true, true, true, true, true, true);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, 8);
    
    console.log('Headers set up in Google Sheet');
  }
}

// Function to get all feedback data (for viewing)
function doGet(e) {
  try {
    console.log('Received GET request for feedback data');
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Check if sheet has any data
    const lastRow = sheet.getLastRow();
    if (lastRow === 0) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: true,
          data: [],
          total: 0,
          message: 'No data in sheet yet.'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: true,
          data: [],
          total: 0,
          message: 'No feedback data found yet.'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Convert to objects using headers
    const headers = data[0];
    const rows = data.slice(1).reverse(); // Most recent first
    
    const formattedData = rows.map(row => {
      const obj = {};
      headers.forEach((header, index) => {
        obj[header] = row[index] || '';
      });
      return obj;
    });
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        data: formattedData,
        total: formattedData.length
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error in doGet:', error);
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Error reading data: ' + error.toString(),
        errorType: error.name || 'Unknown Error'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function - you can run this to test if the script works
function testScript() {
  const testData = {
    liked_most: ['Design', 'Quality'],
    planning_to_buy: 'Yes, within 6 months',
    jewel_types: ['Rings', 'Necklaces'],
    experience_rating: '5 - Excellent',
    name: 'Test User',
    whatsapp: '+91 9876543210'
  };
  
  // Simulate a POST request
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  const result = doPost(mockEvent);
  console.log('Test result:', result.getContent());
}