# 🌾 AgriCommerce - Agricultural E-Commerce Platform

A professional, full-featured e-commerce application built for agricultural businesses selling motors, pipes, pumps, and related equipment.

## 🚀 Features

### For Customers:
- **Product Catalog**: Browse a wide range of agricultural equipment with advanced filtering
- **Product Search & Filters**: Search by name, category, price range, and ratings
- **Product Details**: Comprehensive product information with specifications and images
- **Shopping Cart**: Add/remove products, manage quantities, persistent storage
- **Secure Checkout**: Complete address and payment information forms
- **Order Management**: Track all orders with status updates and delivery tracking
- **User Accounts**: Register, login, and manage profile information
- **Reviews & Ratings**: Leave product reviews and read customer feedback
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### For Administrators:
- **Product Management**: Add, edit, delete products with images and specifications
- **Inventory Management**: Track stock levels and receive alerts
- **Order Management**: View, process, and track customer orders
- **Order Status Updates**: Update order status with tracking numbers
- **User Management**: View customer information and accounts
- **Analytics Dashboard**: View sales metrics and business insights (ready for expansion)

### Security & Performance:
- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting to prevent abuse
- CORS configuration for secure API access
- Input validation and sanitization
- Helmet.js for security headers
- Responsive image loading
- Optimized database queries

## 📁 Project Structure

```
agri-commerce/
├── backend/
│   ├── models/          # Database schemas
│   ├── controllers/      # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication & validation
│   ├── server.js        # Express app setup
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── store/       # Zustand state management
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
│
└── docs/                # Documentation
```

## 🛠️ Technology Stack

### Backend:
- **Node.js & Express.js** - Server framework
- **MongoDB & Mongoose** - Database and ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Stripe** - Payment processing (ready for integration)
- **Nodemailer** - Email notifications

### Frontend:
- **React 18** - UI library
- **React Router v6** - Navigation
- **Zustand** - State management
- **Axios** - HTTP client
- **TailwindCSS** - Styling
- **Heroicons & React Icons** - Icon library
- **Formik & Yup** - Form management & validation

## 📋 Installation & Setup

### Prerequisites:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Backend Setup:

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file from example:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables:**
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/agri-commerce
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   ADMIN_EMAIL=admin@agricomerce.com
   ADMIN_PASSWORD=changeMe123!
   ```

5. **Start the server:**
   ```bash
   npm run dev
   ```
   Server will run on http://localhost:5000

### Frontend Setup:

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```
   Application will open on http://localhost:3000

## 🔌 API Endpoints

### Authentication:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Products:
- `GET /api/products` - Get all products with filters
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Shopping Cart:
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart/add` - Add item to cart (Protected)
- `PUT /api/cart/update` - Update cart item (Protected)
- `DELETE /api/cart/:productId` - Remove from cart (Protected)
- `DELETE /api/cart` - Clear entire cart (Protected)

### Orders:
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order details (Protected)
- `PUT /api/orders/:id/cancel` - Cancel order (Protected)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

### Reviews:
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Create review (Protected)
- `PUT /api/reviews/:id` - Update review (Protected)
- `DELETE /api/reviews/:id` - Delete review (Protected)

## 📦 Database Models

### User Schema:
```javascript
{
  firstName, lastName, email, phone,
  password, address, role, isEmailVerified,
  profileImage, createdAt, updatedAt
}
```

### Product Schema:
```javascript
{
  name, description, price, originalPrice,
  category, subcategory, manufacturer, sku,
  stock, rating, reviewCount, images,
  specifications, tags, isFeatured,
  isActive, createdBy, createdAt, updatedAt
}
```

### Order Schema:
```javascript
{
  orderNumber, userId, items, totalAmount,
  status, paymentStatus, paymentMethod,
  shippingAddress, shippingCost, taxAmount,
  discountApplied, notes, trackingNumber,
  createdAt, updatedAt
}
```

## 🔐 Security Features

- **Password Hashing**: Bcryptjs with 10 salt rounds
- **JWT Tokens**: 7-day expiration for session management
- **Rate Limiting**: 100 requests per 15 minutes
- **CORS**: Restricted to frontend domain
- **Helmet**: Security headers
- **Input Validation**: Express validator on all inputs
- **Authentication Middleware**: Protected routes
- **Authorization**: Role-based access control (Customer/Admin)

## 🚀 Deployment

### Backend Deployment (Heroku/Railway):
1. Create account on Heroku/Railway
2. Push code to Git repository
3. Connect repository to deployment service
4. Set environment variables
5. Deploy

### Frontend Deployment (Vercel/Netlify):
1. Build production bundle: `npm run build`
2. Deploy `build` folder to Vercel/Netlify
3. Configure environment variables

## 📝 Future Enhancements

- [ ] Advanced payment gateway integration (Stripe/PayPal)
- [ ] Email notifications for orders
- [ ] SMS notifications
- [ ] Advanced admin dashboard with charts
- [ ] Inventory management system
- [ ] Wishlist functionality
- [ ] Product recommendations
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Live chat support
- [ ] Customer loyalty program
- [ ] Bulk ordering for businesses
- [ ] API documentation (Swagger)

## 👨‍💻 Development Tips

1. **API Testing**: Use Postman/Insomnia with Authorization header
2. **Database**: MongoDB Compass for visual management
3. **Debugging**: React DevTools browser extension
4. **Performance**: Use Lighthouse for auditing

## 📞 Support & Contact

For your uncle's business:
- Email: info@agricomerce.com
- Phone: +91 XXXXX XXXXX
- Address: Your Business Location

## 📄 License

ISC

## 🙏 Acknowledgments

Built with modern, professional standards suitable for commercial agricultural equipment business.

---

**Ready to launch your agricultural e-commerce business! 🌾🚀**
