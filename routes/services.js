const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get all services (public) - for frontend
router.get('/public', async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort('order');
    res.json(services);
  } catch (error) {
    console.error('Services GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all services (protected) - for admin
router.get('/', auth, async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort('order');
    res.json(services);
  } catch (error) {
    console.error('Services GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all services including inactive (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const services = await Service.find().sort('order');
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single service
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create service (protected)
router.post('/', auth, async (req, res) => {
  try {
    const serviceCount = await Service.countDocuments();
    const service = new Service({
      ...req.body,
      number: String(serviceCount + 1).padStart(2, '0'),
      order: serviceCount
    });
    
    await service.save();

    await ActivityLog.create({
      action: 'create',
      description: `Created service: ${service.title}`,
      section: 'services',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.status(201).json(service);
  } catch (error) {
    console.error('Service POST error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update service (protected)
router.put('/:id', auth, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    await ActivityLog.create({
      action: 'update',
      description: `Updated service: ${service.title}`,
      section: 'services',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete service (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    await ActivityLog.create({
      action: 'delete',
      description: `Deleted service: ${service.title}`,
      section: 'services',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Reorder services (protected)
router.put('/reorder/update', auth, async (req, res) => {
  try {
    const { orders } = req.body; // Array of { id, order }
    
    for (const item of orders) {
      await Service.findByIdAndUpdate(item.id, { order: item.order });
    }

    res.json({ message: 'Services reordered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
