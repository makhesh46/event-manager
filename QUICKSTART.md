# Quick Start Guide - Event Management System

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14+) - Check with: `node --version`
- ✅ MongoDB installed or MongoDB Atlas account
- ✅ npm installed - Check with: `npm --version`

## 🚀 Quick Setup (5 Minutes)

### Step 1: Start MongoDB

**Option A - Local MongoDB (Windows):**
```powershell
# Start MongoDB service
net start MongoDB

# Or if MongoDB is not a service, navigate to MongoDB bin folder and run:
mongod
```

**Option B - MongoDB Atlas (Cloud):**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Update `backend/.env` with your connection string

### Step 2: Install Backend Dependencies

```powershell
cd backend
npm install
```

### Step 3: Start Backend Server

```powershell
# Still in backend folder
npm start

# Or for development with auto-restart:
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### Step 4: Install Frontend Dependencies (New Terminal)

```powershell
# Open new terminal/PowerShell window
cd frontend
npm install
```

### Step 5: Start Frontend

```powershell
# Still in frontend folder
npm start
```

Browser should automatically open to `http://localhost:3000`

## ✅ Verify Installation

1. Backend health check: Visit `http://localhost:5000/api/health`
   - Should return: `{"status":"OK","message":"Event Management API is running"}`

2. Frontend: Visit `http://localhost:3000`
   - Should see the Event Management home page

## 🎯 First Steps

### 1. Create Admin Account
1. Click "Sign Up" on homepage
2. Fill in details:
   - Name: Admin User
   - Email: admin@test.com
   - Password: admin123
   - **Account Type: Admin** (Important!)
3. Click "Sign Up"

### 2. Create Your First Event (As Admin)
1. After signup, you'll be redirected to dashboard
2. Click "Admin Panel" in navigation
3. Fill in the "Create New Event" form:
   - Title: "Tech Conference 2024"
   - Category: Conference
   - Description: "Annual tech conference"
   - Location: "Convention Center"
   - Date: Choose future date
   - Time: "10:00"
   - Duration: "8 hours"
   - Max Attendees: 100
   - Price: 50
   - Status: Upcoming
4. Click "Create Event"

### 3. Create Regular User Account
1. Click "Logout"
2. Click "Sign Up"
3. Create account with **Account Type: User**
4. Email: user@test.com, Password: user123

### 4. Book an Event (As User)
1. Click "Events" in navigation
2. Click "View Details" on any event
3. Select number of tickets
4. Click "Book Now"
5. View booking in "My Bookings"

## 🎨 Test All Features

### User Features:
- ✅ Browse events with filters
- ✅ View event details
- ✅ Book events
- ✅ View bookings
- ✅ Cancel bookings
- ✅ Update profile
- ✅ Upload profile picture

### Admin Features:
- ✅ Dashboard with statistics
- ✅ Create events
- ✅ Edit events
- ✅ Delete events
- ✅ Upload event images
- ✅ View all bookings
- ✅ Manage users

## 🐛 Common Issues & Solutions

### Issue: Port 3000 or 5000 already in use
**Solution:**
```powershell
# Kill process on port 3000 (frontend)
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Kill process on port 5000 (backend)
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### Issue: MongoDB connection failed
**Solution:**
- Check if MongoDB service is running: `net start MongoDB`
- Verify connection string in `backend/.env`
- For Atlas: Check IP whitelist (add 0.0.0.0/0 for testing)

### Issue: Cannot upload images
**Solution:**
- Verify `backend/uploads` folder exists
- Check file size (max 5MB)
- Use supported formats: JPG, PNG, GIF

### Issue: Login returns 401 error
**Solution:**
- Check if JWT_SECRET is set in `backend/.env`
- Clear browser localStorage and try again
- Verify backend is running on port 5000

### Issue: CORS errors
**Solution:**
- Ensure backend is running
- Check CORS configuration in `backend/server.js`
- Verify `REACT_APP_API_URL` in `frontend/.env`

## 📱 Access URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health
- **Uploaded Files:** http://localhost:5000/uploads/

## 🔐 Test Accounts

Create these accounts for testing:

**Admin:**
- Email: admin@test.com
- Password: admin123
- Role: Admin

**User:**
- Email: user@test.com
- Password: user123
- Role: User

## 📝 Quick Commands Reference

```powershell
# Backend
cd backend
npm install          # Install dependencies
npm start           # Start server
npm run dev         # Start with nodemon (auto-restart)

# Frontend
cd frontend
npm install          # Install dependencies
npm start           # Start development server
npm run build       # Build for production

# MongoDB (Local)
net start MongoDB    # Start MongoDB service
net stop MongoDB     # Stop MongoDB service
mongod              # Run MongoDB manually

# Check running processes
netstat -ano | findstr :3000   # Check port 3000
netstat -ano | findstr :5000   # Check port 5000
```

## 🎉 Success!

If you can:
1. ✅ Sign up and login
2. ✅ Create events (as admin)
3. ✅ Book events (as user)
4. ✅ View bookings
5. ✅ Update profile

**Congratulations! Your Event Management System is fully operational!** 🚀

## 📚 Next Steps

- Read the main [README.md](README.md) for detailed documentation
- Explore all API endpoints
- Customize the styling
- Add your own features
- Deploy to production

## 💡 Tips

- Use Chrome DevTools to debug API calls
- Check browser console for frontend errors
- Check terminal for backend errors
- MongoDB Compass is great for viewing database
- Postman/Insomnia for testing API endpoints

---

**Need Help?** Check the Troubleshooting section or main README.md for more details.
