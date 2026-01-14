# GigFlow - Mini Freelance Marketplace Platform

A full-stack freelance marketplace application where clients can post jobs (Gigs) and freelancers can bid for them. Built with React + Node.js + MongoDB, featuring real-time notifications with Socket.io.

## 🌐 Live Demo (Deployed)
🔗 **Demo video (LOOM)**
https://www.loom.com/share/0a7a9a6ed30b4a25b1ee3e9f0e78f335
🔗 **Frontend (Netlify)**  
https://ephemeral-cucurucho-2d5975.netlify.app/

🔗 **Backend API (Render)**  
https://gig-backend-akr6.onrender.com

📦 **GitHub Repository**  
https://github.com/vikas-dev2002/Final_Full_Stack_Assignment

> ⚠️ *Note: Backend is hosted on Render free tier, so the first request may take 10–20 seconds to wake up.*




## Features

✅ **User Authentication** - Secure sign-up/login with JWT & HttpOnly cookies
✅ **Gig Management** - Post, browse, and search job listings
✅ **Bidding System** - Freelancers can submit bids with proposals and pricing
✅ **Hiring Logic** - Clients review bids and hire freelancers with atomic transactions
✅ **Real-time Notifications** - Socket.io integration for instant notifications
✅ **Race Condition Protection** - MongoDB transactions ensure atomic operations
✅ **Responsive Design** - DaisyUI + Tailwind CSS for modern UI
✅ **Smooth Animations** - Framer Motion for engaging interactions

## Tech Stack

### Frontend
- **React 18** with Vite
- **Redux Toolkit** for state management
- **Tailwind CSS + DaisyUI** for styling
- **Framer Motion** for animations
- **Socket.io Client** for real-time features
- **Axios** for API calls
- **React Router** for navigation

### Backend
- **Node.js + Express.js**
- **MongoDB + Mongoose** for data persistence
- **JWT** for authentication
- **Socket.io** for real-time communication
- **bcryptjs** for password hashing
- **MongoDB Transactions** for atomic operations



## Project Structure

```
gigflow/
├── server/                    # Backend
│   ├── models/               # MongoDB schemas
│   │   ├── User.js
│   │   ├── Gig.js
│   │   └── Bid.js
│   ├── routes/               # API routes
│   │   ├── auth.js
│   │   ├── gigs.js
│   │   └── bids.js
│   ├── middleware/           # Auth middleware
│   ├── config/               # Database config
│   ├── server.js             # Entry point
│   └── package.json
│
├── client/                    # Frontend
│   ├── src/
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── PostGig.jsx
│   │   │   ├── GigDetail.jsx
│   │   │   └── AllGigs.jsx
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── BidForm.jsx
│   │   │   ├── BidsList.jsx
│   │   │   └── NotificationCenter.jsx
│   │   ├── redux/            # State management
│   │   │   ├── authSlice.js
│   │   │   ├── notificationSlice.js
│   │   │   └── store.js
│   │   ├── hooks/            # Custom hooks
│   │   │   └── useSocket.js
│   │   ├── api/              # API setup
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
```

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB account
- Git

### Backend Setup

1. **Navigate to server directory**
```bash
cd server
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```bash
cp .env.example .env
```

4. **Update .env with your values**
```
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/gigflow
JWT_SECRET=your_super_secret_jwt_key_here
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

5. **Start the server**
```bash
npm run dev
```

Server will run on `http://localhost:3000`

### Frontend Setup

1. **Navigate to client directory** (in a new terminal)
```bash
cd client
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT token |
| POST | `/api/auth/logout` | Logout |

### Gig Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/gigs` | Get all open gigs with optional search |
| POST | `/api/gigs` | Create new gig (authenticated) |
| GET | `/api/gigs/:id` | Get gig details |
| GET | `/api/gigs/user/my-gigs` | Get user's posted gigs |

### Bidding Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bids` | Submit a bid on a gig |
| GET | `/api/bids/:gigId` | Get all bids for a gig (owner only) |
| PATCH | `/api/bids/:bidId/hire` | Hire a freelancer (atomic transaction) |

## Key Features Explained

### 1. Secure Authentication
- JWT tokens stored in HttpOnly cookies
- Passwords hashed with bcryptjs
- Protected routes with middleware

### 2. Atomic Hiring Logic
Uses MongoDB transactions to prevent race conditions:
```javascript
- Update chosen bid to "hired"
- Reject all other bids for the gig
- Update gig status to "assigned"
All happen atomically - either all succeed or all fail
```

### 3. Real-time Notifications
- Freelancers receive instant notifications when hired
- Uses Socket.io for real-time communication
- No page refresh required

### 4. State Management
- Redux Toolkit for global state
- Auth state persists in localStorage
- Notifications managed in Redux

## Testing the Application

### User Workflows

#### 1. Sign Up & Login
1. Visit `http://localhost:5173`
2. Click "Sign Up" and create account
3. Login with credentials
4. Redirected to dashboard

#### 2. Post a Gig (as Client)
1. Click "Post a Gig" in navbar
2. Fill in title, description, budget
3. Submit and see gig on dashboard

#### 3. Browse & Bid (as Freelancer)
1. Click "Browse Gigs"
2. Search or browse available gigs
3. Click "View Details"
4. Submit bid with proposal and price
5. Receive instant notification when hired!

#### 4. Review & Hire (as Client)
1. Go to dashboard
2. Click on your posted gig
3. View "Bids Received"
4. Click "Hire" on best bidder
5. All other bids automatically rejected
6. Freelancer gets real-time notification

## Bonus Features Implemented

### ✅ Transactional Integrity
- Uses MongoDB Sessions & Transactions
- Prevents race conditions when multiple hires happen simultaneously
- Ensures data consistency

### ✅ Real-time Updates
- Socket.io integration
- Freelancers receive instant notifications
- Uses Redis for session management (optional)

## Deployment

### Deploy Backend (Vercel, Railway, or Heroku)
1. Push code to GitHub
2. Connect repository to deployment platform
3. Set environment variables
4. Deploy!

### Deploy Frontend (Vercel, Netlify)
1. Update `FRONTEND_URL` in backend env
2. Build: `npm run build`
3. Deploy to Vercel or Netlify

## Security Considerations

✅ Password hashing with bcryptjs
✅ JWT with HttpOnly cookies
✅ CORS configured
✅ Input validation
✅ Protected routes
✅ Atomic transactions
✅ SQL injection prevention via Mongoose

## Performance Optimizations

- Text indexing on gig search
- Query population for related data
- Lazy loading for components
- Socket.io room management

### MongoDB Connection Failed
- Verify MONGODB_URI in .env
- Check IP whitelist in MongoDB Atlas

### CORS Errors
- Ensure FRONTEND_URL matches actual frontend URL
- Check credentials: true in axios config

### Socket.io Not Connecting
- Check if backend server is running on port 3000
- Verify socket.io package is installed

**Built with ❤️ for GigFlow Assignment**
