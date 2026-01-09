const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
  badge: {
    type: String,
    default: 'About Us'
  },
  heading: {
    line1: { type: String, default: 'Your Worldwide Partner' },
    line2: { type: String, default: 'in Digital Success' }
  },
  description: {
    type: String,
    default: 'Based in the thriving metropolis of Noida (Delhi NCR), India, NIHKARSH TECHNOLOGY stands out as a shining example of digital marketing excellence, serving both India and international markets. From dynamic branding to creative website building and laser-focused marketing strategies, we specialize in comprehensive digital marketing services.'
  },
  image1: {
    type: String,
    default: '/images/about-image-1.webp'
  },
  image2: {
    type: String,
    default: '/images/about-image2-1.webp'
  },
  highlights: [{
    icon: { type: String },
    text: { type: String }
  }],
  features: [{
    type: String
  }],
  experienceYears: {
    type: String,
    default: '3+'
  },
  buttonText: {
    type: String,
    default: 'Learn More About Us'
  },
  buttonLink: {
    type: String,
    default: '#contact'
  }
}, { timestamps: true });

module.exports = mongoose.model('About', aboutSchema);
