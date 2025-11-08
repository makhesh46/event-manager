# 🎉 Event Management System - Complete Setup Guide

## 📋 Project Overview
A full-stack MERN (MongoDB, Express, React, Node.js) event management application with authentication, booking system, and admin panel.

## ✨ Features
- 🔐 JWT Authentication (Login/Signup)
- 🎫 Event Browsing & Booking
- 👤 User Dashboard & Profile Management
- 📊 Admin Panel with Full CRUD Operations
- 🖼️ Image Upload for Events & Profiles
- 📱 Responsive Modern UI/UX
- 🎨 Professional Design with Gradients & Animations
- 🔔 Real-time Seat Availability Tracking

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt for Password Hashing
- Multer for File Uploads
- CORS enabled

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Context API for State Management
- Modern CSS3 with Custom Properties

## 📦 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** (optional, for version control)

## 🚀 Installation Steps

### 1. Extract the Project
```bash
# Extract the zip file to your desired location
# Navigate to the project folder
cd event-management-mern
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the contents below into backend/.env file
```

**Backend .env Configuration:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
NODE_ENV=development
```

### 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
# Copy the contents below into frontend/.env file
```

**Frontend .env Configuration:**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

**Windows:**
```bash
# Open Command Prompt as Administrator
net start MongoDB

# OR if MongoDB is not installed as service
mongod
```

**Mac/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod

# OR
sudo service mongod start

# OR run directly
mongod
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
✅ Backend should start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
✅ Frontend should open automatically at `http://localhost:3000`

## 👥 Default User Accounts

### Admin Account
- **Email:** admin@example.com
- **Password:** admin123
- **Role:** Admin (Access to Admin Panel)

### Regular User
- **Email:** user@example.com
- **Password:** user123
- **Role:** User (Can book events)

*Note: You can create new accounts via the Signup page*

## 📁 Project Structure

```
event-management-mern/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js   # Authentication logic
│   │   │   ├── eventController.js  # Event CRUD operations
│   │   │   ├── bookingController.js # Booking management
│   │   │   └── userController.js   # User/Profile management
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT verification
│   │   │   └── upload.js          # File upload config
│   │   ├── models/
│   │   │   ├── User.js            # User schema
│   │   │   ├── Event.js           # Event schema
│   │   │   └── Booking.js         # Booking schema
│   │   └── routes/
│   │       ├── authRoutes.js      # Auth endpoints
│   │       ├── eventRoutes.js     # Event endpoints
│   │       ├── bookingRoutes.js   # Booking endpoints
│   │       └── userRoutes.js      # User endpoints
│   ├── uploads/                   # Uploaded images storage
│   ├── .env                       # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js                  # Express server entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js          # Navigation component
│   │   │   ├── Navbar.css
│   │   │   └── PrivateRoute.js    # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.js     # Global auth state
│   │   ├── pages/
│   │   │   ├── Home.js            # Landing page
│   │   │   ├── Login.js           # Login page
│   │   │   ├── Signup.js          # Signup page
│   │   │   ├── Events.js          # Events listing
│   │   │   ├── EventDetail.js     # Event details & booking
│   │   │   ├── Dashboard.js       # User dashboard
│   │   │   ├── MyBookings.js      # User bookings
│   │   │   ├── Profile.js         # User profile
│   │   │   ├── Admin.js           # Admin panel
│   │   │   └── [CSS files]
│   │   ├── utils/
│   │   │   └── api.js             # Axios configuration
│   │   ├── App.js                 # Main app component
│   │   ├── index.js               # React entry point
│   │   └── index.css              # Global styles
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
├── README.md                      # Main documentation
├── SETUP_GUIDE.md                 # This file
├── API_TESTING.md                 # API testing guide
└── QUICKSTART.md                  # Quick reference
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Events
- `GET /api/events` - Get all events (with filters)
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Admin only)
- `PUT /api/events/:id` - Update event (Admin only)
- `DELETE /api/events/:id` - Delete event (Admin only)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile

## 🎨 UI Features

### Modern Design Elements
- Gradient backgrounds and buttons
- Smooth animations and transitions
- Hover effects on cards
- Responsive design for all devices
- Custom scrollbar
- Professional color palette
- Shadow system for depth
- Loading skeletons
- Form validation with visual feedback

### Pages
1. **Home** - Hero section with features
2. **Events** - Browse and filter events
3. **Event Detail** - View details and book tickets
4. **Dashboard** - User statistics and recent events
5. **My Bookings** - View and manage bookings
6. **Profile** - Update user information
7. **Admin Panel** - Manage events, bookings, and users

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running
```bash
# Windows (as Administrator)
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** 
1. Kill the process using the port
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```
2. Or change the port in `backend/.env`

### CORS Errors
**Solution:** Ensure backend CORS is configured correctly in `server.js`

### Image Upload Not Working
**Solution:** 
1. Check if `backend/uploads` folder exists
2. Verify file size limit (default: 5MB)
3. Check file type (only images allowed)

### Frontend Not Loading
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

## 📚 Additional Resources

- **MongoDB Documentation:** https://docs.mongodb.com/
- **Express.js Guide:** https://expressjs.com/
- **React Documentation:** https://react.dev/
- **JWT Guide:** https://jwt.io/

## 🤝 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check `.env` file configuration
5. Review the troubleshooting section above

## 📝 Notes for Development

### Creating Test Data
1. Login as admin (admin@example.com / admin123)
2. Navigate to Admin Panel
3. Create sample events
4. Test booking functionality with regular user

### Adding More Features
- Payment integration
- Email notifications
- Event categories management
- Social media sharing
- Event reviews and ratings

## 🎯 Testing Checklist

- [ ] Backend server starts without errors
- [ ] Frontend builds and runs successfully
- [ ] Can create new user account
- [ ] Can login with existing account
- [ ] Can view events list
- [ ] Can view event details
- [ ] Can book event tickets
- [ ] Can view bookings
- [ ] Can update profile
- [ ] Admin can access admin panel
- [ ] Admin can create/edit/delete events

## 📦 Deployment Tips

### For Production:
1. Change JWT_SECRET to a strong random string
2. Use MongoDB Atlas for cloud database
3. Set NODE_ENV=production
4. Enable HTTPS
5. Configure proper CORS origins
6. Use environment variables for sensitive data
7. Implement rate limiting
8. Add logging system
9. Set up backup strategy

---

**Happy Coding! 🚀**

For questions or support, refer to the documentation or create an issue in the project repository.
