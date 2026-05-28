# Quick Start Guide for AgriCommerce

## Initial Setup (First Time)

### Step 1: Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your values
npm run dev
```

### Step 2: Frontend Setup (in new terminal)
```bash
cd frontend
npm install
npm start
```

## Sample Data for Testing

### Admin Login:
- Email: admin@agricomerce.com
- Password: changeMe123!

### Test Products to Add:
1. **Agricultural Motor**
   - Name: 2 HP Water Pump Motor
   - Category: motors
   - Price: ₹5,999
   - Stock: 50
   - Description: Heavy-duty 2HP water pump motor for agricultural irrigation

2. **PVC Pipe**
   - Name: 2 Inch PVC Agricultural Pipe
   - Category: pipes
   - Price: ₹250
   - Stock: 200
   - Description: Durable 2-inch PVC pipes for water distribution

## Important API Calls for Testing

### Register User:
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "user@example.com",
  "phone": "+919876543210",
  "password": "password123"
}
```

### Add Product (Admin):
```bash
POST http://localhost:5000/api/products
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "name": "3 HP Electric Motor",
  "description": "Powerful motor for agricultural use",
  "price": 8999,
  "category": "motors",
  "sku": "MOTOR-001",
  "stock": 30,
  "manufacturer": "AgriTech",
  "specifications": {
    "power": "3 HP",
    "voltage": "3 Phase 440V",
    "material": "Cast Iron"
  }
}
```

## Troubleshooting

### Port Already in Use:
- Backend: Change PORT in .env
- Frontend: Kill process or change port in npm start

### MongoDB Connection Error:
- Ensure MongoDB is running
- Check MONGODB_URI in .env

### CORS Error:
- Check FRONTEND_URL in .env matches your frontend URL

### Authentication Issues:
- Clear localStorage: `localStorage.clear()`
- Get new token by logging in again

## Email Configuration (Optional)

To enable email notifications:
1. Get Gmail App Password
2. Update EMAIL_SERVICE, EMAIL_USER, EMAIL_PASS in .env
3. Uncomment email code in controllers

---

**Everything is ready! Start building your business! 🚀**
