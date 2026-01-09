const express = require('express');
const router = express.Router();
const { ContactSubmission, ContactInfo } = require('../models/Contact');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get contact info (public)
router.get('/info', async (req, res) => {
  try {
    let contactInfo = await ContactInfo.findOne();
    
    if (!contactInfo) {
      contactInfo = await ContactInfo.create({});
    }
    
    res.json(contactInfo);
  } catch (error) {
    console.error('Contact info GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update contact info (protected)
router.put('/info', auth, async (req, res) => {
  try {
    let contactInfo = await ContactInfo.findOne();
    
    if (!contactInfo) {
      contactInfo = new ContactInfo(req.body);
    } else {
      Object.assign(contactInfo, req.body);
    }
    
    await contactInfo.save();

    await ActivityLog.create({
      action: 'update',
      description: 'Updated contact info',
      section: 'contact',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(contactInfo);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Submit contact form (public)
router.post('/submit', async (req, res) => {
  try {
    const submission = new ContactSubmission(req.body);
    await submission.save();

    res.status(201).json({ 
      message: 'Thank you for contacting us! We will get back to you soon.',
      submission 
    });
  } catch (error) {
    console.error('Contact submit error:', error);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

// Get all submissions (protected)
router.get('/submissions', auth, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query = {};
    
    if (status) {
      query.status = status;
    }
    
    const submissions = await ContactSubmission.find(query)
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    
    const total = await ContactSubmission.countDocuments(query);
    
    res.json({
      submissions,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single submission (protected)
router.get('/submissions/:id', auth, async (req, res) => {
  try {
    const submission = await ContactSubmission.findById(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    
    // Mark as read if new
    if (submission.status === 'new') {
      submission.status = 'read';
      await submission.save();
    }
    
    res.json(submission);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update submission status (protected)
router.put('/submissions/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const submission = await ContactSubmission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    res.json(submission);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update submission (protected)
router.put('/submissions/:id', auth, async (req, res) => {
  try {
    const submission = await ContactSubmission.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    await ActivityLog.create({
      action: 'update',
      description: `Updated contact submission from: ${submission.name}`,
      section: 'contact',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(submission);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete submission (protected)
router.delete('/submissions/:id', auth, async (req, res) => {
  try {
    const submission = await ContactSubmission.findByIdAndDelete(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    await ActivityLog.create({
      action: 'delete',
      description: `Deleted contact submission from: ${submission.name}`,
      section: 'contact',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json({ message: 'Submission deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get submission stats (protected)
router.get('/stats', auth, async (req, res) => {
  try {
    const total = await ContactSubmission.countDocuments();
    const newCount = await ContactSubmission.countDocuments({ status: 'new' });
    const readCount = await ContactSubmission.countDocuments({ status: 'read' });
    const repliedCount = await ContactSubmission.countDocuments({ status: 'replied' });
    
    res.json({
      total,
      new: newCount,
      read: readCount,
      replied: repliedCount
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
