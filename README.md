# AURUM.

A full-stack fashion e-commerce application built with **React**, **Node.js** and **PostgreSQL**. Browse products, filter and search the catalog, pick a size and color, and manage a shopping cart, all behind JWT-based authentication.

<!-- TODO: add a live demo link and a link to the showcase video -->
[Live Demo](https://aurum-e-commerce.onrender.com/)

<img width="1901" height="1077" alt="Screenshot 2026-12-18 222419" src="https://github.com/user-attachments/assets/44d2b5ef-a54e-42f0-b8f7-41139010fcb6" />

## Features

- **Product browsing**: responsive product grid with prices, ratings and categories
- **Product pages**: image gallery, description, size and color variants, quantity selector
- **Search and filtering**: dynamic search with filters by category, price range, size and color
- **Shopping cart**: add, remove and update items, with variants (size and color) tracked per item
- **Authentication**: JWT-based sign up and login
- **User accounts**: account management for registered users
- **Responsive UI**: built with Tailwind CSS

## Tech Stack

| Layer    | Technologies                 |
| -------- | ---------------------------- |
| Frontend | React, Tailwind CSS          |
| Backend  | Node.js                      |
| Database | PostgreSQL                   |
| Auth     | JSON Web Tokens (JWT)        |



## Project Structure

<!-- TODO: replace with your real structure -->

```
aurum/
├── Frontend/          # React frontend
│   └── src/
├── Backend/          # Node.js/Express.js backend
│   └── src/
└── README.md
```

## API Overview

<!-- TODO: list your real endpoints. This is an example of the format. -->

| Method | Endpoint             | Description              | Auth |
| ------ | -------------------- | ------------------------ | ---- |
| POST   | `/api/auth/signup` | Create an account        | No   |
| POST   | `/api/auth/login`    | Log in and receive a JWT | No   |
| GET    | `/api/products/getProducts`      | List and filter products | No   |
| GET    | `/api/products/getProductBySlug/:slug`  | Get product details      | No   |
| GET    | `/api/cart/get-cart-items`          | Get the current cart     | Yes  |



## Author

**Omar Salah**, Full Stack Developer

[LinkedIn](www.linkedin.com/in/om3rsalah) 

<!-- TODO: add your profile links -->
