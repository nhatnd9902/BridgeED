# BridgeED Backend API

A clean and scalable Node.js backend built with Express.js and MongoDB.

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone and navigate to backend directory**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   ```bash
   cp .env.example .env
   # Edit .env file with your configuration
   ```

4. **Start the server**

   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

## 📁 Project Structure

```
backend/
├── src/
│   ├── controllers/     # Route handlers
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── middlewares/     # Custom middleware
│   ├── config/          # Configuration files
│   ├── utils/           # Utility functions
│   └── validations/     # Input validation
├── tests/               # Test files
├── logs/                # Log files
├── uploads/             # File uploads
├── docs/                # API documentation
├── seeds/               # Database seeds
├── jobs/                # Background jobs
├── server.js            # Entry point
├── .env                 # Environment variables
└── package.json         # Dependencies
```

## 🛠️ Available Scripts

| Script        | Description                           |
| ------------- | ------------------------------------- |
| `npm start`   | Start production server               |
| `npm run dev` | Start development server with nodemon |
| `npm test`    | Run tests (coming soon)               |

## 🔗 API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint  | Description     |
| ------ | --------- | --------------- |
| GET    | `/`       | Welcome message |
| GET    | `/health` | Health check    |
| GET    | `/api/v1` | API v1 info     |

## 🗄️ Database

This project uses MongoDB with Mongoose ODM.

### Local Setup

1. Install MongoDB locally
2. Update `MONGO_URI` in `.env`:
   ```
   MONGO_URI=mongodb://localhost:27017/bridged_db
   ```

### MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create cluster and get connection string
3. Update `MONGO_URI` in `.env`:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/bridged_db
   ```

## 📝 Environment Variables

| Variable      | Description               | Default           |
| ------------- | ------------------------- | ----------------- |
| `NODE_ENV`    | Environment mode          | `development`     |
| `PORT`        | Server port               | `5000`            |
| `MONGO_URI`   | MongoDB connection string | Required          |
| `JWT_SECRET`  | JWT secret key            | Required for auth |
| `API_VERSION` | API version               | `v1`              |

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🚀 Deployment

### Local Development

```bash
npm run dev
```

### Production

```bash
npm start
```

## 📚 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Environment**: dotenv
- **CORS**: cors middleware
- **Development**: nodemon

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email your-email@domain.com or create an issue in the repository.

---

**Happy Coding! 🎉**
