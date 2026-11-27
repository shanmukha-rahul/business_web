# Sudharshana Vastu Jhotishyalayam

A responsive React and Vite website for Vastu and astrology consultation enquiries.

## Run locally

```sh
npm install
npm run dev
```

Create and preview a production build with:

```sh
npm run build
npm run preview
```

## Deploy to Vercel

1. Import this repository into Vercel.
2. Keep the framework preset set to **Vite** (or use the detected default).
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy. No environment variables or backend services are required.

The contact form opens WhatsApp with the enquiry details pre-filled; visitors send
the message from WhatsApp to complete their request.

## Project structure

```text
src/
  components/
    ContactForm.jsx
    Footer.jsx
    Navbar.jsx
    ServiceCard.jsx
    WhatsAppButton.jsx
  App.jsx
  main.jsx
  styles.css
index.html
vite.config.js
```
