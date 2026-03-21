# Sowmi's Portfolio

A modern, responsive UI/UX design portfolio website built with HTML, CSS, and JavaScript.

## 📁 Project Structure

```
portfolio/
├── index.html           # Landing page
├── about.html          # About/biography page
├── projects.html       # Case studies & projects
├── blog.html           # Blog posts
├── css/
│   └── style.css       # All styling
├── js/
│   └── script.js       # Interactivity & animations
├── assets/             # Images and media (empty - add your own)
└── README.md           # This file
```

## 📋 Pages & Sections

### 1. **Home (index.html)**
- Hero section with call-to-action
- Featured work showcase
- Skills overview
- Contact CTA section

### 2. **About (about.html)**
- Personal bio and design philosophy
- Journey/timeline
- Testimonials

### 3. **Projects (projects.html)**
- Detailed case studies
- Project challenges, process, and results
- Skills/tools used for each project

### 4. **Blog (blog.html)**
- Article previews
- Newsletter signup

## 🎨 Design Features

- **Modern gradient design** with smooth transitions
- **Fully responsive** - works on desktop, tablet, and mobile
- **Smooth scrolling** and animations
- **Accessibility-friendly** design
- **Fast performance** - no external dependencies
- **Mobile hamburger menu** for navigation
- **Hover effects** and interactive elements

## 🚀 Quick Start

1. **Open the portfolio**: Simply open `index.html` in your web browser
2. **No build process needed** - it's pure HTML/CSS/JavaScript

## ✏️ Customization Guide

### Update Your Information

1. **Edit your name/title**: Replace "Sowmi" with your name
   - In `index.html` (logo and nav)
   - In `about.html` (About Me section)
   - All page titles

2. **Update content**:
   - Replace placeholder text with your actual bio
   - Edit the "Featured Work" section with your projects
   - Update skill categories and tools
   - Add your real case studies to projects.html
   - Write your blog posts

3. **Customize colors**:
   - Edit CSS variables in `css/style.css` (lines 1-8)
   - `--primary`: Main brand color
   - `--secondary`: Secondary color
   - `--accent`: Highlight color

4. **Add your images**:
   - Place images in the `assets/` folder
   - Replace gradient placeholders with actual images
   - Update image paths in HTML files

5. **Contact information**:
   - Update email in the CTA section (`index.html`)
   - Add your LinkedIn and GitHub URLs
   - Update social links

### Adding Your Project Images

```html
<!-- Instead of gradient placeholders, use: -->
<img src="assets/project-name.png" alt="Project name" class="project-image">
```

### Updating Gradient Backgrounds

Replace inline gradients:
```html
<!-- Old: -->
<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>

<!-- New: -->
<img src="assets/your-image.jpg" alt="Description" class="project-image">
```

## 💡 Tips

- **Case Studies**: Provide specific numbers and metrics (as shown in placeholder projects)
- **Visual Assets**: Include screenshots of your UI/UX work
- **Blog**: Share your design process and learnings
- **Projects**: Show your design thinking - problem, process, solution
- **SEO**: Update meta tags in each HTML file with your info

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Features Included

✅ Sticky navigation with smooth scrolling
✅ Mobile-first responsive design
✅ Hamburger menu for tablets/mobile
✅ Smooth animations and transitions
✅ Active link highlighting
✅ Form validation
✅ Newsletter signup
✅ Typing animation on hero
✅ Scroll reveal animations
✅ Modern gradient design
✅ Accessibility-friendly

## 📝 Next Steps

1. Customize all text with your information
2. Add your project images to `assets/` folder
3. Update your contact email and social links
4. Create actual case studies for your projects
5. Write blog posts about your design work
6. Deploy to a web hosting service (GitHub Pages, Netlify, Vercel, etc.)

## 🚀 Deployment Options

### Free Hosting:
- **GitHub Pages**: Push to GitHub and enable Pages in settings
- **Netlify**: Drag & drop your folder
- **Vercel**: Import from GitHub
- **Surge.sh**: `surge` command in folder

### Example (GitHub Pages):
```bash
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
# Enable Pages in GitHub settings
```

## 📄 License

Feel free to use this portfolio template for your own projects.

## 💬 Support

For customization questions or issues, refer to the inline comments in:
- `css/style.css` - CSS structure and variables
- `js/script.js` - JavaScript functionality

---

**Ready to showcase your design work!** 🎨✨
