# Digital Document Approval System (DDAS)

A comprehensive digital document approval system with e-signatures, download tracking, and role-based access control.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure login/registration with JWT tokens
- **Role-Based Access**: Student, Faculty, and Admin roles
- **Document Management**: Upload, track, and manage documents
- **Approval Workflow**: Faculty can approve/reject student submissions
- **E-Signatures**: Faculty can upload or draw digital signatures
- **Download Tracking**: Monitor document downloads with timestamps
- **Real-time Updates**: Live status updates and notifications

### Technical Features
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB + Mongoose
- **Authentication**: JWT + bcryptjs
- **File Upload**: Multer with validation
- **UI Components**: shadcn/ui components
- **State Management**: React Context API + TanStack Query

## 📁 Project Structure

```
digital-document-approval-system/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── lib/            # Library utilities
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── backend/                # Node.js backend application
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── uploads/            # File upload directory
│   └── package.json        # Backend dependencies
└── package.json            # Root package.json for managing both
```

## 🛠️ Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Quick Start

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd digital-document-approval-system
   npm run install:all
   ```

2. **Set up environment variables:**
   ```bash
   # Copy backend environment template
   cp backend/env.example backend/.env
   
   # Edit backend/.env with your configuration
   # Required: MONGODB_URI, JWT_SECRET, PORT
   ```

3. **Set up backend:**
   ```bash
   npm run setup
   ```

4. **Start both frontend and backend:**
   ```bash
   npm run dev
   ```

### Individual Commands

**Frontend only:**
```bash
npm run frontend:dev      # Start frontend development server
npm run frontend:build    # Build frontend for production
npm run frontend:install  # Install frontend dependencies
```

**Backend only:**
```bash
npm run backend:dev       # Start backend development server
npm run backend:start     # Start backend production server
npm run backend:install   # Install backend dependencies
npm run backend:setup     # Set up backend (creates .env and uploads dir)
```

## 🔧 Configuration

### Backend Environment Variables
Create `backend/.env` with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ddas
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend Configuration
The frontend automatically connects to the backend API. Update `frontend/src/services/api.ts` if your backend runs on a different port.

## 🚀 Usage

### Accessing the Application
- **Frontend**: http://localhost:3000 (or dynamically assigned port)
- **Backend API**: http://localhost:5000
- **API Documentation**: Available at http://localhost:5000/api/docs

### Test Users
The system includes pre-configured test users:

**Student:**
- Email: student@test.com
- Password: password123

**Faculty:**
- Email: faculty@test.com
- Password: password123

**Admin:**
- Email: admin@test.com
- Password: password123

### User Roles and Permissions

#### Student
- Submit document requests
- Track request status
- Download approved documents
- View download history

#### Faculty
- Review and approve/reject student requests
- Upload or draw digital signatures
- Generate signed documents
- View approval statistics

#### Admin
- Manage all users and documents
- View system analytics
- Monitor download tracking
- System configuration

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Documents
- `POST /api/documents` - Submit document request
- `GET /api/documents` - Get documents (filtered by role)
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document

### Approvals
- `POST /api/approvals/:id/approve` - Approve document
- `POST /api/approvals/:id/reject` - Reject document
- `GET /api/approvals` - Get approval requests

### Signatures
- `POST /api/signatures/upload` - Upload signature
- `POST /api/signatures/draw` - Draw signature
- `GET /api/signatures` - Get user signature
- `DELETE /api/signatures` - Remove signature

### Analytics
- `GET /api/analytics/overview` - System overview
- `GET /api/analytics/downloads` - Download statistics
- `GET /api/analytics/users` - User statistics

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for password security
- **CORS Protection**: Configured for frontend-backend communication
- **Rate Limiting**: Prevents abuse and DDoS attacks
- **Input Validation**: Express-validator for data sanitization
- **File Upload Security**: Multer with file type and size validation
- **Helmet**: Security headers middleware

## 🎨 UI Components

The frontend uses shadcn/ui components for a consistent and modern design:

- **Button**: Primary, secondary, and variant buttons
- **Card**: Content containers with shadows
- **Input**: Form inputs with validation states
- **Label**: Form labels with accessibility
- **Textarea**: Multi-line text inputs
- **Badge**: Status indicators and tags
- **Select**: Dropdown selections
- **Dialog**: Modal dialogs
- **Tabs**: Tabbed interfaces
- **Toast**: Notification system
- **Tooltip**: Hover information

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📦 Deployment

### Frontend Deployment
```bash
npm run frontend:build
# Deploy the dist/ folder to your hosting service
```

### Backend Deployment
```bash
cd backend
npm start
# Use PM2 or similar for production process management
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running locally
- Check your `MONGODB_URI` in `.env`
- Verify network connectivity

**Frontend Can't Connect to Backend:**
- Check if backend is running on port 5000
- Verify CORS configuration in backend
- Check browser console for errors

**File Upload Issues:**
- Ensure `uploads/` directory exists
- Check file size limits
- Verify file type restrictions

**Authentication Issues:**
- Clear browser localStorage
- Check JWT token expiration
- Verify user credentials

For more help, check the individual README files in `frontend/` and `backend/` directories.
