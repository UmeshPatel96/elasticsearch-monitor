// models/Data.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const dataSchema = new Schema({
  nodeName: String,
  cpuPercent: Number,
  heapPercent: Number,
}, {
  timestamps: true
});

const Data = mongoose.model('Data', dataSchema);

module.exports = Data;
