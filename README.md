# ShopEasy – E-Commerce Backend API

REST API for a MERN e-commerce application, built with Node.js, Express and MongoDB.

- **Live API:** https://ecommerce-backend-imoa.onrender.com
- **Live frontend:** https://frontendshopeasy.netlify.app
- **Frontend repo:** https://github.com/smithsmith8943-blip/ecommerce-frontend

> The API is hosted on Render's free tier, so the first request after a period of inactivity can take up to a minute while the server wakes up.

## Features

- Secure authentication with JWT and bcryptjs password hashing
- Role-based access control (admin / user / guest) through middleware
- CRUD APIs for products, orders and user profiles
- Product search, category and price filters, sorting and pagination
- Order creation with server-side price calculation and stock checks
- Recommendation endpoint (co-purchase analysis with category and newest fallbacks)
- Admin CSV export of order data for RapidMiner
- Input sanitizing and centralized error handling

## Tech Stack

Node.js, Express, MongoDB Atlas, Mongoose, JSON Web Tokens, bcryptjs, dotenv, cors, RapidMiner

## Folder Structure

```
ecommerce-backend/
├── index.js
├── seed.js
├── config/dbConnection.js
├── models/            user.js, product.js, order.js
├── controllers/       authentication.js, userProfile.js, productController.js,
│                      orderController.js, analyticsController.js
├── routes/            authenticationRoutes.js, userProfileRoutes.js, productRoutes.js,
│                      orderRoutes.js, analyticsRoutes.js
├── middleware/        authMiddleware.js, errorHandler.js, sanitize.js
└── docs/orders.csv    sample data exported for RapidMiner
```

## Getting Started

1. Clone the repo and install packages:
   ```
   git clone https://github.com/smithsmith8943-blip/ecommerce-backend.git
   cd ecommerce-backend
   npm install
   ```
2. Create a `.env` file in the project root:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```
3. Start the server:
   ```
   npm run dev
   ```
4. Optional: add sample products, users and orders with `node seed.js`.

## Authentication

Log in to receive a token, then send it with protected requests:

```
Authorization: Bearer <token>
```

Registration only creates `user` or `guest` accounts. Admin accounts are set in the database.

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Create an account |
| POST | /api/auth/login | Public | Log in, returns user details and token |

### Users (login required)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /api/users/me | Logged in | Get your own profile |
| PUT | /api/users/me | Logged in | Update your own profile |
| DELETE | /api/users/me | Logged in | Delete your own account |
| GET | /api/users | Admin | List all users |
| PUT | /api/users/:id/role | Admin | Change a user's role |
| DELETE | /api/users/:id | Admin | Delete a user |

### Products
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /api/products | Public | List products (search, filter, sort, paginate) |
| GET | /api/products/:id | Public | Get one product |
| POST | /api/products | Admin | Create a product |
| PUT | /api/products/:id | Admin | Update a product |
| DELETE | /api/products/:id | Admin | Delete a product |

Query parameters for `GET /api/products`: `search`, `category`, `minPrice`, `maxPrice`, `sort` (`price_asc`, `price_desc`, `name`, `newest`), `page`, `limit`.

Example: `/api/products?search=shirt&category=men&sort=price_asc&page=1&limit=8`

### Orders (login required)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/orders | User, Admin | Place an order: `{ "items": [{ "product": "<id>", "quantity": 1 }] }` |
| GET | /api/orders/my | Logged in | Orders of the current user |
| GET | /api/orders | Admin | All orders |
| GET | /api/orders/:id | Owner, Admin | One order |
| PUT | /api/orders/:id/status | Admin | Set status: pending, shipped or delivered |
| DELETE | /api/orders/:id | Admin | Delete an order |

### Analytics
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /api/analytics/recommendations | Logged in | Personalized product recommendations |
| GET | /api/analytics/export | Admin | CSV of orders for RapidMiner |

## Recommendation System and RapidMiner

1. Order data is exported as CSV (`GET /api/analytics/export`; a sample is in `docs/orders.csv`).
2. The CSV is loaded into RapidMiner to analyse which products are bought together.
3. The `/api/analytics/recommendations` endpoint applies the same co-purchase idea on live data. It suggests products that other buyers of the same items also bought, then falls back to products from the same category, then to the newest products.

[Add a short description of your RapidMiner process here, and screenshots saved in `docs/`.]

## Deployment

- API hosted on Render, connected to this GitHub repo
- Database hosted on MongoDB Atlas
- Environment variables are set in the Render dashboard

## Author

Smith Suresh – https://github.com/smithsmith8943-blip