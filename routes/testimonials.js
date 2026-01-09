const express = require('express');
const router = express.Router();
const { Testimonial, TestimonialSettings } = require('../models/Testimonial');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get all testimonials with settings (public) - for frontend
router.get('/public', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isActive: true }).sort('order');
    let settings = await TestimonialSettings.findOne();
    
    if (!settings) {
      settings = await TestimonialSettings.create({});
    }
    
    res.json({ testimonials, settings });
  } catch (error) {
    console.error('Testimonials GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all testimonials with settings (protected) - for admin
router.get('/', auth, async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isActive: true }).sort('order');
    let settings = await TestimonialSettings.findOne();
    
    if (!settings) {
      settings = await TestimonialSettings.create({});
    }
    
    res.json(testimonials);
  } catch (error) {
    console.error('Testimonials GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all testimonials including inactive (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort('order');
    const settings = await TestimonialSettings.findOne();
    res.json({ testimonials, settings });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create testimonial (protected)
router.post('/', auth, async (req, res) => {
  try {
    const testimonialCount = await Testimonial.countDocuments();
    const testimonial = new Testimonial({
      ...req.body,
      order: testimonialCount
    });
    
    await testimonial.save();

    await ActivityLog.create({
      action: 'create',
      description: `Created testimonial from: ${testimonial.name}`,
      section: 'testimonials',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.status(201).json(testimonial);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update testimonial (protected)
router.put('/:id', auth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }

    await ActivityLog.create({
      action: 'update',
      description: `Updated testimonial from: ${testimonial.name}`,
      section: 'testimonials',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete testimonial (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }

    await ActivityLog.create({
      action: 'delete',
      description: `Deleted testimonial from: ${testimonial.name}`,
      section: 'testimonials',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update testimonial settings (protected)
router.put('/settings/update', auth, async (req, res) => {
  try {
    let settings = await TestimonialSettings.findOne();
    
    if (!settings) {
      settings = new TestimonialSettings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    
    await settings.save();

    await ActivityLog.create({
      action: 'update',
      description: 'Updated testimonial settings',
      section: 'testimonials',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
