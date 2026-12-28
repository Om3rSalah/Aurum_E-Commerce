# AURUM.

A full-stack fashion e-commerce application built with **React**, **Node.js** and **PostgreSQL**. Browse products, filter and search the catalog, pick a size and color, and manage a shopping cart, all behind JWT-based authentication.

<!-- TODO: add a live demo link and a link to the showcase video -->
[Live Demo](#https://aurum-e-commerce.onrender.com/) · [Showcase Video](#)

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

## Screenshots

<!-- TODO: replace with your final screenshots, saved in docs/screenshots/ -->

| Catalog | Product page |
| :-----: | :----------: |
| ![Catalog](docs/screenshots/catalog.png) | ![Product page](docs/screenshots/product.png) |

| Cart | Sign up |
| :--: | :-----: |
| ![Cart](docs/screenshots/cart.png) | ![Sign up](docs/screenshots/signup.png) |

## Getting Started

### Prerequisites

- Node.js 18 or later
- PostgreSQL 14 or later
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/aurum.git
cd aurum

# 2. Install dependencies
cd server && npm install
cd ../client && npm install
```

<!-- TODO: adjust the folder names (server / client) to match your project -->

### Environment variables

Create a `.env` file in the server folder:

```env
PORT=5000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/aurum
JWT_SECRET=replace_with_a_long_random_string
```

<!-- TODO: add any other variables your project uses -->

### Database setup

```bash
createdb aurum
# TODO: add your migration / seed command, for example:
# npm run migrate
# npm run seed
```

### Run the app

```bash
# Start the backend
cd server
npm run dev

# In a second terminal, start the frontend
cd client
npm run dev
```

The frontend runs on `http://localhost:5173` and the API on `http://localhost:5000` by default.

<!-- TODO: confirm the ports and script names -->

## Project Structure

<!-- TODO: replace with your real structure -->

```
aurum/
├── client/          # React frontend
│   └── src/
├── server/          # Node.js backend
│   └── src/
└── README.md
```

## API Overview

<!-- TODO: list your real endpoints. This is an example of the format. -->

| Method | Endpoint             | Description              | Auth |
| ------ | -------------------- | ------------------------ | ---- |
| POST   | `/api/auth/register` | Create an account        | No   |
| POST   | `/api/auth/login`    | Log in and receive a JWT | No   |
| GET    | `/api/products`      | List and filter products | No   |
| GET    | `/api/products/:id`  | Get product details      | No   |
| GET    | `/api/cart`          | Get the current cart     | Yes  |

## Roadmap

- [ ] Add your next planned features here

## Author

**Omar Salah**, Full Stack Developer

[LinkedIn](#) · [GitHub](#)

<!-- TODO: add your profile links -->
