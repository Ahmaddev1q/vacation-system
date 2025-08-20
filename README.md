# Holy Land Heritage - Vacation Management System

## 🏛️ Project Overview

**Holy Land Heritage** is a comprehensive vacation management system designed specifically for managing sacred destinations and pilgrimage experiences in the Holy Land. This full-stack application provides a modern, user-friendly interface for both administrators and regular users to manage and explore religious tourism experiences.

## ✨ Features

### 🎯 Core Features
- **Sacred Destination Management**: Complete CRUD operations for holy sites and pilgrimage destinations
- **User Authentication**: Secure JWT-based authentication system
- **Role-Based Access Control**: Separate interfaces for administrators and regular users
- **Image Management**: Upload and manage destination images with automatic file handling
- **Follow System**: Users can follow destinations they're interested in
- **Responsive Design**: Modern, mobile-friendly interface with Material-UI components
- **Real-time Updates**: Dynamic content updates without page refresh

### 👨‍💼 Admin Features
- **Dashboard Management**: Comprehensive admin dashboard with statistics
- **Vacation CRUD**: Add, edit, delete, and manage all vacation destinations
- **Image Upload**: Drag-and-drop image upload with preview
- **User Management**: View and manage user accounts
- **Reports Generation**: Generate detailed reports and analytics

### 👤 User Features
- **Browse Destinations**: Explore all available holy land destinations
- **Follow Destinations**: Follow destinations to track updates
- **Search & Filter**: Advanced filtering and search capabilities
- **Responsive Viewing**: Optimized viewing experience on all devices

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for modern UI components
- **Vite** for fast development and building
- **React Router** for navigation
- **Axios** for API communication
- **Context API** for state management

### Backend
- **Node.js** with Express.js
- **MySQL** database
- **JWT** for authentication
- **Multer** for file uploads
- **bcrypt** for password hashing
- **CORS** enabled for cross-origin requests

### Database
- **MySQL** with structured schema
- **Users table**: User management and authentication
- **Vacations table**: Destination and vacation data
- **Followers table**: User-following relationships

## 📁 Project Structure

```
VacationsSystem/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers-layer/
│   │   ├── users-controller.js   # User management endpoints
│   │   ├── vacations-controller.js # Vacation CRUD endpoints
│   │   ├── followers-controller.js # Follow system endpoints
│   │   └── reports-controller.js # Reports generation
│   ├── dal-layer/
│   │   ├── followers-dal.js      # Follow data access
│   │   └── vacations-dal.js      # Vacation data access
│   ├── logic-layer/
│   │   ├── users-logic.js        # User business logic
│   │   ├── vacations-logic.js    # Vacation business logic
│   │   ├── followers-logic.js    # Follow business logic
│   │   └── reports-logic.js      # Reports business logic
│   ├── middleware/
│   │   ├── auth-middleware.js    # JWT authentication
│   │   ├── adminOnly-middleware.js # Admin access control
│   │   └── upload-middleware.js  # File upload handling
│   ├── uploads/
│   │   └── images/               # Uploaded destination images
│   ├── app.js                    # Main server file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MainMenu.tsx      # Navigation component
│   │   │   ├── Footer.tsx        # Footer component
│   │   │   └── VacationFormDialog.tsx # Vacation form modal
│   │   ├── context/
│   │   │   └── AuthContext.tsx   # Authentication context
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx     # User login
│   │   │   ├── RegisterPage.tsx  # User registration
│   │   │   ├── AdminDashboard.tsx # Admin management interface
│   │   │   ├── VacationsPage.tsx # User vacation browsing
│   │   │   └── ReportsPage.tsx   # Admin reports
│   │   ├── services/
│   │   │   ├── usersService.ts   # User API services
│   │   │   ├── vacationsService.ts # Vacation API services
│   │   │   └── types.ts          # TypeScript type definitions
│   │   ├── App.tsx               # Main application component
│   │   └── main.tsx              # Application entry point
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher)
- **MySQL** (v8.0 or higher)
- **npm** or **yarn** package manager

### 1. Clone the Repository
```bash
git clone <repository-url>
cd VacationsSystem
```

### 2. Database Setup
1. Create a MySQL database named `vacations_db`
2. Import the database schema (contact developer for schema file)
3. Configure database connection in `backend/.env`

### 3. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in the backend directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=vacations_db
JWT_SECRET=super_secret_key
PORT=4000
```

