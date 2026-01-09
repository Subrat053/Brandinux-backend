const express = require('express');
const router = express.Router();
const Hero = require('../models/Hero');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get hero data (public) - for frontend
router.get('/public', async (req, res) => {
  try {
    let hero = await Hero.findOne({ isActive: true });
    
    // If no hero exists, create default
    if (!hero) {
      hero = await Hero.create({
        features: [
          { icon: 'TrendingUp', text: 'Growth Focused' },
          { icon: 'Users', text: '50+ Brands' },
          { icon: 'Globe', text: 'Global Reach' }
        ]
      });
    }
    
    res.json(hero);
  } catch (error) {
    console.error('Hero GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get hero data (protected) - for admin
router.get('/', auth, async (req, res) => {
  try {
    let hero = await Hero.findOne({ isActive: true });
    
    // If no hero exists, create default
    if (!hero) {
      hero = await Hero.create({
        features: [
          { icon: 'TrendingUp', text: 'Growth Focused' },
          { icon: 'Users', text: '50+ Brands' },
          { icon: 'Globe', text: 'Global Reach' }
        ]
      });
    }
    
    res.json(hero);
  } catch (error) {
    console.error('Hero GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update hero data (protected)
router.put('/', auth, async (req, res) => {
  try {
    let hero = await Hero.findOne({ isActive: true });
    
    if (!hero) {
      hero = new Hero(req.body);
    } else {
      Object.assign(hero, req.body);
    }
    
    await hero.save();

    await ActivityLog.create({
      action: 'update',
      description: 'Updated Hero section',
      section: 'hero',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(hero);
  } catch (error) {
    console.error('Hero PUT error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
