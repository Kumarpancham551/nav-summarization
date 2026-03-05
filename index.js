const xlsx = require("xlsx");
const path = require("path");
const fs = require("fs");

// Function to read Excel file and extract componentId column
function readComponentIds(filePath, sheetName, startRow = 1, endRow = null) {
  // Load the workbook
  const workbook = xlsx.readFile(filePath);

  // Get the specific sheet
  const sheet = workbook.Sheets[sheetName];
  console.log(sheet,'sheet')
  if (!sheet) {
    console.error(`Sheet "${sheetName}" not found.`);
    return [];
  }

  // Convert sheet to JSON array
  const jsonData = xlsx.utils.sheet_to_json(sheet, { header: 1 });

  // Get the header row to find the index of 'componentId'
  const headerRow = jsonData[0];
  console.log(headerRow);
  const componentIdIndex = headerRow.indexOf("componentid");
  if (componentIdIndex === -1) {
    console.error(`Column "componentId" not found.`);
    return [];
  }

  // Ensure startRow and endRow are within valid limits
  startRow = Math.max(startRow, 1); // Ensure it starts at least from row 1
  endRow = endRow || jsonData.length; // If endRow is null, read until the end

  // Extract the componentId column within the specified range
  const componentIds = jsonData
    .slice(startRow, endRow)
    .map((row) => row[componentIdIndex]);

  return componentIds.filter((id) => id !== undefined); // Remove undefined values
}

// Example usage
const filePath = path.join(
  __dirname,
  "runsummarization_04082025.xlsx"
); // Update with your file path
const sheetName = "Sheet1";
const startRow = 1;
const endRow = 13398;

function saveToJsonFile(data, outputPath) {
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`Data successfully saved to ${outputPath}`);
}

const componentIdsArray = readComponentIds(
  filePath,
  sheetName,
  startRow,
  endRow
);

saveToJsonFile(componentIdsArray, "componentIds.json");
