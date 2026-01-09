const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  siteName: {
    type: String,
    default: 'Nihkarsh Technology'
  },
  tagline: {
    type: String,
    default: 'Private Limited'
  },
  logo: {
    type: String,
    default: '/images/Nihkarsh-Technology-1536x768.webp'
  },
  favicon: {
    type: String,
    default: '/favicon.ico'
  },
  primaryColor: {
    type: String,
    default: '#ed7410'
  },
  secondaryColor: {
    type: String,
    default: '#0ca5eb'
  },
  seo: {
    title: { type: String, default: 'Nihkarsh Technology - Digital Marketing Agency in Noida' },
    description: { type: String, default: 'Leading digital marketing agency in Noida offering SEO, Social Media Marketing, Web Development, and more.' },
    keywords: { type: String, default: 'digital marketing, SEO, social media marketing, web development, Noida' }
  },
  footer: {
    copyright: { type: String, default: '© 2024 Nihkarsh Technology. All Rights Reserved.' },
    quickLinks: [{
      name: { type: String },
      href: { type: String }
    }],
    legalLinks: [{
      name: { type: String },
      href: { type: String }
    }]
  },
  analytics: {
    googleAnalyticsId: { type: String, default: '' },
    facebookPixelId: { type: String, default: '' }
  }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
