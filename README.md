# LinkedIn Mini - Professional Community Platform

A mini LinkedIn-like community platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

### ✅ User Authentication
- User registration with name, email, password, and bio
- User login with email and password
- JWT-based authentication
- Protected routes

### ✅ Public Post Feed
- Create and display text-only posts
- Home feed showing all posts with author names and timestamps
- Like/unlike posts functionality
- Delete own posts

### ✅ Profile Pages
- View user profiles with name, email, and bio
- Display user's posts on their profile
- Navigate between different user profiles
- Responsive design with LinkedIn-inspired styling

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with LinkedIn-inspired design

## Project Structure

```
linkedin-mini-platform/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Login.js
│   │   │   │   └── Register.js
│   │   │   ├── Feed.js
│   │   │   ├── Profile.js
│   │   │   ├── PostItem.js
│   │   │   ├── Navbar.js
│   │   │   └── LoadingSpinner.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/linkedin-mini
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

3. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000`

### Frontend Setup

1. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the React development server:**
   ```bash
   npm start
   ```
   The frontend will start on `http://localhost:3000`

### Running Both Servers

From the root directory:
```bash
npm install
npm run dev
```

This will start both the backend (port 5000) and frontend (port 3000) servers concurrently.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post (protected)
- `GET /api/posts/:id` - Get post by ID
- `DELETE /api/posts/:id` - Delete post (protected)
- `PUT /api/posts/:id/like` - Like/unlike post (protected)

### Users
- `GET /api/users/:id` - Get user profile
- `GET /api/users/:id/posts` - Get user's posts
- `GET /api/users/:id/profile` - Get user profile with posts

## Features in Detail

### User Authentication
- Secure password hashing with bcryptjs
- JWT token-based authentication
- Form validation for registration and login
- Automatic token refresh and persistence

### Post Management
- Create text-only posts with character limit
- Real-time like/unlike functionality
- Delete own posts with authorization
- Timestamp display with relative time formatting

### Profile System
- View any user's profile
- Display user information (name, email, bio)
- Show user's posts with pagination
- Responsive avatar system with initials

### UI/UX Features
- LinkedIn-inspired design with professional color scheme
- Responsive layout for mobile and desktop
- Loading states and error handling
- Smooth transitions and hover effects
- Clean, modern interface

## Usage

1. **Register/Login:** Create an account or sign in with existing credentials
2. **Create Posts:** Share your thoughts on the home feed
3. **Interact:** Like posts from other users
4. **Explore Profiles:** Click on user names to view their profiles
5. **Manage Content:** Delete your own posts when needed

## Development

### Adding New Features
- Backend: Add new routes in the `routes/` directory
- Frontend: Create new components in `src/components/`
- Styling: Use the existing CSS classes or add new ones in `index.css`

### Database Schema
- **Users:** name, email, password, bio, timestamps
- **Posts:** text, author (ref), likes array, timestamps

## Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to platforms like Heroku, Railway, or Vercel

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy to platforms like Netlify, Vercel, or GitHub Pages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.

---

**Built with ❤️ using the MERN stack**
