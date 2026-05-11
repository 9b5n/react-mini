import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('my-book-library')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return []
      }
    }
    return []
  })

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [toast, setToast] = useState({ message: '', visible: false })

  
  useEffect(() => {
    localStorage.setItem('my-book-library', JSON.stringify(books))
  }, [books])

  function showToast(message) {
    setToast({ message, visible: true })
    setTimeout(() => {
      setToast({ message: '', visible: false })
    }, 2200)
  }

  function handleAddBook(e) {
    e.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedAuthor = author.trim()

    if (!trimmedTitle || !trimmedAuthor) {
      showToast('Please fill in both fields.')
      return
    }

    const newBook = {
      id: Date.now() + Math.random(),
      title: trimmedTitle,
      author: trimmedAuthor,
      read: false,
      addedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    }

    setBooks(prev => [newBook, ...prev])
    setTitle('')
    setAuthor('')
    showToast(`Added "${trimmedTitle}"`)
  }

  function toggleRead(id) {
    setBooks(prev =>
      prev.map(book => {
        if (book.id === id) {
          const updated = { ...book, read: !book.read }
          if (updated.read) {
            showToast(`Marked "${book.title}" as read ✓`)
          } else {
            showToast(`Marked "${book.title}" as unread`)
          }
          return updated
        }
        return book
      })
    )
  }

  function deleteBook(id) {
    const book = books.find(b => b.id === id)
    setBooks(prev => prev.filter(b => b.id !== id))
    if (book) {
      showToast(`Removed "${book.title}"`)
    }
  }

  const totalBooks = books.length
  const readBooks = books.filter(b => b.read).length

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="header">
        <span className="header-icon">📚</span>
        <h1>My Book Library</h1>
        <p>Keep track of what you're reading</p>
      </header>

      {/* Add Book Form */}
      <form className="add-book-form" onSubmit={handleAddBook} id="add-book-form">
        <h2 className="form-title">Add a new book</h2>
        <div className="form-fields">
          <div className="input-group">
            <label htmlFor="book-title">Title</label>
            <input
              id="book-title"
              type="text"
              placeholder="e.g. To Kill a Mockingbird"
              value={title}
              onChange={e => setTitle(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="input-group">
            <label htmlFor="book-author">Author</label>
            <input
              id="book-author"
              type="text"
              placeholder="e.g. Harper Lee"
              value={author}
              onChange={e => setAuthor(e.target.value)}
              autoComplete="off"
            />
          </div>
          <button type="submit" className="btn-add" id="btn-add-book">
            Add to Library
          </button>
        </div>
      </form>

      {/* Book List */}
      <section className="book-list-section">
        <div className="section-header">
          <h2>Your Books</h2>
          {totalBooks > 0 && (
            <span className="book-count">
              {readBooks} of {totalBooks} read
            </span>
          )}
        </div>

        {totalBooks === 0 ? (
          <div className="empty-state" id="empty-state">
            <span className="empty-icon">📖</span>
            <p>
              No books yet. <br />
              Add your first book above to get started.
            </p>
          </div>
        ) : (
          <ul className="book-list" id="book-list">
            {books.map(book => (
              <li
                key={book.id}
                className={`book-item ${book.read ? 'read' : ''}`}
                id={`book-${book.id}`}
              >
                <div className="book-info">
                  <div className="book-title">{book.title}</div>
                  <div className="book-author">by {book.author}</div>
                  {book.read && <span className="read-badge">finished</span>}
                </div>
                <div className="book-actions">
                  <button
                    className="btn-read"
                    onClick={() => toggleRead(book.id)}
                    id={`btn-read-${book.id}`}
                  >
                    {book.read ? 'Mark Unread' : 'Mark as Read'}
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => deleteBook(book.id)}
                    id={`btn-delete-${book.id}`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Personal Book Library — built with care</p>
      </footer>

      {/* Toast */}
      <div className={`toast ${toast.visible ? 'show' : ''}`} id="toast-notification">
        {toast.message}
      </div>
    </div>
  )
}

export default App
