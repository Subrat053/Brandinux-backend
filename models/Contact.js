const mongoose = require('mongoose');

const contactSubmissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String
  },
  company: {
    type: String
  },
  service: {
    type: String
  },
  message: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['new', 'read', 'replied', 'archived'],
    default: 'new'
  },
  notes: {
    type: String
  }
}, { timestamps: true });

const contactInfoSchema = new mongoose.Schema({
  phone: {
    type: String,
    default: '+91 9560948881'
  },
  email: {
    type: String,
    default: 'info@nishkarsh.solutions'
  },
  whatsapp: {
    type: String,
    default: '+919560948881'
  },
  address: {
    type: String,
    default: 'SF 191, GAUR CITY CENTER, Sector 4, Gautam Buddha Nagar, Uttar Pradesh - 201318'
  },
  mapUrl: {
    type: String,
    default: ''
  },
  socialLinks: {
    facebook: { type: String, default: 'https://www.facebook.com/nihkarshtechnology' },
    instagram: { type: String, default: 'https://www.instagram.com/nihkarshtechnology' },
    twitter: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    youtube: { type: String, default: '' }
  },
  workingHours: {
    type: String,
    default: 'Mon - Sat: 10:00 AM - 7:00 PM'
  }
}, { timestamps: true });

const ContactSubmission = mongoose.model('ContactSubmission', contactSubmissionSchema);
const ContactInfo = mongoose.model('ContactInfo', contactInfoSchema);

module.exports = { ContactSubmission, ContactInfo };
