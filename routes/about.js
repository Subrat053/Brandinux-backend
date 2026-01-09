const express = require('express');
const router = express.Router();
const About = require('../models/About');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get about data (public) - for frontend
router.get('/public', async (req, res) => {
  try {
    let about = await About.findOne();
    
    if (!about) {
      about = await About.create({
        highlights: [
          { icon: 'Award', text: '3+ Years Experience' },
          { icon: 'Users', text: '50+ Brands Created' },
          { icon: 'Globe2', text: 'Global Presence' },
          { icon: 'Lightbulb', text: 'Innovative Solutions' }
        ],
        features: [
          'Strategic Brand Development',
          'Data-Driven Marketing Campaigns',
          'Custom Web Solutions',
          'Social Media Management',
          'SEO & Content Marketing',
          'Performance Analytics'
        ]
      });
    }
    
    res.json(about);
  } catch (error) {
    console.error('About GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get about data (protected) - for admin
router.get('/', auth, async (req, res) => {
  try {
    let about = await About.findOne();
    
    if (!about) {
      about = await About.create({
        highlights: [
          { icon: 'Award', text: '3+ Years Experience' },
          { icon: 'Users', text: '50+ Brands Created' },
          { icon: 'Globe2', text: 'Global Presence' },
          { icon: 'Lightbulb', text: 'Innovative Solutions' }
        ],
        features: [
          'Strategic Brand Development',
          'Data-Driven Marketing Campaigns',
          'Custom Web Solutions',
          'Social Media Management',
          'SEO & Content Marketing',
          'Performance Analytics'
        ]
      });
    }
    
    res.json(about);
  } catch (error) {
    console.error('About GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update about data (protected)
router.put('/', auth, async (req, res) => {
  try {
    let about = await About.findOne();
    
    if (!about) {
      about = new About(req.body);
    } else {
      Object.assign(about, req.body);
    }
    
    await about.save();

    await ActivityLog.create({
      action: 'update',
      description: 'Updated About section',
      section: 'about',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(about);
  } catch (error) {
    console.error('About PUT error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
