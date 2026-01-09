# Nihkarsh Technology Backend API

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running locally or update `.env` with your MongoDB URI

3. Seed the database with initial data:
```bash
npm run seed
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current admin
- `PUT /api/auth/profile` - Update profile

### Hero Section
- `GET /api/hero` - Get hero data
- `PUT /api/hero` - Update hero data (protected)

### About Section
- `GET /api/about` - Get about data
- `PUT /api/about` - Update about data (protected)

### Services
- `GET /api/services` - Get all active services
- `GET /api/services/all` - Get all services (protected)
- `POST /api/services` - Create service (protected)
- `PUT /api/services/:id` - Update service (protected)
- `DELETE /api/services/:id` - Delete service (protected)

### Stats
- `GET /api/stats` - Get all stats
- `POST /api/stats` - Create stat (protected)
- `PUT /api/stats/:id` - Update stat (protected)
- `DELETE /api/stats/:id` - Delete stat (protected)

### Testimonials
- `GET /api/testimonials` - Get all testimonials
- `POST /api/testimonials` - Create testimonial (protected)
- `PUT /api/testimonials/:id` - Update testimonial (protected)
- `DELETE /api/testimonials/:id` - Delete testimonial (protected)

### Blog
- `GET /api/blog` - Get all published blogs
- `GET /api/blog/all` - Get all blogs (protected)
- `POST /api/blog` - Create blog (protected)
- `PUT /api/blog/:id` - Update blog (protected)
- `DELETE /api/blog/:id` - Delete blog (protected)

### Contact
- `GET /api/contact/info` - Get contact info
- `PUT /api/contact/info` - Update contact info (protected)
- `POST /api/contact/submit` - Submit contact form (public)
- `GET /api/contact/submissions` - Get all submissions (protected)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard stats (protected)
- `GET /api/dashboard/activity` - Get recent activity (protected)

## Default Admin Credentials
- Email: admin@nihkarsh.com
- Password: Admin@123
