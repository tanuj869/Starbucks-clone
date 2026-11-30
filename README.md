# Starbucks Clone

A static web frontend for a Starbucks-inspired coffee shop featuring an interactive home page, filterable beverage menu, product customization, `localStorage`-based shopping cart, and login/sign-up forms.

## Project Structure

```text
.
├── index.html      # Landing page with drink image slider and theme circle switcher
├── menu.html       # Hot & cold beverages menu with price, best-selling, and rating filters
├── product.html    # Product customization view (reads URL query parameters)
├── cart.html       # Shopping cart backed by browser localStorage + recommendations
├── login.html      # Login page with client-side validation
├── sign.html       # Sign-up page with client-side validation (posts to insert.php)
├── style.css       # Global styles for the landing page
├── script.js       # Slider, scroll footer reveal, and AngularJS signup controller
├── insert.php      # Sample JSON endpoint for user registration
└── images/         # Compressed JPEG assets used across the site
```

## Features

- **Interactive Home Page (`index.html`):** Thumbnail selector swaps the featured drink image and updates the background accent circle color via `imgSlider()` and `changeCircleColor()` in `script.js`.
- **Filterable Menu (`menu.html`):** Filter and sort beverages by price (low-to-high / high-to-low), best-selling items, and rating, or click **Customize** to open `product.html`.
- **Shopping Cart (`cart.html`):** Displays items stored in `localStorage` (`cartItems`), calculates totals in `₹`, and includes quick-add recommendations.
- **Auth Pages (`login.html`, `sign.html`):** Client-side validation for username, email, password length, and password confirmation.

## Running Locally

### Option 1: Python Static Server (Frontend)

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

### Option 2: PHP Built-in Server (With `insert.php`)

If you have PHP installed and want to test `insert.php`:

```bash
php -S 127.0.0.1:8000
```

## Notes

- All 27 root `.jpg` assets are organized and compressed inside the `images/` directory.
- Some pages (`menu.html`, `cart.html`, `login.html`, `sign.html`, `style.css`) still reference legacy paths such as `menu/*`, `images/bg.jpg`, and `images/logo.png` that are not included in this repository.
