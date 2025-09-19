# CMS Prototype

A comprehensive Content Management System (CMS) prototype built with Node.js, Express, PostgreSQL, and Sequelize. This system supports multi-tenant organizations with role-based access control for managing brands, courses, and content.

## 🏗️ Architecture Overview

The CMS follows a hierarchical structure:
- **Organizations** contain multiple **Brands**
- **Brands** contain multiple **Courses**
- **Courses** contain multiple **Content** items
- **Users** have **Roles** with specific scopes (Organization, Brand, or Global)

## 🎯 Features

### Core Functionality
- ✅ Multi-tenant organization management
- ✅ Brand and course management
- ✅ Content creation and approval workflow
- ✅ User authentication with JWT
- ✅ Role-based access control (RBAC)
- ✅ Course enrollment system

### User Roles & Permissions
- **PRODUCT_ADMIN**: Global access to all organizations and features
- **ORG_ADMIN**: Organization-scoped access to manage brands and users
- **BRAND_ADMIN**: Brand-scoped access to manage courses and content
- **USER**: Basic user with enrollment capabilities

### Content Workflow
1. **Draft** → **Pending** → **Approved** → **Published**
2. Role-based approval process:
   - BRAND_ADMIN: Create and submit content
   - ORG_ADMIN: Approve content
   - PRODUCT_ADMIN: Publish content

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cms-prototype
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DATABASE_URL=postgresql://username:password@localhost:5432/cms_prototype
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRES_IN=1d
   
   # Server Configuration
   PORT=4000
   NODE_ENV=development
   ```

4. **Set up PostgreSQL database**
   ```sql
   CREATE DATABASE cms_prototype;
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Or for production:
   ```bash
   npm start
   ```

6. **Verify installation**
   Visit: `http://localhost:4000/health`

## 📁 Project Structure

```
cms-prototype/
├── src/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── contentController.js  # Content management
│   │   ├── orgController.js      # Organization management
│   │   ├── brandController.js    # Brand management
│   │   ├── courseController.js   # Course management
│   │   └── roleController.js     # Role management
│   ├── middleware/
│   │   └── auth.js              # JWT verification & RBAC
│   ├── models/
│   │   ├── index.js             # Model associations
│   │   ├── user.js              # User model
│   │   ├── role.js              # Role model
│   │   ├── userRole.js          # User-Role junction
│   │   ├── organization.js      # Organization model
│   │   ├── brand.js             # Brand model
│   │   ├── course.js            # Course model
│   │   ├── content.js           # Content model
│   │   └── enrollment.js        # User-Course enrollment
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication endpoints
│   │   ├── orgRoutes.js         # Organization endpoints
│   │   ├── brandRoutes.js       # Brand endpoints
│   │   ├── courseRoutes.js      # Course endpoints
│   │   ├── contentRoutes.js     # Content endpoints
│   │   └── roleRoutes.js        # Role management endpoints
│   ├── seeders/
│   │   └── seed.js              # Database seeding
│   └── index.js                 # Application entry point
├── package.json
├── .env                         # Environment variables (create this)
├── .gitignore
└── README.md
```

## 🔌 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Organization Management

#### Create Organization (PRODUCT_ADMIN)
```http
POST /orgs
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Acme Corporation"
}
```

#### Get All Organizations
```http
GET /orgs
Authorization: Bearer <token>
```

#### Get Single Organization
```http
GET /orgs/:id
Authorization: Bearer <token>
```

### Brand Management

#### Create Brand (ORG_ADMIN)
```http
POST /brands
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Acme Learning",
  "organizationId": "uuid-here"
}
```

#### Get All Brands
```http
GET /brands
Authorization: Bearer <token>
```

### Course Management

#### Create Course (BRAND_ADMIN)
```http
POST /courses
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "JavaScript Fundamentals",
  "description": "Learn the basics of JavaScript",
  "brandId": "uuid-here"
}
```

#### Enroll in Course
```http
POST /courses/:id/enroll
Authorization: Bearer <token>
```

### Content Management

