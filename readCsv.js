const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

// Function to read CSV file and extract componentId column
function readComponentIdsFromCSV(filePath, startRow = 1, endRow = null) {
  return new Promise((resolve, reject) => {
    const componentIds = [];
    let rowIndex = 0;
    let headers = [];
    let componentIdIndex = -1;

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("headers", (headerList) => {
        headers = headerList.map((h) => h.toLowerCase()); // Normalize header names
        componentIdIndex = headers.indexOf("componentid");
        if (componentIdIndex === -1) {
          reject(new Error('Column "componentId" not found in CSV.'));
        }
      })
      .on("data", (row) => {
        rowIndex++;
        if (rowIndex >= startRow && (endRow === null || rowIndex <= endRow)) {
          const componentId = row["componentid"];
          if (componentId) {
            componentIds.push(componentId);
          }
        }
      })
      .on("end", () => resolve(componentIds))
      .on("error", (err) => reject(err));
  });
}

// Example usage
const filePath = path.join(__dirname, "run_summarization_08072025.csv"); // Update with your file path
const startRow = 1;
const endRow = 5643;

function saveToJsonFile(data, outputPath) {
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`Data successfully saved to ${outputPath}`);
}

readComponentIdsFromCSV(filePath, startRow, endRow)
  .then((componentIdsArray) => {
    saveToJsonFile(componentIdsArray, "componentIds.json");
  })
  .catch((err) => console.error("Error reading CSV file:", err));
