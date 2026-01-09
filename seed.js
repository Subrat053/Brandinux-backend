const mongoose = require('mongoose');
require('dotenv').config();

const Admin = require('./models/Admin');
const Hero = require('./models/Hero');
const About = require('./models/About');
const Service = require('./models/Service');
const { Stat, StatsSettings } = require('./models/Stat');
const { Testimonial, TestimonialSettings } = require('./models/Testimonial');
const { Blog, BlogSettings } = require('./models/Blog');
const { ContactInfo } = require('./models/Contact');
const Settings = require('./models/Settings');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Hero.deleteMany({});
    await About.deleteMany({});
    await Service.deleteMany({});
    await Stat.deleteMany({});
    await StatsSettings.deleteMany({});
    await Testimonial.deleteMany({});
    await TestimonialSettings.deleteMany({});
    await Blog.deleteMany({});
    await BlogSettings.deleteMany({});
    await ContactInfo.deleteMany({});
    await Settings.deleteMany({});

    console.log('🗑️ Cleared existing data');

    // Create Admin
    const admin = await Admin.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@nihkarsh.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin'
    });
    console.log('👤 Admin created:', admin.email);

    // Create Hero
    await Hero.create({
      badge: '#1 Digital Marketing Agency in Noida',
      heading: {
        line1: 'Unlock Your',
        line2: "Brand's Potential"
      },
      subHeading: 'Innovative digital marketing strategies that transform businesses. From SEO to Social Media, we deliver measurable results.',
      buttonPrimary: { text: 'Get Free Consultation', link: '#contact' },
      buttonSecondary: { text: 'Explore Services', link: '#services' },
      heroImage: '/images/header-home4.webp',
      features: [
        { icon: 'TrendingUp', text: 'Growth Focused' },
        { icon: 'Users', text: '50+ Brands' },
        { icon: 'Globe', text: 'Global Reach' }
      ],
      stats: {
        trafficGrowth: { value: '85%', label: 'Traffic Growth' },
        happyClients: { value: '50+', label: 'Happy Clients' }
      }
    });
    console.log('🦸 Hero section created');

    // Create About
    await About.create({
      heading: {
        line1: 'Your Worldwide Partner',
        line2: 'in Digital Success'
      },
      description: 'Based in the thriving metropolis of Noida (Delhi NCR), India, NIHKARSH TECHNOLOGY stands out as a shining example of digital marketing excellence, serving both India and international markets. From dynamic branding to creative website building and laser-focused marketing strategies, we specialize in comprehensive digital marketing services.',
      image1: '/images/about-image-1.webp',
      image2: '/images/about-image2-1.webp',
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
      ],
      experienceYears: '3+'
    });
    console.log('ℹ️ About section created');

    // Create Services
    const services = [
      {
        number: '01',
        icon: 'Search',
        title: 'SEO Optimization',
        description: 'Boost your search rankings with our comprehensive SEO strategies.',
        fullDescription: 'We at our digital marketing organization are adamant that SEO is the foundation of every company\'s website. We promise you a thorough SEO strategy that is executed using ethical SEO tactics.',
        image: '/images/Finding-The-Right-Seo-Agency-In-Noida-1536x864.webp',
        color: 'from-blue-500 to-cyan-500',
        features: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Link Building', 'Content Optimization', 'Local SEO', 'Monthly Reports', 'Competitor Analysis'],
        order: 0
      },
      {
        number: '02',
        icon: 'Share2',
        title: 'Social Media Marketing',
        description: 'Build your brand presence across all social platforms.',
        fullDescription: 'Use our social media marketing and other digital marketing solutions to set your brand apart and grow your company.',
        image: '/images/social-media-marketing-agency-1536x864.webp',
        color: 'from-pink-500 to-rose-500',
        features: ['Social Strategy', 'Content Creation', 'Community Management', 'Influencer Marketing', 'Paid Campaigns', 'Analytics', 'Brand Monitoring', 'Engagement'],
        order: 1
      },
      {
        number: '03',
        icon: 'MousePointer',
        title: 'Google Ads (PPC)',
        description: 'Maximize ROI with targeted PPC campaigns.',
        fullDescription: 'Our PPC management services and targeted techniques are intended to help you expand your business, and we are a certified Google Partner.',
        image: '/images/Digital-marketing-1-1536x864.webp',
        color: 'from-primary-500 to-orange-500',
        features: ['Google Ads', 'Search Campaigns', 'Remarketing', 'Shopping Campaigns', 'YouTube Ads', 'Conversion Tracking', 'A/B Testing', 'Budget Optimization'],
        order: 2
      },
      {
        number: '04',
        icon: 'Palette',
        title: 'Graphic Designing',
        description: 'Create stunning visuals that capture attention.',
        fullDescription: 'Our creative design team brings your brand vision to life with stunning visuals.',
        image: '/images/Graphic-Designing-1536x864.webp',
        color: 'from-purple-500 to-violet-500',
        features: ['Logo Design', 'Marketing Materials', 'Social Graphics', 'Infographics', 'Packaging', 'Print Design', 'UI/UX', 'Motion Graphics'],
        order: 3
      },
      {
        number: '05',
        icon: 'LineChart',
        title: 'Performance Marketing',
        description: 'Data-driven marketing strategies that deliver measurable results.',
        fullDescription: 'Our performance marketing approach focuses on measurable results and ROI.',
        image: '/images/Best-Digital-Marketing-Agency-in-Noida-1536x864.webp',
        color: 'from-green-500 to-emerald-500',
        features: ['Lead Generation', 'CRO', 'Multi-Channel', 'Automation', 'ROI Tracking', 'Customer Journey', 'Attribution', 'Growth Hacking'],
        order: 4
      },
      {
        number: '06',
        icon: 'Code',
        title: 'Web Development',
        description: 'Custom websites that convert visitors into customers.',
        fullDescription: 'We build custom websites that not only look stunning but also perform exceptionally.',
        image: '/images/Best-Digital-Marketing-Agency-in-Noida.webp',
        color: 'from-indigo-500 to-blue-500',
        features: ['Custom Websites', 'E-commerce', 'WordPress', 'Landing Pages', 'Maintenance', 'Speed Optimization', 'Mobile Responsive', 'CMS Integration'],
        order: 5
      }
    ];
    await Service.insertMany(services);
    console.log('🛠️ Services created');

    // Create Stats
    const stats = [
      { icon: 'TrendingUp', value: 85, suffix: '%', label: 'Website Traffic Growth', color: 'from-green-500 to-emerald-500', order: 0 },
      { icon: 'Target', value: 92, suffix: '%', label: 'SEO Optimization Completed', color: 'from-blue-500 to-cyan-500', order: 1 },
      { icon: 'Zap', value: 70, suffix: '%', label: 'Conversion Rate Boost', color: 'from-primary-500 to-orange-500', order: 2 },
      { icon: 'Heart', value: 78, suffix: '%', label: 'Social Media Engagement', color: 'from-pink-500 to-rose-500', order: 3 }
    ];
    await Stat.insertMany(stats);
    await StatsSettings.create({});
    console.log('📊 Stats created');

    // Create Testimonials
    const testimonials = [
      {
        name: 'Rajeev Sharma',
        role: 'CEO, Digital Tech Solutions',
        image: '/images/topimg-home1.webp',
        rating: 5,
        text: 'The digital marketing company in Noida transformed our online presence! Their strategies boosted our traffic and engagement significantly.',
        order: 0
      },
      {
        name: 'Simran Kaur',
        role: 'Marketing Director, Elite Brands',
        image: '/images/image2-home4.webp',
        rating: 5,
        text: 'Working with this digital marketing company in Noida was a game-changer. Their team delivered measurable results.',
        order: 1
      },
      {
        name: 'Amit Verma',
        role: 'Founder, Fashion Hub',
        image: '/images/image3-home4.webp',
        rating: 5,
        text: 'We saw incredible growth after partnering with this digital marketing company in Noida.',
        order: 2
      }
    ];
    await Testimonial.insertMany(testimonials);
    await TestimonialSettings.create({});
    console.log('💬 Testimonials created');

    // Create Blogs
    const blogs = [
      {
        title: 'Finding The Right SEO Agency In Noida: A Complete Guide',
        slug: 'finding-the-right-seo-agency-in-noida-a-complete-guide',
        excerpt: 'Discover the key factors to consider when choosing an SEO agency in Noida.',
        image: '/images/Finding-The-Right-Seo-Agency-In-Noida-1536x864.webp',
        category: 'SEO',
        author: 'Nihkarsh Team',
        readTime: '5 min read',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        title: 'Social Media Marketing Strategies That Drive Results',
        slug: 'social-media-marketing-strategies-that-drive-results',
        excerpt: 'Explore proven social media marketing tactics that help brands connect.',
        image: '/images/social-media-marketing-agency-1536x864.webp',
        category: 'Social Media',
        author: 'Nihkarsh Team',
        readTime: '7 min read',
        color: 'from-pink-500 to-rose-500'
      },
      {
        title: 'Digital Marketing Trends to Watch in 2025',
        slug: 'digital-marketing-trends-to-watch-in-2025',
        excerpt: 'Stay ahead of the curve with the latest digital marketing trends.',
        image: '/images/Digital-marketing-1-1536x864.webp',
        category: 'Digital Marketing',
        author: 'Nihkarsh Team',
        readTime: '6 min read',
        color: 'from-primary-500 to-orange-500'
      },
      {
        title: 'Step-by-Step Guide to Pvt Ltd Company Registration',
        slug: 'step-by-step-guide-to-pvt-ltd-company-registration',
        excerpt: 'A comprehensive guide to registering your private limited company in India.',
        image: '/images/Step-by-Step-Pvt-Ltd-Registration-Process-1.webp',
        category: 'Business',
        author: 'Nihkarsh Team',
        readTime: '8 min read',
        color: 'from-green-500 to-emerald-500'
      },
      {
        title: 'The Power of Graphic Design in Brand Building',
        slug: 'the-power-of-graphic-design-in-brand-building',
        excerpt: 'Learn how professional graphic design can transform your brand identity.',
        image: '/images/Graphic-Designing-1536x864.webp',
        category: 'Design',
        author: 'Nihkarsh Team',
        readTime: '4 min read',
        color: 'from-purple-500 to-violet-500'
      },
      {
        title: 'Why Your Business Needs a Digital Marketing Agency',
        slug: 'why-your-business-needs-a-digital-marketing-agency',
        excerpt: 'Discover the benefits of partnering with a digital marketing agency.',
        image: '/images/Best-Digital-Marketing-Agency-in-Noida-1536x864.webp',
        category: 'Marketing',
        author: 'Nihkarsh Team',
        readTime: '5 min read',
        color: 'from-indigo-500 to-blue-500'
      }
    ];
    await Blog.insertMany(blogs);
    await BlogSettings.create({});
    console.log('📝 Blogs created');

    // Create Contact Info
    await ContactInfo.create({
      phone: '+91 9560948881',
      email: 'info@nishkarsh.solutions',
      whatsapp: '+919560948881',
      address: 'SF 191, GAUR CITY CENTER, Sector 4, Gautam Buddha Nagar, Uttar Pradesh - 201318',
      socialLinks: {
        facebook: 'https://www.facebook.com/nihkarshtechnology',
        instagram: 'https://www.instagram.com/nihkarshtechnology'
      }
    });
    console.log('📞 Contact info created');

    // Create Settings
    await Settings.create({
      siteName: 'Nihkarsh Technology',
      tagline: 'Private Limited',
      logo: '/images/Nihkarsh-Technology-1536x768.webp'
    });
    console.log('⚙️ Settings created');

    console.log('\n✅ Database seeded successfully!');
    console.log(`\n📧 Admin Email: ${process.env.ADMIN_EMAIL || 'admin@nihkarsh.com'}`);
    console.log(`🔐 Admin Password: ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
