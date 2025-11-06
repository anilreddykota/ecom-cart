# Nexora.fashion - Modern E-commerce Platform

A full-stack e-commerce application built with Next.js 14, TypeScript, and Node.js, featuring real-time cart synchronization, modern UI, and a seamless shopping experience.

![Nexora.fashion Screenshot](./screenshots/homepage.png)
![Nexora.fashion Cart Screenshot](./screenshots/cart.png)
![Nexora.fashion Checkout Screenshot](./screenshots/checkout.png)
![Nexora.fashion Product Screenshot](./screenshots/product.png)
![Nexora.fashion Receipt  Screenshot](./screenshots/receipt.png)

## ✨ Features

- 🛍️ Modern, responsive e-commerce interface with Tailwind CSS
- 🔄 Real-time cart synchronization across browser tabs
- 💾 Persistent cart state with LocalStorage
- 🛒 Dynamic shopping cart with quantity controls
- 💳 Smooth checkout flow with form validation
- 📱 Mobile-first design approach
- 🎨 Beautiful gradients and modern UI elements
- 🚀 Fast page loads with Next.js 14
- 🔒 Type-safe with TypeScript
- 📊 PostgreSQL database for reliable data storage
- ⚡ Optimistic updates for better UX
- 🔍 Error handling and loading states

## 🛠️ Tech Stack

### Frontend

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Hooks
- LocalStorage with cross-tab sync

### Backend

- Node.js with Express
- TypeScript
- PostgreSQL
- RESTful API design

## 📁 Project Structure

```plaintext
.
├── frontend/                # Next.js 14 frontend
│   ├── app/                # Next.js app router pages
│   │   ├── page.tsx       # Homepage
│   │   ├── checkout/      # Checkout flow
│   │   └── layout.tsx     # Root layout
│   ├── components/        # React components
│   │   ├── Navbar.tsx    # Navigation bar with cart
│   │   ├── Cart.tsx      # Shopping cart component
│   │   └── ProductCard.tsx # Product display
│   └── src/
│       ├── lib/          # Utilities and hooks
│       │   ├── api.ts    # API client
│       │   └── storage.ts # Cart storage system
│       └── types.ts      # TypeScript types
└── backend/
    ├── src/
    │   ├── routes/       # API endpoints
    │   ├── services/     # Business logic
    │   ├── config/       # Configuration
    │   └── db/          # Database handling
        ├── migrations/   # SQL migrations
        └── seeds/       # Sample data
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### API Endpoints

```plaintext
Products
GET    /api/products      # Get all products
GET    /api/products/:id  # Get single product

Cart
GET    /api/cart         # Get cart contents
POST   /api/cart         # Add item to cart
PUT    /api/cart/:id     # Update cart item
DELETE /api/cart/:id     # Remove from cart

Checkout
POST   /api/checkout     # Process checkout
```

## 📥 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/anilreddykota/ecom-cart.git
cd ecom-cart
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your PostgreSQL credentials
# DB_USER=your_db_user
# DB_PASSWORD=your_db_password
# DB_NAME=ecom_cart
# DB_HOST=localhost
# DB_PORT=5432
# PORT=3001



# Start development server
npm run dev
```

The backend service will be available at [http://localhost:3001](http://localhost:3001)

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Create .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > .env.local

# Start development server
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 🧪 Development

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Code Quality

```bash
# Backend
cd backend
npm run lint

# Frontend
cd frontend
npm run lint
```

## 🔄 Future Improvements

- 👤 User authentication and profiles
- 🗂️ Product categories and filters
- 💳 Payment gateway integration
- 📦 Order history and tracking
- 🎛️ Admin dashboard
- ⭐ Product reviews and ratings
- ❤️ Wishlist functionality
- 📊 Real-time inventory management

## 👨‍💻 Author

**Anil Reddy**
- GitHub: [@anilreddykota](https://github.com/anilreddykota)
- LinkedIn: [Anil Reddy](https://www.linkedin.com/in/anilreddykota)

## 📄 License

This project is MIT licensed - see the [LICENSE](LICENSE) file for details.