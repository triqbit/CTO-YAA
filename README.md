# YAA Group Institutional Website

Enterprise-grade static website for YAA Group, a diversified institutional holding company operating across financial technology, infrastructure development, and venture innovation.

## Project Overview

This website represents YAA Group's institutional presence, built as a pure static HTML/CSS/JavaScript site optimized for GitHub Pages deployment. The site showcases our diversified platform portfolio, governance excellence, and operational capabilities through a professional, accessible, and performance-optimized design.

### Technology Stack

- **HTML5**: Semantic markup for all pages
- **CSS3**: Custom CSS framework with CSS custom properties
- **Vanilla JavaScript**: Minimal JS for navigation and interactivity
- **Zero Dependencies**: No frameworks, no build systems, no external libraries

### Architecture

```
/
├─ index.html                          # Homepage
├─ about/index.html                    # About YAA Group
├─ platforms/
│  ├─ index.html                       # Platforms overview
│  ├─ fintech/index.html               # Financial Technology platform
│  ├─ infrastructure/index.html        # Infrastructure & Operations platform
│  └─ ventures/index.html              # Ventures & Innovation platform
├─ services/index.html                 # Core services
├─ resilience/index.html               # Operational resilience
├─ governance/
│  ├─ index.html                       # Governance overview
│  ├─ policies/index.html              # Policies & standards
│  └─ compliance/index.html            # Compliance & certifications
├─ sustainability/index.html           # ESG & sustainability
├─ insights/index.html                 # Thought leadership
├─ contact/index.html                  # Contact & inquiries
├─ legal/
│  ├─ privacy-policy/index.html
│  ├─ terms-of-use/index.html
│  ├─ cookies/index.html
│  └─ sitemap/index.html
└─ assets/
   ├─ css/main.css                     # Unified CSS framework
   ├─ js/main.js                       # Minimal navigation JS
   └─ images/                          # Site images and assets
```

## Features

### Design & UX
- **Institutional Design Language**: Professional, minimal, timeless aesthetic
- **Responsive Layout**: Mobile-first design (320px - 2560px)
- **Accessible**: WCAG-compliant with keyboard navigation and screen reader support
- **Performance**: Optimized for fast loading and minimal resource usage

### Navigation
- **Sticky Header**: Professional navigation with mega-menu dropdowns
- **Mobile Menu**: Hamburger menu with smooth transitions
- **Keyboard Navigation**: Full keyboard accessibility
- **Active Page Highlighting**: Visual indication of current page

### Content
- **15+ Core Pages**: Comprehensive institutional information
- **Platform Showcase**: Detailed platform presentations
- **Governance Framework**: Transparent governance and compliance information
- **Legal Documentation**: Complete privacy, terms, and policy pages

### Technical
- **Static HTML**: No server-side requirements
- **CSS Custom Properties**: Maintainable design system
- **Vanilla JavaScript**: No framework dependencies
- **GitHub Pages Ready**: Direct deployment without build steps

## Deployment

### GitHub Pages

1. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: Select your branch (e.g., `main` or `phase1-yaa-institutional-static-site-foundation`)
   - Folder: `/ (root)`
   - Click Save

2. **Access Your Site**:
   - Your site will be available at: `https://[username].github.io/[repository-name]/`
   - Or custom domain if configured

3. **Custom Domain** (Optional):
   - Add a `CNAME` file in the root directory with your domain name
   - Configure DNS records with your domain provider
   - Enable HTTPS in GitHub Pages settings

### Other Static Hosting

This site can be deployed to any static hosting service:

- **Netlify**: Drag and drop the root folder or connect via Git
- **Vercel**: Import repository or upload via CLI
- **Cloudflare Pages**: Connect repository or use direct upload
- **AWS S3**: Upload files to an S3 bucket configured for static hosting
- **Azure Static Web Apps**: Deploy via Azure Portal or GitHub Actions

### Local Development

No build process required. Simply:

1. **Option 1 - Python Server**:
   ```bash
   python3 -m http.server 8000
   ```
   Visit: `http://localhost:8000`

