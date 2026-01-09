const mongoose = require('mongoose');

const statSchema = new mongoose.Schema({
  icon: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  suffix: {
    type: String,
    default: '%'
  },
  label: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'from-green-500 to-emerald-500'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

const statsSettingsSchema = new mongoose.Schema({
  badge: {
    type: String,
    default: 'Our Impact'
  },
  heading: {
    line1: { type: String, default: 'Digital Marketing Agency for' },
    line2: { type: String, default: 'Success Journey' }
  },
  description: {
    type: String,
    default: 'Based in Noida (Delhi NCR), we are the top digital marketing firm prepared to grow your company both domestically and internationally. Having worked in the same field for more than three years, we started from scratch and created more than fifty brands.'
  }
}, { timestamps: true });

const Stat = mongoose.model('Stat', statSchema);
const StatsSettings = mongoose.model('StatsSettings', statsSettingsSchema);

module.exports = { Stat, StatsSettings };
