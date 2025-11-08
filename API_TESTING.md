# API Testing Guide

## Using PowerShell/Command Line

### Test Backend Health Check

```powershell
# Make sure backend is running first (npm start in backend folder)
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status":"OK","message":"Event Management API is running"}
```

## Using Browser

Simply visit: `http://localhost:5000/api/health`

## Test Authentication

### 1. Sign Up (Create User)

```powershell
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "password123"
    role = "user"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/signup" -Method Post -Body $body -ContentType "application/json"
```

### 2. Login

```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $body -ContentType "application/json"

# Save token for later use
$token = $response.token
Write-Host "Token: $token"
```

### 3. Get Current User

```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/me" -Method Get -Headers $headers
```

## Test Events

### Get All Events (Public)

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/events" -Method Get
```

### Create Event (Admin Only)

First, create an admin user, login to get token, then:

```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

$body = @{
    title = "Tech Conference 2024"
    description = "Annual technology conference"
    category = "Conference"
    location = "Convention Center"
    date = "2024-12-15"
    time = "10:00"
    maxAttendees = 100
    price = 50
    status = "upcoming"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/events" -Method Post -Body $body -Headers $headers -ContentType "application/json"
```

## Complete Test Workflow

1. **Start MongoDB** (if local)
   ```powershell
   net start MongoDB
   ```

2. **Start Backend**
   ```powershell
   cd backend
   npm start
   ```

3. **Start Frontend** (new terminal)
   ```powershell
   cd frontend
   npm start
   ```

4. **Test in Browser**
   - Open http://localhost:3000
   - Sign up as admin
   - Create events
   - Sign up as user (different browser/incognito)
   - Book events
   - Test all features

## Automated Testing Script

Save this as `test-api.ps1`:

```powershell
# Test Event Management API

Write-Host "Testing Event Management API..." -ForegroundColor Green

# 1. Health Check
Write-Host "`n1. Testing Health Check..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/api/health"
    Write-Host "✓ Health Check: $($health.message)" -ForegroundColor Green
} catch {
    Write-Host "✗ Health Check Failed: $_" -ForegroundColor Red
    exit
}

# 2. Create Admin User
Write-Host "`n2. Creating Admin User..." -ForegroundColor Yellow
$adminBody = @{
    name = "Admin Test"
    email = "admin@test.com"
    password = "admin123"
    role = "admin"
} | ConvertTo-Json

try {
    $adminSignup = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/signup" -Method Post -Body $adminBody -ContentType "application/json"
    Write-Host "✓ Admin created: $($adminSignup.user.email)" -ForegroundColor Green
    $adminToken = $adminSignup.token
} catch {
    Write-Host "✗ Admin creation failed (may already exist): $_" -ForegroundColor Yellow
    
    # Try login instead
    $loginBody = @{
        email = "admin@test.com"
        password = "admin123"
    } | ConvertTo-Json
    
    $adminLogin = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
    $adminToken = $adminLogin.token
    Write-Host "✓ Admin logged in" -ForegroundColor Green
}

# 3. Create Event
Write-Host "`n3. Creating Event..." -ForegroundColor Yellow
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

$eventBody = @{
    title = "Test Conference 2024"
    description = "A test conference"
    category = "Conference"
    location = "Test Center"
    date = "2024-12-31"
    time = "10:00"
    duration = "4 hours"
    maxAttendees = 50
    price = 25
    status = "upcoming"
} | ConvertTo-Json

try {
    $event = Invoke-RestMethod -Uri "http://localhost:5000/api/events" -Method Post -Body $eventBody -Headers $headers -ContentType "application/json"
    Write-Host "✓ Event created: $($event.event.title)" -ForegroundColor Green
    $eventId = $event.event._id
} catch {
    Write-Host "✗ Event creation failed: $_" -ForegroundColor Red
}

# 4. Get All Events
Write-Host "`n4. Getting All Events..." -ForegroundColor Yellow
try {
    $events = Invoke-RestMethod -Uri "http://localhost:5000/api/events"
    Write-Host "✓ Found $($events.count) events" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to get events: $_" -ForegroundColor Red
}

# 5. Create Regular User
Write-Host "`n5. Creating Regular User..." -ForegroundColor Yellow
$userBody = @{
    name = "Test User"
    email = "user@test.com"
    password = "user123"
    role = "user"
} | ConvertTo-Json

try {
    $userSignup = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/signup" -Method Post -Body $userBody -ContentType "application/json"
    Write-Host "✓ User created: $($userSignup.user.email)" -ForegroundColor Green
    $userToken = $userSignup.token
} catch {
    Write-Host "✗ User creation failed (may already exist): $_" -ForegroundColor Yellow
    
    $loginBody = @{
        email = "user@test.com"
        password = "user123"
    } | ConvertTo-Json
    
    $userLogin = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
    $userToken = $userLogin.token
    Write-Host "✓ User logged in" -ForegroundColor Green
}

Write-Host "`n✓ API Testing Complete!" -ForegroundColor Green
Write-Host "`nAdmin Token: $adminToken"
Write-Host "User Token: $userToken"
Write-Host "`nYou can now test the frontend at http://localhost:3000" -ForegroundColor Cyan
```

Run with:
```powershell
.\test-api.ps1
```
