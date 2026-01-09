const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema({
  badge: {
    type: String,
    default: '#1 Digital Marketing Agency in Noida'
  },
  heading: {
    line1: { type: String, default: 'Unlock Your' },
    line2: { type: String, default: "Brand's Potential" }
  },
  subHeading: {
    type: String,
    default: 'Innovative digital marketing strategies that transform businesses. From SEO to Social Media, we deliver measurable results.'
  },
  buttonPrimary: {
    text: { type: String, default: 'Get Free Consultation' },
    link: { type: String, default: '#contact' }
  },
  buttonSecondary: {
    text: { type: String, default: 'Explore Services' },
    link: { type: String, default: '#services' }
  },
  heroImage: {
    type: String,
    default: '/images/header-home4.webp'
  },
  features: [{
    icon: { type: String },
    text: { type: String }
  }],
  stats: {
    trafficGrowth: { value: { type: String, default: '85%' }, label: { type: String, default: 'Traffic Growth' } },
    happyClients: { value: { type: String, default: '50+' }, label: { type: String, default: 'Happy Clients' } }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Hero', heroSchema);
