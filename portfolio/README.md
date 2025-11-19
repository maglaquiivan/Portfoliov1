# Personal Portfolio Website

A responsive, modern portfolio website built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works on all devices
- **Modern UI**: Dark theme with glass morphism effects
- **Smooth Scrolling**: Navigation between sections
- **Contact Form**: Functional contact form with Formspree
- **Social Links**: Integrated social media icons
- **CSV Data**: Dynamic data loading from CSV files
- **Profile Image**: Circular profile picture with effects

## Setup

### 1. Basic Setup
1. Clone or download this repository
2. Open `index.html` in your browser
3. Customize the content in the HTML file

### 2. Contact Form Setup (IMPORTANT)

The contact form uses Formspree to send emails to your Gmail. To make it work:

1. **Go to [Formspree.io](https://formspree.io)**
2. **Sign up for a free account**
3. **Create a new form**
4. **Copy your form endpoint** (it will look like `https://formspree.io/f/xayzqkqw`)
5. **Replace the form action in `index.html`**:
   ```html
   <form action="YOUR_FORMSPREE_ENDPOINT_HERE">
   ```

### 3. Customization

#### Personal Information
- Update your name in the HTML
- Replace the profile image (`css/imahe.jpg`)
- Update social media links
- Change the email address in the contact section

#### Colors and Styling
- Modify CSS variables in `css/styles.css`:
  ```css
  :root {
    --accent: #60a5fa;    /* Primary blue */
    --accent-2: #34d399;  /* Green accent */
    --bg: #0b0f17;        /* Background */
    --panel: #121826;     /* Panel background */
  }
  ```

#### Content
- Update the About section with your information
- Add your projects to the Projects section
- Modify the CSV data in `data/home.csv`

## File Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # JavaScript functionality
├── data/
│   └── home.csv        # CSV data for homepage
└── README.md           # This file
```

## Features Explained

### Contact Form
- Uses Formspree for email delivery
- Includes form validation
- Shows success/error messages
- Sends emails to your Gmail address

### Navigation
- Fixed navbar that stays visible
- Smooth scrolling between sections
- Mobile-responsive hamburger menu

### Profile Section
- Circular profile image with border effects
- Social media links with icons
- Call-to-action buttons

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions

## Troubleshooting

### Contact Form Not Working?
1. **Check Formspree Setup**: Make sure you've created a form and copied the correct endpoint
2. **Check Console**: Open browser dev tools (F12) and look for errors
3. **Test Form**: Try submitting a test message
4. **Check Email**: Look in your Gmail spam folder

### Styling Issues?
1. **Clear Cache**: Hard refresh (Ctrl+F5)
2. **Check CSS Path**: Ensure `css/styles.css` is in the correct location
3. **Browser Support**: Test in different browsers

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the MIT License.


