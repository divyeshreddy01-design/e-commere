# ShopX — Multi-Vendor E-Commerce Starter

A responsive, multi-page e-commerce storefront inspired by familiar Indian marketplace shopping patterns. Built with HTML, CSS and vanilla JavaScript ES modules. Firebase Authentication and Firestore integration can be enabled with your own project credentials.

## Included

- Responsive marketplace header, search suggestions, category navigation and rotating promotional hero.
- Product catalogue, detail pages, category search, price/brand/rating filters and sorting.
- Wishlist, cart quantity controls, totals and demo checkout/order history using localStorage.
- Registration/login module with Firebase Auth support; local demo mode works before Firebase is configured.
- Seller application demo and admin overview page.
- Separate reusable CSS and JavaScript files.

## Run locally

1. Extract the ZIP and open the `ecommerce-website` folder in VS Code.
2. Install the **Live Server** extension (or use another static HTTP server).
3. Right-click `index.html` and choose **Open with Live Server**.
4. Do not open the HTML file directly with `file://`; ES modules need an HTTP server.

No npm install is required for the frontend demo.

## Enable Firebase

1. Create a project at https://console.firebase.google.com/.
2. Add a Web App and copy its Firebase configuration.
3. Replace the placeholder values in `js/firebase-config.js`.
4. In Firebase Authentication, enable **Email/Password** sign-in.
5. Create a Firestore database and deploy security rules before testing real user data.
6. The `js/auth.js` module uses Firebase modular SDK 10.14.1 from Google's CDN. It creates Firebase Auth accounts and writes basic user profiles to the `users` collection.

Example starting Firestore rules (adapt and test before production):

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, update: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Important production work still required

This is a functional frontend starter, not a production marketplace backend. Cart, wishlist, demo orders and seller applications currently use browser localStorage. Checkout is a demo cash-on-delivery flow; it does not charge a payment method. Product catalogue is seeded in `js/products.js`. The admin page is an overview only and is **not access-controlled**. Before launch, add trusted server-side role checks, Firestore-backed products/orders, Firebase Storage image uploads, seller onboarding approval, admin CRUD, inventory reservation, payment gateway integration, address validation, order status workflows, audit logs and strict Firestore/Storage security rules. Never rely on a client-side role field to authorize admin actions.

## Project structure

```text
ecommerce-website/
├── index.html
├── pages/ (products, details, cart, wishlist, login, register, checkout, profile, orders, seller, admin)
├── css/ (style.css, components.css, responsive.css)
├── js/ (app.js, products.js, search.js, cart.js, wishlist.js, auth.js, firebase-config.js)
├── images/ (banners, products, categories)
└── README.md
```

Product and banner photos are currently loaded from Unsplash URLs; replace them with licensed/owned images for a deployed store.
