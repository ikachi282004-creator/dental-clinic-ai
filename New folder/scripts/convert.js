const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const dataDir = path.join(__dirname, '..', 'data');

function convertCsvToJson(csvFile, jsonFile) {
  const results = [];
  fs.createReadStream(path.join(dataDir, csvFile))
    .pipe(csv())
    .on('data', (row) => results.push(row))
    .on('end', () => {
      fs.writeFileSync(
        path.join(dataDir, jsonFile),
        JSON.stringify(results, null, 2),
        'utf-8'
      );
      console.log(`Converted ${csvFile} -> ${jsonFile} (${results.length} rows)`);
    });
}

convertCsvToJson('services.csv', 'products.json');
convertCsvToJson('faqs.csv', 'faqs.json');