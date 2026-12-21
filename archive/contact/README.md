# Archived contact page

The `/contact` form page (EmailJS) was retired in favour of a plain
`mailto:` link to the address in `src/data/contact.js`.

To bring it back: move `page/` to `src/pages/Contact`, the files in `locales/`
to `src/locales/{en,pt}/contact.js` (and re-register them in each `index.js`),
`contact-picture.jpg` to `src/assets/`, restore the `/contact` route in
`src/layout/index.jsx`, and copy `.env.example` to `.env` with the EmailJS values.
