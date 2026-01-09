const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const { Testimonial } = require('../models/Testimonial');
const { Blog } = require('../models/Blog');
const { ContactSubmission } = require('../models/Contact');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get dashboard stats (protected)
router.get('/stats', auth, async (req, res) => {
  try {
    const servicesCount = await Service.countDocuments({ isActive: true });
    const testimonialsCount = await Testimonial.countDocuments({ isActive: true });
    const blogsCount = await Blog.countDocuments({ isPublished: true });
    const newContactsCount = await ContactSubmission.countDocuments({ status: 'new' });
    const totalContactsCount = await ContactSubmission.countDocuments();

    // Get blog views
    const blogViews = await Blog.aggregate([
      { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);

    res.json({
      services: servicesCount,
      testimonials: testimonialsCount,
      blogs: blogsCount,
      newContacts: newContactsCount,
      totalContacts: totalContactsCount,
      blogViews: blogViews[0]?.totalViews || 0
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get recent activity (protected)
router.get('/activity', auth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const activities = await ActivityLog.find()
      .sort('-createdAt')
      .limit(parseInt(limit));
    
    res.json(activities);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get recent contacts (protected)
router.get('/recent-contacts', auth, async (req, res) => {
  try {
    const contacts = await ContactSubmission.find()
      .sort('-createdAt')
      .limit(5);
    
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
