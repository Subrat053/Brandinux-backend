const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  company: {
    type: String
  },
  image: {
    type: String,
    default: '/images/default-avatar.webp'
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5
  },
  text: {
    type: String,
    required: true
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

const testimonialSettingsSchema = new mongoose.Schema({
  badge: {
    type: String,
    default: 'Real Testimonials'
  },
  heading: {
    line1: { type: String, default: 'What They Say About' },
    line2: { type: String, default: 'Our Company?' }
  }
}, { timestamps: true });

const Testimonial = mongoose.model('Testimonial', testimonialSchema);
const TestimonialSettings = mongoose.model('TestimonialSettings', testimonialSettingsSchema);

module.exports = { Testimonial, TestimonialSettings };
