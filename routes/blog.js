const express = require('express');
const router = express.Router();
const { Blog, BlogSettings } = require('../models/Blog');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

// Get all published blogs with settings (public) - for frontend
router.get('/public', async (req, res) => {
  try {
    const { limit, category } = req.query;
    let query = { isPublished: true };
    
    if (category) {
      query.category = category;
    }
    
    let blogs = Blog.find(query).sort('-date');
    
    if (limit) {
      blogs = blogs.limit(parseInt(limit));
    }
    
    const results = await blogs;
    let settings = await BlogSettings.findOne();
    
    if (!settings) {
      settings = await BlogSettings.create({});
    }
    
    res.json({ blogs: results, settings });
  } catch (error) {
    console.error('Blogs GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all published blogs with settings (protected) - for admin
router.get('/', auth, async (req, res) => {
  try {
    const blogs = await Blog.find().sort('-date');
    res.json(blogs);
  } catch (error) {
    console.error('Blogs GET error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all blogs including unpublished (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const blogs = await Blog.find().sort('-date');
    const settings = await BlogSettings.findOne();
    res.json({ blogs, settings });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single blog by slug (public)
router.get('/slug/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, isPublished: true });
    
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    // Increment views
    blog.views += 1;
    await blog.save();
    
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single blog by ID
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create blog (protected)
router.post('/', auth, async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();

    await ActivityLog.create({
      action: 'create',
      description: `Created blog: ${blog.title}`,
      section: 'blog',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.status(201).json(blog);
  } catch (error) {
    console.error('Blog POST error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update blog (protected)
router.put('/:id', auth, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    await ActivityLog.create({
      action: 'update',
      description: `Updated blog: ${blog.title}`,
      section: 'blog',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete blog (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    await ActivityLog.create({
      action: 'delete',
      description: `Deleted blog: ${blog.title}`,
      section: 'blog',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update blog settings (protected)
router.put('/settings/update', auth, async (req, res) => {
  try {
    let settings = await BlogSettings.findOne();
    
    if (!settings) {
      settings = new BlogSettings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    
    await settings.save();

    await ActivityLog.create({
      action: 'update',
      description: 'Updated blog settings',
      section: 'blog',
      adminId: req.admin._id,
      adminEmail: req.admin.email
    });

    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Blog.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
