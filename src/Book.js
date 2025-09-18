/**
 * Book class represents a book in the library system
 * Each book has a unique ID, title, author, and multiple copies
 */
class Book {
    constructor(id, title, author, totalCopies) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.totalCopies = totalCopies;
        this.availableCopies = totalCopies;
        this.borrowedCopies = 0;
    }

    /**
     * Check if the book is available for borrowing
     * @returns {boolean} true if at least one copy is available
     */
    isAvailable() {
        return this.availableCopies > 0;
    }

    /**
     * Borrow a copy of the book
     * @returns {boolean} true if successfully borrowed, false if no copies available
     */
    borrow() {
        if (this.availableCopies > 0) {
            this.availableCopies--;
            this.borrowedCopies++;
            return true;
        }
        return false;
    }

    /**
     * Return a copy of the book
     * @returns {boolean} true if successfully returned, false if no copies were borrowed
     */
    returnBook() {
        if (this.borrowedCopies > 0) {
            this.availableCopies++;
            this.borrowedCopies--;
            return true;
        }
        return false;
    }

    /**
     * Get the number of available copies
     * @returns {number} number of available copies
     */
    getAvailableCopies() {
        return this.availableCopies;
    }

    /**
     * Get book information as string
     * @returns {string} formatted book information
     */
    toString() {
        return `"${this.title}" by ${this.author}`;
    }
}

module.exports = Book;
