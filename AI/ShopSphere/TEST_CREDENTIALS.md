# 🧪 ShopSphere Test Credentials

## 🔐 Authentication Testing

### **Existing Test Users**

#### **Admin User**
- **Email:** `admin@shopsphere.com`
- **Password:** `admin123`
- **Role:** Admin
- **Name:** Admin User

#### **Regular User**
- **Email:** `user@shopsphere.com`
- **Password:** `user123`
- **Role:** User
- **Name:** John Doe

### **Registration Testing**

You can register new users with any email and password (minimum 6 characters). The system will automatically:
- Assign a unique ID
- Set role to 'user'
- Create timestamps
- Generate mock JWT tokens

### **Sample Registration Data**

#### **Test User 1**
- **First Name:** `Jane`
- **Last Name:** `Smith`
- **Email:** `jane.smith@example.com`
- **Password:** `password123`
- **Confirm Password:** `password123`

#### **Test User 2**
- **First Name:** `Mike`
- **Last Name:** `Johnson`
- **Email:** `mike.johnson@example.com`
- **Password:** `testpass456`
- **Confirm Password:** `testpass456`

#### **Test User 3**
- **First Name:** `Sarah`
- **Last Name:** `Wilson`
- **Email:** `sarah.wilson@example.com`
- **Password:** `demo789`
- **Confirm Password:** `demo789`

## 🚀 Quick Testing Guide

### **Login Testing**
1. Go to: http://localhost:3000/login
2. Use any of the existing credentials above
3. Click "Login" button
4. You should be redirected to the profile page

### **Registration Testing**
1. Go to: http://localhost:3000/login
2. Click "Don't have an account? Register here"
3. Fill in the registration form with any valid data
4. Click "Register" button
5. You should be automatically logged in

### **Profile Testing**
1. After login, go to: http://localhost:3000/profile
2. View your profile information
3. Test profile editing at: http://localhost:3000/profile/edit
4. Test settings at: http://localhost:3000/profile/settings

## 🔧 Development Notes

- All authentication is currently **mock-based** for development
- No real API calls are made
- JWT tokens are simulated
- User data is stored in localStorage
- All routes are protected and require authentication

## 🎯 Testing Scenarios

### **Scenario 1: Admin Login**
1. Login with `admin@shopsphere.com` / `admin123`
2. Verify admin role is assigned
3. Test admin-specific features (if any)

### **Scenario 2: User Registration**
1. Register a new user
2. Verify automatic login after registration
3. Test profile access

### **Scenario 3: Profile Management**
1. Login with any user
2. Edit profile information
3. Change settings
4. Verify changes are saved

### **Scenario 4: Authentication Flow**
1. Try to access `/profile` without login (should redirect)
2. Login successfully
3. Access protected routes
4. Logout and verify access is denied

## 🚨 Error Testing

### **Invalid Login**
- **Email:** `wrong@email.com`
- **Password:** `wrongpassword`
- **Expected:** "Invalid credentials" error

### **Registration Errors**
- **Password Mismatch:** Different password and confirm password
- **Short Password:** Password less than 6 characters
- **Expected:** Appropriate error messages

## 📱 Direct Links

- **Login:** http://localhost:3000/login
- **Profile:** http://localhost:3000/profile
- **Profile Edit:** http://localhost:3000/profile/edit
- **Profile Settings:** http://localhost:3000/profile/settings
- **Home:** http://localhost:3000

---

**Happy Testing! 🎉**

