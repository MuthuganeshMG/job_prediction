const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name: String,
  gst: String,
  location: String,
  employees: Number,
  industry: String
});

module.exports = mongoose.model("Company", companySchema);
