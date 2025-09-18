/**
 * Member class represents a library member
 * Each member has a unique ID, name, and can borrow up to 3 books
 */
class Member {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.borrowedBooks = new Map(); // Map of bookId -> book object
        this.maxBorrowLimit = 3;
    }

    /**
     * Check if member can borrow more books
     * @returns {boolean} true if under borrowing limit
     */
    canBorrow() {
        return this.borrowedBooks.size < this.maxBorrowLimit;
    }

    /**
     * Check if member has borrowed a specific book
     * @param {number} bookId - ID of the book to check
     * @returns {boolean} true if member has borrowed the book
     */
    hasBorrowed(bookId) {
        return this.borrowedBooks.has(bookId);
    }

    /**
     * Borrow a book
     * @param {Book} book - Book object to borrow
     * @returns {boolean} true if successfully borrowed
     */
    borrowBook(book) {
        if (!this.canBorrow()) {
            return false;
        }
        
        if (this.borrowedBooks.has(book.id)) {
            return false; // Already borrowed this book
        }

        if (book.borrow()) {
            this.borrowedBooks.set(book.id, book);
            return true;
        }
        return false;
    }

    /**
     * Return a book
     * @param {number} bookId - ID of the book to return
     * @returns {boolean} true if successfully returned
     */
    returnBook(bookId) {
        if (!this.borrowedBooks.has(bookId)) {
            return false; // Member doesn't have this book
        }

        const book = this.borrowedBooks.get(bookId);
        if (book.returnBook()) {
            this.borrowedBooks.delete(bookId);
            return true;
        }
        return false;
    }

    /**
     * Get all borrowed books
     * @returns {Array} Array of borrowed book objects
     */
    getBorrowedBooks() {
        return Array.from(this.borrowedBooks.values());
    }

    /**
     * Get member information as string
     * @returns {string} formatted member information
     */
    toString() {
        return `${this.name}`;
    }
}

module.exports = Member;
