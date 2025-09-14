const { Schema, model } = require("mongoose");
const { generateShortId } = require("../utils/shortener");

const schema = new Schema({
  shortId: { type: String, unique: true, required: true },
  redirectURL: { type: String, required: true },
  visitHistory: { type: [Date], default: undefined },
}, { timestamps: true });

schema.pre('validate', async function (next) {
  const url = this;
  url.shortId = generateShortId(url._id);
  next();
})

const URL = model('url', schema);

module.exports = URL;