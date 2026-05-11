# CEA Quchan Coming Soon Page

A modern "Coming Soon" website for the Computer Engineering Association of Quchan University of Technology, featuring a splash page with a loader and a main page with a glassmorphism design, countdown timer, newsletter form, and interactive particle background.

## Project Structure

- `assets/images/`: Contains the logo (`cea-quchan-logo.png`) and favicon (`cea-quchan-favicon.ico`).
- `assets/fonts/`: Placeholder for custom fonts (e.g., Vazir).
- `assets/audio/`: Contains background music (`background-music.mp3`).
- `css/`: Contains `style.css` (main page styles) and `loader.css` (splash page styles).
- `js/`: Contains `main.js` (main page logic), `loader.js` (splash page logic), and `particles-config.js` (Particles.js settings).
- `loader.html`: Splash page with a 3-second loader animation.
- `index.html`: Main page with countdown, newsletter, and social links.

## Dependencies

- [Font Awesome 6.4.2](https://cdnjs.com/libraries/font-awesome)
- [Particles.js 2.0.0](https://cdn.jsdelivr.net/npm/particles.js@2.0.0/)
- [Vazir Font](https://cdn.fontcdn.ir/Font/Persian/Vazir/Vazir.css)

## Setup

1. Place `cea-quchan-logo.png` and `cea-quchan-favicon.ico` in `assets/images/`.
2. Place `background-music.mp3` in `assets/audio/`.
3. Ensure internet access for CDN dependencies (Font Awesome, Particles.js, Vazir font).
4. Open `loader.html` in a browser to view the splash page, which redirects to `index.html` after 3 seconds.

## Customization

1. **Countdown Date**:
   - Update `countdownDate` in `js/main.js` to the association’s event or launch date (e.g., `const countdownDate = new Date("2025-10-01T00:00:00").getTime();`).
2. **Newsletter Form**:
   - Create a Formspree account and generate an endpoint.
   - Update the endpoint in `js/main.js` (replace `https://formspree.io/f/cea-quchan-endpoint`).
3. **Branding**:
   - Replace `cea-quchan-logo.png` and `cea-quchan-favicon.ico` with actual association assets.
   - Update colors in `css/style.css` and `css/loader.css` if the association has specific brand colors (current: `#3498db`, `#5dade2`, `#a9cce3`).
4. **Loader Duration**:
   - Adjust the delay in `js/loader.js` (e.g., `setTimeout(..., 5000)` for 5 seconds).
5. **Font**:
   - If hosting Vazir locally, place font files in `assets/fonts/` and update `font-family` in `css/style.css` and `css/loader.css`.

## Testing

- **Browser Compatibility**: Test in Chrome, Firefox, Safari, and Edge.
- **Responsiveness**: Check on mobile devices (e.g., iPhone, Android) and desktop.
- **Accessibility**: Use screen readers (e.g., NVDA, VoiceOver) and keyboard navigation.
- **Functionality**:
  - Verify the loader redirects after 3 seconds.
  - Ensure the countdown timer updates correctly.
  - Test newsletter form submission with a valid Formspree endpoint.
  - Confirm music controls and particle effects work.
  - Check social links (`mailto:ceaquchan@gmail.com`, GitHub, Telegram).

## Deployment

- **Static Hosting**:
  - Host on GitHub Pages, Netlify, or Vercel by uploading all files.
  - Set `loader.html` as the entry point.
- **Server Hosting** (if using backend):
  - Deploy the backend (`server.js`) on a Node.js server (e.g., Heroku, Render).
  - Update `.env` with the MongoDB URI.
  - Note: The current frontend uses Formspree, so the backend may not be needed unless integrating custom email storage.

## Notes

- The backend (`server.js`, `.env`, `package.json`) is included but unused, as the newsletter uses Formspree. Remove these files if not needed or integrate them for custom functionality.
- Social media links in `index.html` are set to `mailto:ceaquchan@gmail.com`, `https://github.com/cea-quchan`, and `https://t.me/qiet_computer`. Add more links if additional platforms are used.
- Replace the Formspree endpoint in `js/main.js` with a valid one.
- Set the actual event date in `js/main.js` for the countdown timer.

© 2025 Computer Engineering Association, Quchan University of Technology
