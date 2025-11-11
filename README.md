# Estatein - Real Estate Website

A modern, dark-themed real estate website built from a Figma design. This is a fully responsive single-page application featuring property listings, testimonials, FAQs, and more.

## Features

- **Dark Theme Design**: Modern dark UI with purple accents
- **Fully Responsive**: Works on desktop, tablet, and mobile devices
- **Interactive Elements**: 
  - Smooth scrolling navigation
  - Carousel functionality for properties, testimonials, and FAQs
  - Hover effects and animations
  - Email subscription form
- **Sections Included**:
  - Top banner
  - Navigation header
  - Hero section with statistics
  - Feature cards
  - Featured properties
  - Client testimonials
  - Frequently asked questions
  - Call-to-action section
  - Footer with links and social media

## Getting Started

1. Open `index.html` in your web browser
2. No build process or dependencies required - it's a pure HTML/CSS/JavaScript implementation

## File Structure

```
figma_mcp/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # Interactive functionality
└── README.md       # This file
```

## Customization

### Colors
The color scheme is defined in CSS variables at the top of `styles.css`:
- `--primary-purple`: Main brand color (#6C5CE7)
- `--dark-bg`: Background color (#0A0E27)
- `--dark-card`: Card background (#1A1F3A)

### Content
Edit the HTML content directly in `index.html` to update:
- Property listings
- Testimonials
- FAQ items
- Navigation links
- Footer content

## Browser Support

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Deployment

### GitHub Setup

1. Create a new repository on GitHub
2. Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### Vercel Deployment

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it as a static site
5. Click "Deploy" - your site will be live in seconds!

The `vercel.json` configuration file is already included for optimal deployment.

## Notes

- The design uses placeholder images with gradient backgrounds. Replace these with actual property images as needed.
- Social media icons use emoji placeholders - replace with actual icon fonts or SVGs if desired.
- The carousel functionality is basic - you may want to enhance it with a library like Swiper.js for production use.

