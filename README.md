# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. Showcase your skills, projects, and experience to potential employers and clients.

## Features

- 🎨 **Modern UI/UX** - Beautiful, professional design with smooth animations
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast Performance** - Built with Vite for optimal loading speeds
- 🎭 **Smooth Animations** - Powered by Framer Motion
- 🌈 **Customizable** - Easy to personalize with your own information
- ♿ **Accessible** - Built with accessibility in mind

## Sections

- **Hero** - Eye-catching introduction with call-to-action buttons
- **About** - Personal story and key highlights
- **Skills** - Technical skills with visual progress indicators
- **Projects** - Portfolio of your best work
- **Experience** - Work history and education timeline
- **Contact** - Contact form and social links

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

### Update Your Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Change "Your Name" to your actual name
   - Update the job title
   - Modify the description
   - Update social media links

2. **About Section** (`src/components/About.jsx`):
   - Write your personal story
   - Update statistics (projects, clients, etc.)
   - Modify the feature cards

3. **Skills Section** (`src/components/Skills.jsx`):
   - Add/remove skills
   - Update skill levels (percentage)
   - Add new skill categories

4. **Projects Section** (`src/components/Projects.jsx`):
   - Replace with your actual projects
   - Update project images, descriptions, and links
   - Add/remove projects as needed

5. **Experience Section** (`src/components/Experience.jsx`):
   - Add your work experience
   - Update education details
   - Modify descriptions

6. **Contact Section** (`src/components/Contact.jsx`):
   - Update email, phone, and location
   - Add your social media links
   - Connect the form to a backend service (optional)

7. **Footer** (`src/components/Footer.jsx`):
   - Update social links
   - Modify copyright text

### Styling

- Colors can be customized in `tailwind.config.js`
- Global styles are in `src/index.css`
- Component-specific styles use Tailwind CSS classes

### Adding a Resume

1. Place your resume PDF in the `public` folder
2. Update the resume link in `src/components/Hero.jsx`:
   ```jsx
   href="/resume.pdf"
   ```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library

## Tips for Getting Interviews

1. **Showcase Real Projects** - Include projects that demonstrate your skills
2. **Keep It Updated** - Regularly update your portfolio with new work
3. **Optimize for SEO** - Add meta tags and descriptions
4. **Make It Fast** - Ensure quick load times
5. **Mobile First** - Many recruiters view on mobile devices
6. **Clear Contact Info** - Make it easy for recruiters to reach you
7. **Add Your Resume** - Provide a downloadable resume
8. **Use Real Links** - Make sure all project links work

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/portfolio-website",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy: `npm run deploy`

## License

This project is open source and available under the MIT License.

## Support

If you have any questions or need help customizing your portfolio, feel free to reach out!

---

**Good luck with your job search! 🚀**

