# Node.js Product CRUD API

A simple and scalable Node.js REST API for managing products with MongoDB integration.

## Features

- ✅ Create, Read, Update, Delete (CRUD) products
- ✅ MongoDB integration with Mongoose
- ✅ Express.js framework
- ✅ Error handling middleware
- ✅ CORS support
- ✅ 404 error responses for missing products
- ✅ Static file serving for frontend

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/node-api.git
   cd node-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env` (or create a new `.env` file)
   - Add your MongoDB connection string:
     ```
     MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0
     PORT=3000
     NODE_ENV=development
     ```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Products

- **Get all products**
  ```
  GET /api/products
  ```

- **Get single product**
  ```
  GET /api/products/:id
  ```

- **Create product**
  ```
  POST /api/products
  Body: { "name": "Product Name", "quantity": 10, "price": 19.99, "image": "url" }
  ```

- **Update product**
  ```
  PUT /api/products/:id
  Body: { "name": "Updated Name", "quantity": 5, "price": 24.99 }
  ```

- **Delete product**
  ```
  DELETE /api/products/:id
  ```

## Project Structure

```
.
├── controllers/          # API business logic
├── models/              # MongoDB Mongoose schemas
├── routes/              # API route definitions
├── middleware/          # Custom middleware (error handling)
├── public/              # Static files (HTML, CSS, JS)
├── server.js            # Main server entry point
├── package.json         # Dependencies
└── .env                 # Environment variables (not tracked)
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `404`: Product not found
- `500`: Server error

## Technologies Used

- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **CORS**: Cross-Origin Resource Sharing
- **nodemon**: Auto-reload development server

## Contributing

Feel free to fork and submit pull requests.

## License

ISC
