# Event Management System - MERN Stack

A comprehensive full-stack web application for managing events and bookings. Built with MongoDB, Express.js, React.js, and Node.js (MERN Stack).

## 🚀 Features

### Core Functionality
- **Authentication System**: JWT-based authentication with password hashing (bcrypt)
- **Role-Based Access Control**: User and Admin roles with different permissions
- **Event Management**: Full CRUD operations for events (Admin only)
- **Booking System**: Users can book events, view bookings, and cancel bookings
- **Profile Management**: Users can edit profile, upload profile pictures, and view activity history
- **Admin Dashboard**: Statistics overview, manage events, bookings, and users

### User Features
- Browse and search events
- Filter events by category and status
- View detailed event information
- Book events with multiple tickets
- View booking history
- Cancel bookings
- Update profile information
- Upload profile picture

### Admin Features
- Dashboard with statistics and analytics
- Create, edit, and delete events
- Upload event images
- View all bookings
- Manage users
- Track event attendance

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Context API** - State management
- **Axios** - HTTP client
- **CSS3** - Styling

## 📁 Project Structure

```
event-management-mern/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── eventController.js
│   │   │   ├── bookingController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── upload.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Event.js
│   │   │   └── Booking.js
│   │   └── routes/
│   │       ├── authRoutes.js
│   │       ├── eventRoutes.js
│   │       ├── bookingRoutes.js
│   │       └── userRoutes.js
│   ├── uploads/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Navbar.css
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.js/css
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── Auth.css
    │   │   ├── Events.js/css
    │   │   ├── EventDetail.js/css
    │   │   ├── Dashboard.js/css
    │   │   ├── MyBookings.js/css
    │   │   ├── Profile.js/css
    │   │   └── Admin.js/css
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── .env
    ├── .gitignore
    └── package.json
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

#### 1. Clone the repository or navigate to the project folder

```bash
cd event-management-mern
```

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (already created, but verify/update values)
# Update the following in .env:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/event_management
# JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
# JWT_EXPIRE=7d
# NODE_ENV=development

# Create uploads folder
mkdir uploads
```

#### 3. Database Setup

Make sure MongoDB is running:

**Windows (if using local MongoDB):**
```powershell
# Start MongoDB service
net start MongoDB
```

**Or use MongoDB Atlas:**
- Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Get your connection string
- Update `MONGODB_URI` in `.env`

#### 4. Start Backend Server

```bash
# From backend folder
npm start

# For development with auto-restart
npm run dev
```

Backend will run on `http://localhost:5000`

#### 5. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start React development server
npm start
```

Frontend will run on `http://localhost:3000`

## 👤 Default Users

You can create users by signing up through the application.

**To create an admin user:**
- Sign up with role set to "admin" in the signup form

**First Admin User (Manual Creation):**
You can also create an admin user directly in MongoDB:

```javascript
// In MongoDB shell or Compass
use event_management;

db.users.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  password: "$2a$10$xyz...", // Use bcrypt to hash your password
  role: "admin",
  isActive: true,
  createdAt: new Date()
});
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Admin)
- `PUT /api/events/:id` - Update event (Admin)
- `DELETE /api/events/:id` - Delete event (Admin)
- `GET /api/events/stats/overview` - Get event statistics (Admin)

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings/my-bookings` - Get user bookings (Protected)
- `GET /api/bookings` - Get all bookings (Admin)
- `GET /api/bookings/:id` - Get single booking (Protected)
- `PUT /api/bookings/:id/cancel` - Cancel booking (Protected)
- `DELETE /api/bookings/:id` - Delete booking (Admin)

### Users
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update profile (Protected)
- `GET /api/users/activity` - Get activity history (Protected)
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user (Admin)
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes with middleware
- Role-based access control
- Input validation
- File upload restrictions (images only, 5MB max)
- CORS protection

## 📸 File Upload

- Profile pictures and event images are stored in `backend/uploads/`
- Accepted formats: JPEG, JPG, PNG, GIF
- Maximum file size: 5MB
- Files are served statically at `/uploads/filename`

## 🎨 Frontend Routes

- `/` - Home page
- `/login` - Login page
- `/signup` - Signup page
- `/events` - Browse events
- `/events/:id` - Event details
- `/dashboard` - User dashboard (Protected)
- `/my-bookings` - User bookings (Protected)
- `/profile` - User profile (Protected)
- `/admin` - Admin panel (Protected, Admin only)

## 🧪 Testing the Application

### Test User Flow:
1. Sign up as a regular user
2. Browse events
3. Book an event
4. View your bookings
5. Update your profile
6. Cancel a booking

### Test Admin Flow:
1. Sign up as an admin
2. Access admin panel
3. Create new events
4. Upload event images
5. View all bookings
6. Manage users
7. View statistics

## 🚀 Deployment

### Backend Deployment (e.g., Heroku, Railway, Render)

1. Set environment variables on hosting platform
2. Update MONGODB_URI to production database
3. Update JWT_SECRET to a secure random string
4. Set NODE_ENV to 'production'

### Frontend Deployment (e.g., Netlify, Vercel)

1. Update REACT_APP_API_URL to production backend URL
2. Build the project: `npm run build`
3. Deploy the `build` folder

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access if using MongoDB Atlas

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Set PORT environment variable or kill process using port 3000

### CORS Errors
- Ensure backend CORS is configured properly
- Check API URL in frontend .env

### File Upload Issues
- Ensure uploads folder exists in backend
- Check file size and format restrictions
- Verify multer configuration

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event_management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔮 Future Enhancements

- Payment integration (Stripe/PayPal)
- Email notifications
- Event search with advanced filters
- Event ratings and reviews
- Social media integration
- Event reminders
- QR code tickets
- Real-time updates with WebSockets
- Mobile responsive improvements
- PWA features
- Analytics dashboard
- Export booking reports

## 📄 License

This project is created for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built as a comprehensive MERN stack demonstration project.

---

**Note:** Remember to change default JWT_SECRET and other sensitive information before deploying to production!
