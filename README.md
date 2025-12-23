# Aarumuga Tamarind Paste - Landing Page

A high-conversion product landing page for Aarumuga seedless tamarind paste.

## Features

- **Bilingual Support**: Tamil + English
- **Mobile-First Design**: Responsive across all devices
- **Sticky CTA**: Mobile-optimized call-to-action
- **SEO-Friendly**: Proper heading structure and meta tags
- **Modern Stack**: React + Vite + Tailwind CSS

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  components/
    Hero.jsx           # Hero section with CTAs
    Benefits.jsx        # Why Our Tamarind Paste section
    Process.jsx         # From Farm to Jar process
    ProductPacks.jsx   # Product size cards
    DeliveryInfo.jsx   # Delivery, storage & returns
    TrustSection.jsx   # Certifications & trust
    FinalCTA.jsx       # Final call-to-action
    StickyCTA.jsx      # Mobile sticky CTA
  App.jsx              # Main app component
  main.jsx             # Entry point
  index.css            # Global styles
```

## Customization

### Update WhatsApp Number

Replace `919876543210` in:
- `Hero.jsx`
- `ProductPacks.jsx`
- `FinalCTA.jsx`
- `StickyCTA.jsx`

### Update FSSAI License Number

Update in `TrustSection.jsx`:
```jsx
License No: [Your FSSAI License Number]
```

### Update Product Images

Replace placeholder images in:
- `Hero.jsx` (hero image)
- `ProductPacks.jsx` (product pack images)

### Update Email

Update in `FinalCTA.jsx`:
```jsx
info@aarumuga.com
```

## Technologies

- React 18
- Vite
- Tailwind CSS
- Noto Sans Tamil (Google Fonts)

