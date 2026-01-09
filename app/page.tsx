"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface Book {
  _id: string
  title: string
  author: string
  genre: string
  price: number
  inStock: boolean
  publishedDate: string
}

export default function BookstorePage() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [author, setAuthor] = useState("")
  const [genre, setGenre] = useState("")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const API_URL = "http://localhost:5000"

  useEffect(() => {
    fetchBooks()
  }, [page, author, genre])

  const fetchBooks = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "6",
        ...(author && { author }),
        ...(genre && { genre }),
      })

      const response = await fetch(`${API_URL}/api/books?${params}`)
      const data = await response.json()

      if (data.success) {
        setBooks(data.data)
        setTotalPages(data.pages)
      }
    } catch (error) {
      console.error("Error fetching books:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    fetchBooks()
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Bookstore Management API</h1>
          <p className="text-lg text-muted-foreground">Complete REST API for managing an online bookstore</p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search Books</CardTitle>
            <CardDescription>Filter by author or genre</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex gap-4 mb-4">
              <Input
                placeholder="Search by author..."
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="Search by genre..."
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="flex-1"
              />
              <Button type="submit">Search</Button>
            </form>
          </CardContent>
        </Card>

        {/* Books Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading books...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No books found. Try adjusting your search.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {books.map((book) => (
                <Card key={book._id} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{book.title}</CardTitle>
                    <CardDescription>{book.author}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <Badge variant="outline">{book.genre}</Badge>
                        <Badge variant={book.inStock ? "default" : "destructive"}>
                          {book.inStock ? "In Stock" : "Out of Stock"}
                        </Badge>
                      </div>
                      <p className="text-2xl font-bold text-primary">${book.price.toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">
                        Published: {new Date(book.publishedDate).getFullYear()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mb-12">
              <Button variant="outline" onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>
                Previous
              </Button>
              <span className="flex items-center px-4">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
              >
                Next
              </Button>
            </div>
          </>
        )}

        {/* Documentation */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>API Documentation</CardTitle>
            <CardDescription>Complete endpoint reference for the Bookstore API</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Base URL</h3>
              <code className="bg-muted p-2 rounded block overflow-x-auto">http://localhost:5000/api</code>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Endpoints</h3>

              <div className="space-y-4">
                {/* GET All */}
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-mono font-bold text-green-600">GET /api/books</h4>
                  <p className="text-sm text-muted-foreground">Get all books with pagination and search</p>
                  <p className="text-xs mt-1">Query: page, limit, author, genre</p>
                </div>

                {/* GET Single */}
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-mono font-bold text-green-600">GET /api/books/:id</h4>
                  <p className="text-sm text-muted-foreground">Get a single book by ID</p>
                </div>

                {/* POST */}
                <div className="border-l-4 border-blue-600 pl-4">
                  <h4 className="font-mono font-bold text-blue-600">POST /api/books</h4>
                  <p className="text-sm text-muted-foreground">Create a new book</p>
                  <p className="text-xs mt-1">Body: title, author, genre, price, publishedDate, inStock</p>
                </div>

                {/* PUT */}
                <div className="border-l-4 border-yellow-600 pl-4">
                  <h4 className="font-mono font-bold text-yellow-600">PUT /api/books/:id</h4>
                  <p className="text-sm text-muted-foreground">Update a book</p>
                  <p className="text-xs mt-1">Body: any fields to update</p>
                </div>

                {/* DELETE */}
                <div className="border-l-4 border-destructive pl-4">
                  <h4 className="font-mono font-bold text-destructive">DELETE /api/books/:id</h4>
                  <p className="text-sm text-muted-foreground">Delete a book</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Setup Instructions</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>
                  Install dependencies: <code className="bg-muted px-2 py-1 rounded">npm install</code>
                </li>
                <li>Create MongoDB cluster at MongoDB Atlas</li>
                <li>
                  Update <code className="bg-muted px-2 py-1 rounded">.env.local</code> with your connection string
                </li>
                <li>
                  Start the API: <code className="bg-muted px-2 py-1 rounded">npm run api-dev</code>
                </li>
                <li>API will run on http://localhost:5000</li>
              </ol>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Features Implemented</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>All 5 CRUD endpoints (GET, POST, PUT, DELETE)</li>
                <li>Search functionality by author and genre</li>
                <li>Pagination support with page and limit parameters</li>
                <li>Request logging middleware for debugging</li>
                <li>Global error handling with proper HTTP status codes</li>
                <li>Input validation with MongoDB schema validation</li>
                <li>CORS enabled for frontend communication</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