2. **Option 2 - Node.js Server**:
   ```bash
   npx serve
   ```
   Visit: `http://localhost:3000`

3. **Option 3 - VS Code Live Server**:
   - Install "Live Server" extension
   - Right-click `index.html`
   - Select "Open with Live Server"

## CSS Framework

The site uses a custom CSS framework built on:

- **CSS Custom Properties**: Design tokens for colors, typography, spacing
- **Mobile-First**: Base styles for mobile, enhanced for larger screens
- **Responsive Grid**: Flexible grid system without frameworks
- **Component Patterns**: Reusable card, button, form, and navigation components
- **Utility Classes**: Common utilities for layout and typography
- **Accessibility**: WCAG-compliant contrast ratios and focus indicators

### Key Design Tokens

```css
--color-primary: #1a1a2e
--color-accent: #3a7bd5
--color-secondary: #00d2ff
--spacing-unit: 48px
--font-family-primary: 'Geist', sans-serif
--container-max-width: 1280px
```

### Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1279px
- **Large**: 1280px+

## JavaScript Functionality

Minimal vanilla JavaScript provides:

- **Mobile Menu**: Toggle navigation on mobile devices
- **Smooth Scrolling**: Smooth anchor link scrolling
- **Header Behavior**: Dynamic header shadow on scroll
- **Form Validation**: Basic client-side form validation
- **Active Navigation**: Current page highlighting

## Browser Support

- **Chrome**: Latest 2 versions
- **Firefox**: Latest 2 versions
- **Safari**: Latest 2 versions
- **Edge**: Latest 2 versions
- **Mobile Browsers**: iOS Safari, Chrome Mobile

## Accessibility

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Descriptive labels for screen readers
- **Keyboard Navigation**: Full site accessible via keyboard
- **Focus Indicators**: Visible focus states for all interactive elements
- **Alt Text**: Descriptive alt text for images (when added)
- **Color Contrast**: WCAG AA compliant contrast ratios
- **Skip Links**: Skip to main content functionality

## Performance

- **Zero Dependencies**: No external JavaScript libraries
- **Minimal CSS**: Single unified CSS file
- **Optimized Images**: Proper image sizing and formats (when added)
- **Fast Loading**: Static HTML with minimal resources
- **Caching**: Standard HTTP caching for assets

## Maintenance

### Adding New Pages

1. Copy an existing page as a template
2. Update content while maintaining navigation structure
3. Ensure footer links are consistent
4. Update `/legal/sitemap/index.html` with the new page

### Updating Content

- Edit HTML files directly
- Maintain consistent heading hierarchy (H1 → H2 → H3)
- Follow existing content patterns and structure
- Test on multiple devices and browsers

### Modifying Styles

- Edit `/assets/css/main.css`
- Use existing CSS custom properties for consistency
- Follow mobile-first approach
- Test responsive behavior at all breakpoints

## Project Standards

### Code Conventions
- **Indentation**: 2 spaces
- **HTML**: Semantic elements, lowercase attributes
- **CSS**: BEM-inspired naming, mobile-first
- **JavaScript**: ES6+ syntax, descriptive naming

### Content Guidelines
- **Tone**: Professional, institutional, authoritative
- **Language**: Global English, no jargon or hype
- **Grammar**: AP Style Guide principles
- **Information Architecture**: Clear hierarchy, logical flow

### Commit Messages
- Use descriptive, imperative commit messages
- Examples:
  - "Add contact form validation"
  - "Update governance page content"
  - "Fix mobile menu accessibility issue"

## License

Copyright © 2024 YAA Group. All rights reserved.

This website content and design is proprietary to YAA Group. The code structure may be used as reference for institutional website development with proper attribution.

## Contact

For technical inquiries about this website:
- Website: https://yaagroup.example
- Email: webmaster@yaagroup.example

For business inquiries:
- Contact Page: /contact/
- Email: info@yaagroup.example

---

**Built with institutional standards. Zero frameworks. Pure HTML, CSS, and JavaScript.**
