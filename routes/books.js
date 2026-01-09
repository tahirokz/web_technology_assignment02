const express = require("express")
const Book = require("../models/Book")
const router = express.Router()

// GET all books with pagination and search
router.get("/", async (req, res) => {
  try {
    const { author, genre, page = 1, limit = 10 } = req.query

    // Build search filter
    const filter = {}
    if (author) filter.author = { $regex: author, $options: "i" }
    if (genre) filter.genre = { $regex: genre, $options: "i" }

    // Calculate pagination
    const pageNum = Number.parseInt(page)
    const limitNum = Number.parseInt(limit)
    const skip = (pageNum - 1) * limitNum

    // Query with pagination
    const books = await Book.find(filter).skip(skip).limit(limitNum).sort({ createdAt: -1 })

    const total = await Book.countDocuments(filter)

    res.status(200).json({
      success: true,
      count: books.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: books,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching books",
      error: error.message,
    })
  }
})

// GET single book by ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
        statusCode: 404,
      })
    }

    res.status(200).json({
      success: true,
      data: book,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching book",
      error: error.message,
    })
  }
})

// POST create new book
router.post("/", async (req, res) => {
  try {
    const { title, author, genre, price, publishedDate, inStock } = req.body

    // Validate required fields
    if (!title || !author || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide title, author, and price",
        statusCode: 400,
      })
    }

    // Create new book
    const newBook = new Book({
      title,
      author,
      genre,
      price,
      publishedDate,
      inStock: inStock !== undefined ? inStock : true,
    })

    const savedBook = await newBook.save()

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: savedBook,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating book",
      error: error.message,
    })
  }
})

// PUT update book
router.put("/:id", async (req, res) => {
  try {
    const { title, author, genre, price, publishedDate, inStock } = req.body

    // Find and update book
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {
        ...(title && { title }),
        ...(author && { author }),
        ...(genre && { genre }),
        ...(price !== undefined && { price }),
        ...(publishedDate && { publishedDate }),
        ...(inStock !== undefined && { inStock }),
      },
      { new: true, runValidators: true },
    )

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
        statusCode: 404,
      })
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: book,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating book",
      error: error.message,
    })
  }
})

// DELETE book
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id)

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
        statusCode: 404,
      })
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: book,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting book",
      error: error.message,
    })
  }
})

module.exports = router
