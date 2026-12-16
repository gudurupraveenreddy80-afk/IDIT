const path = require('path');
const ExcelJS = require('exceljs');

/**
 * Reads a "label | value" sheet (labels in column A, values in column B)
 * and returns { label: value } with the labels lower-cased and trimmed.
 *
 *   firstname | PraveenG      ->  { firstname: 'PraveenG', latname: 'reddy' }
 *   latname   | reddy
 */
async function readKeyValueSheet(file, sheetName) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(path.resolve(file));
  const sheet = sheetName ? workbook.getWorksheet(sheetName) : workbook.worksheets[0];
  if (!sheet) throw new Error(`Sheet "${sheetName}" not found in ${file}`);

  const data = {};
  sheet.eachRow((row) => {
    const key = String(row.getCell(1).text || '').trim().toLowerCase();
    if (key) data[key] = String(row.getCell(2).text || '').trim();
  });
  return data;
}

/** Reads a table sheet (row 1 = headers) and returns an array of row objects. */
async function readTableSheet(file, sheetName) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(path.resolve(file));
  const sheet = sheetName ? workbook.getWorksheet(sheetName) : workbook.worksheets[0];
  if (!sheet) throw new Error(`Sheet "${sheetName}" not found in ${file}`);

  const headers = sheet.getRow(1).values.slice(1).map((h) => String(h).trim());
  const rows = [];
  sheet.eachRow((row, n) => {
    if (n === 1) return;
    const obj = {};
    headers.forEach((h, i) => { obj[h] = String(row.getCell(i + 1).text || '').trim(); });
    rows.push(obj);
  });
  return rows;
}

module.exports = { readKeyValueSheet, readTableSheet };
