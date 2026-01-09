const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    unique: true
  },
  excerpt: {
    type: String,
    required: true
  },
  content: {
    type: String
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  author: {
    type: String,
    default: 'Nihkarsh Team'
  },
  date: {
    type: Date,
    default: Date.now
  },
  readTime: {
    type: String,
    default: '5 min read'
  },
  color: {
    type: String,
    default: 'from-blue-500 to-cyan-500'
  },
  tags: [{
    type: String
  }],
  isPublished: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

// Generate slug from title
blogSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .replace(/\s+/g, '-');
  }
  next();
});

const blogSettingsSchema = new mongoose.Schema({
  badge: {
    type: String,
    default: 'Our Blog'
  },
  heading: {
    line1: { type: String, default: 'Latest Insights &' },
    line2: { type: String, default: 'Industry News' }
  },
  description: {
    type: String,
    default: 'Stay updated with the latest trends, tips, and strategies in digital marketing to help grow your business.'
  }
}, { timestamps: true });

const Blog = mongoose.model('Blog', blogSchema);
const BlogSettings = mongoose.model('BlogSettings', blogSettingsSchema);

module.exports = { Blog, BlogSettings };