### 4. Frontend Setup
```bash
cd frontend
npm install
```

### 5. Start the Application

#### Start Backend Server
```bash
cd backend
npm start
# or for development
npm run dev
```

#### Start Frontend Development Server
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:4000

## 🔐 Default Admin Account

For testing purposes, use the following admin credentials:
- **Email**: admin@test.com
- **Password**: 123456

## 📱 Usage Guide

### For Administrators
1. **Login** with admin credentials
2. **Access Dashboard** to view statistics and manage destinations
3. **Add New Destinations** with images and detailed information
4. **Edit Existing Destinations** to update information
5. **Delete Destinations** when needed
6. **Generate Reports** for analytics and insights

### For Regular Users
1. **Register** a new account or **Login** with existing credentials
2. **Browse Destinations** in the main vacations page
3. **Follow Destinations** you're interested in
4. **Search and Filter** destinations by various criteria
5. **View Destination Details** with full information and images

## 🔧 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### Vacations (Protected)
- `GET /api/vacations` - Get all vacations with pagination
- `POST /api/vacations` - Add new vacation (Admin only)
- `PUT /api/vacations/:id` - Update vacation (Admin only)
- `DELETE /api/vacations/:id` - Delete vacation (Admin only)

### Followers (Protected)
- `POST /api/followers/:vacationId` - Follow a vacation
- `DELETE /api/followers/:vacationId` - Unfollow a vacation
- `GET /api/followers/my` - Get user's followed vacations

### Reports (Admin only)
- `GET /api/reports/vacations` - Get vacation statistics
- `GET /api/reports/followers` - Get follower statistics

## 🎨 Design Features

### Visual Design
- **Golden Theme**: Elegant gold color scheme representing the Holy Land
- **Sacred Icons**: Mosque and religious symbols throughout the interface
- **Gradient Backgrounds**: Beautiful gradient effects for visual appeal
- **Responsive Layout**: Optimized for all screen sizes

### User Experience
- **Intuitive Navigation**: Easy-to-use menu and navigation
- **Loading States**: Smooth loading animations and feedback
- **Error Handling**: Comprehensive error messages and validation
- **Form Validation**: Real-time form validation with helpful messages

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt encryption for user passwords
- **Role-Based Access**: Admin-only endpoints protection
- **Input Validation**: Server-side validation for all inputs
- **CORS Configuration**: Proper cross-origin request handling
- **File Upload Security**: Secure image upload with validation

## 🧪 Testing

The project includes comprehensive testing utilities:
- **Database Tests**: Connection and schema validation
- **API Tests**: Endpoint functionality testing
- **Vacation Operations**: CRUD operation testing

Run tests using:
```bash
cd backend
node test-db-detailed.js
node test-api.js
```

## 📊 Performance Features

- **Image Optimization**: Automatic image processing and storage
- **Database Indexing**: Optimized database queries
- **Caching**: Efficient data caching strategies
- **Lazy Loading**: Component and image lazy loading
- **Code Splitting**: Optimized bundle sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

**Developed by: Ahmad Abu Sneineh**

### Contact Information
- **Email**: Ahmadtg90@gmail.com
- **GitHub**: [https://github.com/Ahmaddev1q]
- **LinkedIn**: [https://www.linkedin.com/in/ahmad-abu-snaineh-476439341/]

## 🙏 Acknowledgments

- **Material-UI** for the beautiful component library
- **React Team** for the amazing framework
- **Node.js Community** for the robust backend platform
- **MySQL** for the reliable database system

## 📈 Future Enhancements

- [ ] **Multi-language Support**: Arabic and Hebrew language options
- [ ] **Advanced Analytics**: Detailed reporting and insights
- [ ] **Mobile App**: Native mobile application
- [ ] **Payment Integration**: Booking and payment processing
- [ ] **Real-time Chat**: Customer support chat system
- [ ] **Email Notifications**: Automated email notifications
- [ ] **Social Media Integration**: Social sharing features
- [ ] **Virtual Tours**: 360-degree destination views

---

**Holy Land Heritage** - Connecting people with sacred destinations through modern technology. 🏛️✨ 