#### Create Content (BRAND_ADMIN)
```http
POST /contents
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Introduction to Variables",
  "body": "Content body here...",
  "courseId": "uuid-here"
}
```

#### Submit for Approval (BRAND_ADMIN)
```http
PUT /contents/:id/submit
Authorization: Bearer <token>
```

#### Approve Content (ORG_ADMIN)
```http
POST /contents/:id/approve
Authorization: Bearer <token>
```

#### Publish Content (PRODUCT_ADMIN)
```http
POST /contents/:id/publish
Authorization: Bearer <token>
```

### Role Management

#### Assign Role (ORG_ADMIN)
```http
POST /roles/assign
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "uuid-here",
  "roleId": "uuid-here",
  "organizationId": "uuid-here", // optional
  "brandId": "uuid-here"         // optional
}
```

## 🔐 Authentication & Authorization

### JWT Token Usage
Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Role-Based Access Control
- Routes are protected by role-based middleware
- Roles can be scoped to organizations or brands
- Higher-level roles inherit permissions from lower levels

## 🗄️ Database Schema

### Key Relationships
- Organizations → Brands (1:many)
- Brands → Courses (1:many)
- Courses → Contents (1:many)
- Users ↔ Roles (many:many with scope)
- Users ↔ Courses (many:many enrollments)

### Content Workflow States
```
draft → pending → approved → published
```

## 🛠️ Development

### Available Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests (not implemented yet)
```

### Environment Variables
| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `JWT_SECRET` | Secret for JWT token signing | Required |
| `JWT_EXPIRES_IN` | JWT token expiration time | `1d` |
| `PORT` | Server port | `4000` |
| `NODE_ENV` | Environment mode | `development` |

## 📝 Usage Examples

### Complete User Journey

1. **Register a new user**
2. **Admin assigns roles** (PRODUCT_ADMIN creates ORG_ADMIN)
3. **Create organization** (PRODUCT_ADMIN)
4. **Create brand** (ORG_ADMIN)
5. **Create course** (BRAND_ADMIN)
6. **Create content** (BRAND_ADMIN)
7. **Submit for approval** (BRAND_ADMIN)
8. **Approve content** (ORG_ADMIN)
9. **Publish content** (PRODUCT_ADMIN)
10. **User enrolls in course**

### Testing with Postman

1. **Health Check**: `GET http://localhost:4000/health`
2. **Register**: `POST http://localhost:4000/auth/register`
3. **Login**: `POST http://localhost:4000/auth/login`
4. **Use the JWT token** from login response in subsequent requests

## 🚀 Deployment

### Production Checklist
- [ ] Set strong `JWT_SECRET`
- [ ] Use production PostgreSQL database
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Set up proper logging
- [ ] Configure database migrations
- [ ] Set up monitoring

### Docker Support (Future Enhancement)
```dockerfile
# Dockerfile example for future implementation
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src ./src
EXPOSE 4000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📋 TODO / Future Enhancements

- [ ] Add comprehensive test suite
- [ ] Implement database migrations
- [ ] Add API rate limiting
- [ ] Implement content versioning
- [ ] Add file upload support
- [ ] Create admin dashboard UI
- [ ] Add email notifications
- [ ] Implement audit logging
- [ ] Add API documentation with Swagger
- [ ] Docker containerization

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error**
```
Error: DB sync error
```
- Verify PostgreSQL is running
- Check DATABASE_URL in .env file
- Ensure database exists

**JWT Token Invalid**
```
Error: Auth failed
```
- Check JWT_SECRET in .env file
- Verify token is included in Authorization header
- Ensure token hasn't expired

**Permission Denied**
```
Error: Insufficient role/scope
```
- Verify user has correct role assigned
- Check role scope (organization/brand)
- Ensure role assignment includes proper organizationId/brandId

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.

## 👥 Authors

- **Your Name** - Initial work

## 🙏 Acknowledgments

- Express.js team for the excellent framework
- Sequelize team for the robust ORM
- JWT.io for authentication standards
- PostgreSQL team for the reliable database

---

**Built with ❤️ using Node.js, Express, PostgreSQL, and Sequelize**
