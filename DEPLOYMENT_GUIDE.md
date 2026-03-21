# 🚀 Deployment Guide for Your Portfolio

Your portfolio is ready to go live! Here are three simple options to publish it online.

## Option 1: GitHub Pages (Recommended for Portfolio) ⭐

**Best for:** Complete control, version history, free custom domain, resume/LinkedIn credibility

### Steps:

1. **Create a GitHub account** (if you don't have one)
   - Go to github.com and sign up free

2. **Create a new repository**
   - Click "New repository"
   - Name it: `portfolio` or `sowmiya-sivakumar-portfolio`
   - Click "Create repository"

3. **Push your portfolio folder to GitHub**
   - Open PowerShell in your portfolio folder
   - Run these commands:

```powershell
# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial portfolio commit"

# Set main branch (GitHub's default)
git branch -M main

# Add your GitHub repo URL
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git

# Push to GitHub
git push -u origin main
```

   Replace `YOUR-USERNAME` with your actual GitHub username

4. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be at: `https://your-username.github.io/portfolio`

5. **Custom Domain (Optional)**
   - Buy a domain (GoDaddy, Namecheap: ~$10-15/year)
   - Go to Pages settings
   - Add your domain under "Custom domain"
   - Follow DNS setup instructions

---

## Option 2: Netlify (Easiest Setup) 

**Best for:** Fastest deployment, automatic previews, zero configuration

### Steps:

1. **Install GitHub Desktop (Optional but easier)**
   - Or use PowerShell commands above

2. **Go to Netlify.com**
   - Click "Sign up"
   - Choose "GitHub" to connect

3. **Deploy your site**
   - Click "New site from Git"
   - Select your portfolio repository
   - Click "Deploy site"
   - Your site is live instantly!

4. **Custom Domain (Optional)**
   - In Netlify settings → "Domain settings"
   - Add your custom domain

**Bonus:** Netlify auto-deploys whenever you push changes to GitHub!

---

## Option 3: Vercel (Best Performance) 

**Best for:** Optimal performance, automatic builds, edge deployment

### Steps:

1. **Go to Vercel.com**
   - Click "Sign up"
   - Choose "GitHub"

2. **Import your project**
   - Click "Import Project"
   - Select your portfolio repository
   - Click "Deploy"
   - Done! 🎉

---

## Final Steps After Deployment:

### 1. Update Your Resume
   - Add portfolio URL to your resume
   - Example: "Portfolio: www.yourname.com"

### 2. Add to LinkedIn
   - Update LinkedIn profile with portfolio link
   - Add projects to LinkedIn

### 3. Share Links
   - Profile: `https://linkedin.com/in/sowmiya-s`
   - Portfolio: `https://your-deployed-url.com`
   - Email: `thisissowmiiya@gmail.com`

### 4. Test Everything
   - Visit your live site
   - Click all links
   - Test on mobile
   - Download resume PDF

---

## Troubleshooting:

**Site not showing?**
- Wait 5-10 minutes for deployment to complete
- Clear browser cache (Ctrl+Shift+Delete)
- Check if Pages is enabled in settings

**Custom domain not working?**
- DNS changes take 24-48 hours to propagate
- Verify DNS records in your domain registrar

**Want to update your content?**
```powershell
# After making changes:
git add .
git commit -m "Update portfolio content"
git push
```
- Netlify/Vercel auto-deploys
- GitHub Pages updates in 5 mins

---

## My Recommendation:

🎯 **Use GitHub Pages** for your portfolio because:
- Free forever (even with custom domain)
- Shows programming knowledge to recruiters
- Perfect for tech portfolios
- Simple to update and maintain

📊 **Deployment Time:** 5-10 minutes  
💰 **Cost:** FREE (or $10-15/year for own domain)

---

Ready to deploy? Choose one method above and follow the steps!

Questions? Check the specific service's documentation:
- GitHub Pages: pages.github.com
- Netlify: netlify.com/docs
- Vercel: vercel.com/docs
