# Quick Start Guide

## 🚀 Get Your Portfolio Running in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to `http://localhost:5173`

## ✏️ Essential Customizations

### 1. Update Your Name (3 places)
- `src/components/Hero.jsx` - Line with "Your Name"
- `index.html` - Title tag
- `src/components/Footer.jsx` - Copyright text

### 2. Update Contact Information
- `src/components/Contact.jsx` - Email, phone, location
- `src/components/Hero.jsx` - Social media links

### 3. Add Your Projects
- `src/components/Projects.jsx` - Replace example projects with yours
- Update images, descriptions, and links

### 4. Update Skills
- `src/components/Skills.jsx` - Add/remove skills and adjust levels

### 5. Add Your Experience
- `src/components/Experience.jsx` - Add your work history and education

### 6. Add Resume (Optional)
1. Place your resume PDF in the `public` folder
2. Name it `resume.pdf`
3. The download button will automatically work

## 🎨 Color Customization

Edit `tailwind.config.js` to change the color scheme:
```js
colors: {
  primary: {
    // Change these hex codes to your preferred colors
    500: '#0ea5e9',  // Main color
    600: '#0284c7',  // Darker shade
  },
}
```

## 📦 Deploy to Vercel (Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"
6. Done! Your portfolio is live 🎉

## 💡 Pro Tips

- **Use Real Projects**: Showcase actual work, even if it's a personal project
- **Keep It Updated**: Add new projects regularly
- **Test on Mobile**: Most recruiters view on phones
- **Add Your Resume**: Make it easy to download
- **Use Real Links**: Ensure all GitHub and demo links work
- **Write Clear Descriptions**: Explain what you built and why

## 🆘 Need Help?

- Check the main `README.md` for detailed documentation
- All components are in `src/components/`
- Styling uses Tailwind CSS - check their docs for customization

---

**Good luck with your job search! You've got this! 💪**

