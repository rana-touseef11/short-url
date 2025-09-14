// Base62 alphabet
const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Encode a number to Base62 (for unique IDs)
function encodeBaseStr(value) {
  let str = "";
  const charLength = chars.length;
  if (typeof value != "number") value = objectIdToNumber(value);

  while (value > 0) {
    str = chars[value % charLength] + str;
    value = Math.floor(value / charLength);
  }
  return str || "0";
}

// Example: create short URL ID from DB auto-increment id
function generateShortId(dbId) {
  return encodeBaseStr(dbId);
}

function objectIdToNumber(objectId) {
  // take first 8 hex chars (timestamp part of ObjectId)
  return parseInt(objectId.toString().substring(0, 8), 16);
}

module.exports = { generateShortId };
