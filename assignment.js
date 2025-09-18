// input data---> const data = ["abc1234", "XYZ0001", "123ABCD", "A1B2C3D", "lmn9876", "DEF5678"]; 
function processData(data) {
  function isLetter(char) {
    const code = char.charCodeAt(0);
    return (
      (code >= 65 && code <= 90) || 
      (code >= 97 && code <= 122) 
    );
  }
  function isDigit(char) {
    const code = char.charCodeAt(0);
    return code >= 48 && code <= 57; 
  }
  function isValidCode(code) {
    if (code.length !== 7) return false;

    
    for (let i = 0; i < 3; i++) {
      if (!isLetter(code[i])) return false;
    }

    for (let i = 3; i < 7; i++) {
      if (!isDigit(code[i])) return false;
    }

    return true;
  }

  let validCodes = [];
  let invalidCodesCount = 0;

  for (let code of data) {
    if (isValidCode(code)) {
      validCodes.push(code.toUpperCase());
    } else {
      invalidCodesCount++;
    }
  }
  validCodes.sort();

  return {
    totalCodes: data.length,
    validCodes: validCodes.length,
    invalidCodes: invalidCodesCount,
    normalizedValidCodes: validCodes,
  };
}

module.exports = { processData };
