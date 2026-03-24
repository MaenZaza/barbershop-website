BARBERSHOP WEBSITE - QUICK START GUIDE
======================================

Hello! This project is built to be clean, beginner-friendly, and very easy to modify.

HOW TO CUSTOMIZE:

1. WHERE TO CHANGE COLORS
Make all color changes in `css/style.css`. Look at the very top of the file under `:root`.
You can easily change the `--bg-color` (main background) and `--accent-color` (the gold accents).

2. WHERE TO CHANGE TEXT & CONTACT DETAILS
Open `index.html`. All the text on the website is written here.
- To change the name: Search for "The Gentlemen's Edge"
- To change the address/phone: Scroll to the bottom inside `<section id="contact">`
- To change the prices: Look inside `<section id="pricing">`

3. WHERE TO CHANGE IMAGES
There are two places you need to change images:
- In `index.html`: Find `<img>` tags and change the `src` link to point to your image (e.g. `src="assets/images/photo.jpg"`).
- In `css/style.css`: The large Hero background image at the top of the site is managed in the CSS. Search for `.hero` and replace the `url('...')` link.

4. JAVASCRIPT LOGIC
If you want to edit how the mobile menu or scroll effects work, open `js/main.js`. It is organized into simple, clear functions.
