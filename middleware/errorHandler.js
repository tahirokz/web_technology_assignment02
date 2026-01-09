// Request Logger Middleware
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toLocaleString()
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`)
  next()
}

// Global Error Handler
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message)

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err : {},
  })
}

module.exports = { requestLogger, errorHandler }
