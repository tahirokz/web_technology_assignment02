require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const booksRouter = require("./routes/books")
const { requestLogger, errorHandler } = require("./middleware/errorHandler")

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(requestLogger)

// Database Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err))

// Routes
app.use("/api/books", booksRouter)

// Welcome Route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Bookstore Management API",
    version: "1.0.0",
    endpoints: {
      getAllBooks: "GET /api/books",
      getBookById: "GET /api/books/:id",
      addBook: "POST /api/books",
      updateBook: "PUT /api/books/:id",
      deleteBook: "DELETE /api/books/:id",
      searchBooks: "GET /api/books?author=xyz&genre=abc&page=1&limit=10",
    },
  })
})

// Global Error Handler (must be last)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    statusCode: 404,
  })
})

app.use(errorHandler)

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
