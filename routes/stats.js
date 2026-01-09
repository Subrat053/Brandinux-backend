const express = require('express');
const router = express.Router();
const { Stat, StatsSettings } = require('../models/Stat');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get all stats with settings (public) - for frontend
router.get('/public', async (req, res) => {
  try {
    const stats = await Stat.find({ isActive: true }).sort('order');
    let settings = await StatsSettings.findOne();
    
    if (!settings) {
      settings = await StatsSettings.create({});
    }
    
    res.json({ stats, settings });
  } catch (error) {
    console.error('Stats GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all stats with settings (protected) - for admin
router.get('/', auth, async (req, res) => {
  try {
    const stats = await Stat.find({ isActive: true }).sort('order');
    let settings = await StatsSettings.findOne();
    
    if (!settings) {
      settings = await StatsSettings.create({});
    }
    
    res.json(stats);
  } catch (error) {
    console.error('Stats GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all stats including inactive (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const stats = await Stat.find().sort('order');
    const settings = await StatsSettings.findOne();
    res.json({ stats, settings });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create stat (protected)
router.post('/', auth, async (req, res) => {
  try {
    const statCount = await Stat.countDocuments();
    const stat = new Stat({
      ...req.body,
      order: statCount
    });
    
    await stat.save();

    await ActivityLog.create({
      action: 'create',
      description: `Created stat: ${stat.label}`,
      section: 'stats',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.status(201).json(stat);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update stat (protected)
router.put('/:id', auth, async (req, res) => {
  try {
    const stat = await Stat.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!stat) {
      return res.status(404).json({ error: 'Stat not found' });
    }

    await ActivityLog.create({
      action: 'update',
      description: `Updated stat: ${stat.label}`,
      section: 'stats',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(stat);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete stat (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const stat = await Stat.findByIdAndDelete(req.params.id);
    
    if (!stat) {
      return res.status(404).json({ error: 'Stat not found' });
    }

    await ActivityLog.create({
      action: 'delete',
      description: `Deleted stat: ${stat.label}`,
      section: 'stats',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json({ message: 'Stat deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update stats settings (protected)
router.put('/settings/update', auth, async (req, res) => {
  try {
    let settings = await StatsSettings.findOne();
    
    if (!settings) {
      settings = new StatsSettings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    
    await settings.save();

    await ActivityLog.create({
      action: 'update',
      description: 'Updated stats settings',
      section: 'stats',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
