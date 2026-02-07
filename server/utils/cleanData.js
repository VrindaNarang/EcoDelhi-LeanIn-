const { v4: uuidv4 } = require('uuid');

const VALID_WASTE_TYPES = ['plastic', 'organic', 'metal', 'paper', 'ewaste'];

function cleanData(rows) {
  const cleanedRows = [];
  const removedRows = [];
  const validRows = [];

  // Remove duplicates based on date + location + waste_type + weight_kg
  const seen = new Set();

  rows.forEach((row, index) => {
    // 1. Basic Cleaning
    const wasteType = row.waste_type ? row.waste_type.trim().toLowerCase() : '';
    const location = row.location ? row.location.trim() : '';
    const dateStr = row.date ? row.date.trim() : '';
    let weight = parseFloat(row.weight_kg);
    const segregated = row.segregated ? row.segregated.toString().toLowerCase() === 'true' : false;

    // 2. Validation
    const issues = [];

    if (!dateStr || isNaN(Date.parse(dateStr))) {
      issues.push('Invalid Date');
    }

    if (!VALID_WASTE_TYPES.includes(wasteType)) {
      issues.push(`Invalid Waste Type: ${wasteType}`);
    }

    if (isNaN(weight) || weight < 0) {
      weight = 0; // Replace invalid with 0 as per rules, but maybe we should flag it? 
      // Rule says: "Replace invalid values with 0"
    }

    // 3. Duplicate Check
    const uniqueKey = `${dateStr}-${location}-${wasteType}-${weight}`;
    if (seen.has(uniqueKey)) {
        issues.push('Duplicate Record');
    }
    seen.add(uniqueKey);

    if (issues.length > 0 && issues[0] !== 'Duplicate Record') {
       // If it has issues other than duplicate (which we might just skip silently or log),
       // actually strict duplicates are usually just dropped.
       // The rule "Remove duplicates" implies drop. 
       // The rule "Remove rows with invalid dates" implies drop.
       
       // Let's strictly follow:
       // - Invalid Date -> Remove
       // - Invalid Waste Type -> Remove (implied by "Allow only...")
       
       const invalidDate = !dateStr || isNaN(Date.parse(dateStr));
       const invalidType = !VALID_WASTE_TYPES.includes(wasteType);
       
       if (invalidDate || invalidType) {
           removedRows.push({ ...row, issues });
           return;
       }
    }
    
    // If it's a duplicate, we just skip adding it to cleanedRows, effectively removing it.
    // We won't add it to removedRows unless we want to report it. Let's report it for clarity.
     if (issues.includes('Duplicate Record')) {
        removedRows.push({ ...row, issues: ['Duplicate Record'] });
        return;
    }

    // 4. Formatting
    const cleanedRow = {
      id: uuidv4(),
      date: new Date(dateStr).toISOString(),
      location: location,
      waste_type: wasteType,
      weight_kg: weight,
      segregated: segregated
    };

    cleanedRows.push(cleanedRow);
  });

  return { cleanedRows, removedRows };
}

module.exports = { cleanData };
