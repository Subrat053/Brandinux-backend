const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get settings (public) - for frontend
router.get('/public', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    res.json(settings);
  } catch (error) {
    console.error('Settings GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get settings (protected) - for admin
router.get('/', auth, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    res.json(settings);
  } catch (error) {
    console.error('Settings GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update settings (protected)
router.put('/', auth, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    
    await settings.save();

    await ActivityLog.create({
      action: 'update',
      description: 'Updated site settings',
      section: 'settings',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(settings);
  } catch (error) {
    console.error('Settings PUT error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
