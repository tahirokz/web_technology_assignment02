# Bookstore Management API - Complete Setup Guide

## Assignment Overview
This project implements a complete REST API for managing an online bookstore with all required features for the assignment.

## Project Structure
```
bookstore-api/
├── api/
│   ├── server.js                 # Main Express server
│   ├── models/
│   │   └── Book.js               # MongoDB Book schema
│   ├── routes/
│   │   └── books.js              # All CRUD endpoints
│   └── middleware/
│       └── errorHandler.js        # Error handling & logging
├── app/
│   ├── page.tsx                  # Frontend book viewer
│   ├── layout.tsx
│   └── globals.css
├── package.json                   # Dependencies
├── .env.local                      # Environment variables
└── tsconfig.json
```

## Quick Start

### 1. Setup MongoDB
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free account and cluster
- Get your connection string (mongodb+srv://...)
- Update `.env.local` with your connection string

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Backend API
```bash
npm run api-dev
```
You should see: `Server is running on http://localhost:5000`

### 4. Start the Frontend (in another terminal)
```bash
npm run dev
```
Frontend runs on http://localhost:3000

## API Endpoints

### GET All Books
```
GET http://localhost:5000/api/books?page=1&limit=10&author=Fitzgerald&genre=Fiction
```
**Response:**
```json
{
  "success": true,
  "count": 10,
  "total": 45,
  "page": 1,
  "pages": 5,
  "data": [...]
}
```

### GET Single Book
```
GET http://localhost:5000/api/books/64a1b2c3d4e5f6g7h8i9j0k1
```

### POST Create Book
```
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Fiction",
  "price": 15.99,
  "publishedDate": "1925-04-10",
  "inStock": true
}
```

### PUT Update Book
```
PUT http://localhost:5000/api/books/64a1b2c3d4e5f6g7h8i9j0k1
Content-Type: application/json

{
  "price": 12.99,
  "inStock": false
}
```

### DELETE Book
```
DELETE http://localhost:5000/api/books/64a1b2c3d4e5f6g7h8i9j0k1
```

## Testing with Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create requests for each endpoint
3. Test with sample data
4. Export collection for submission

## Features Implemented

✅ **All 5 CRUD Endpoints** - GET, POST, PUT, DELETE fully functional
✅ **Search & Filter** - Search by author and genre with regex support
✅ **Pagination** - Page and limit parameters for large datasets
✅ **Validation** - Input validation and error messages
✅ **Error Handling** - Global error handler with proper HTTP status codes
✅ **Logging** - Request logging middleware for debugging
✅ **CORS** - Enabled for frontend communication
✅ **MongoDB** - Schema-based data persistence

## Status Codes

- **200** - Successful GET/PUT/DELETE
- **201** - Successful POST (resource created)
- **400** - Bad request (validation error)
- **404** - Resource not found
- **500** - Server error

## Environment Variables

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookstore
NEXT_PUBLIC_API_URL=http://localhost:5000
PORT=5000
NODE_ENV=development
```

## Troubleshooting

**MongoDB Connection Error**
- Check your connection string in `.env.local`
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify username and password are correct

**CORS Error**
- Make sure API is running on port 5000
- CORS is enabled in server.js

**Port Already in Use**
- Change PORT in .env.local
- Or kill process: `lsof -i :5000` then `kill -9 <PID>`

## Deployment (Optional - +5 Bonus Marks)

### Deploy to Vercel
1. Push code to GitHub
2. Connect to Vercel dashboard
3. Add environment variables
4. Deploy

Your API will be available at: `https://your-project.vercel.app/api/books`

## Submission Checklist

- [x] All 5 CRUD endpoints working
- [x] Search and pagination implemented
- [x] Error handling and logging
- [x] MongoDB database integration
- [x] Frontend UI for testing
- [ ] Test all endpoints with Postman
- [ ] Record explanation video
- [ ] Create PDF report
- [ ] Submit on Google Classroom

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [REST API Best Practices](https://restfulapi.net/)
