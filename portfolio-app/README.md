# Keerthisha Srinivasan — Portfolio App

A modern, app-style portfolio website built with HTML, CSS, and vanilla JavaScript. Fully responsive and includes dark mode support.

## 📁 Project Structure

```
portfolio-app/
├── index.html      # Main HTML file
├── styles.css      # CSS styling and responsive design
├── app.js          # JavaScript for navigation and theme toggle
└── README.md       # This file
```

## 🚀 Getting Started

### Quick Start

1. **Open in Browser** — Simply double-click `index.html` or right-click and select "Open with Browser"
2. **Or use a Local Server** — For better practice, serve the files locally:

#### Using Python (any version):
```bash
# Python 3.x
python -m http.server 8000

# Python 2.x (if needed)
python -m SimpleHTTPServer 8000
```

#### Using Node.js (http-server):
```bash
npm install -g http-server
http-server
```

#### Using VS Code Live Server:
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → Select "Open with Live Server"

Then open your browser and navigate to:
- **Python:** `http://localhost:8000`
- **http-server:** `http://localhost:8080`
- **Live Server:** URL shown in VS Code status bar

## ✨ Features

- **Responsive Design** — Works perfectly on desktop, tablet, and mobile devices
- **Dark Mode Toggle** — Click the moon (🌙) icon in the header to switch themes
- **Single Page App** — Smooth navigation between sections without page reload
- **Professional Layout** — App-style interface with bottom navigation
- **Semantic HTML** — Clean, accessible markup
- **Modern CSS** — CSS Grid, Flexbox, and CSS variables

## 📱 Navigation Sections

- **Home** — Introduction and quick overview
- **Projects** — Featured projects with details
- **Skills** — Technical and soft skills, certifications
- **Awards** — Achievements and extra activities
- **Contact** — Contact information and career objective

## 🎨 Customization

### Update Personal Info
Edit `index.html` and replace:
- Contact email and phone in the contact section
- LinkedIn URL
- Education details
- Project descriptions

### Change Colors
Edit `styles.css` and modify the CSS variables in `:root`:
```css
:root {
  --primary: #6366f1;  /* Change this color */
  --primary-dark: #4f46e5;
  /* ... other colors */
}
```

### Add More Sections
1. Add a new `<section>` in `index.html` with a unique `id`
2. Add a new button in the `.bottombar` with `data-target` attribute
3. The JavaScript will automatically handle navigation

## 📖 Browser Compatibility

- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 💾 Saving Theme Preference

Your dark/light mode preference is automatically saved in browser localStorage and persists across sessions.

## 📝 Notes

- No external dependencies — pure vanilla HTML, CSS, and JavaScript
- Works offline once loaded
- No build process required
- Mobile-first responsive design

## 🔗 Deploy Options

You can easily deploy this portfolio to:

- **GitHub Pages** — Free and easy
- **Netlify** — Drag & drop deployment
- **Vercel** — One-click deployment
- **Any static hosting** — Surge, Firebase Hosting, etc.

## 💡 Tips

- Customize the avatar initials ("KS") in the hero card
- Update the career objective for different applications
- Add more projects by duplicating the project card structure
- Adjust the color scheme to match your brand

---

**Made with ❤️ for a professional portfolio presence**
