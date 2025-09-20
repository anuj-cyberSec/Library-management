const Book = require('./Book');
const Member = require('./Member');

/**
 * Library class manages the entire library system
 * Handles books, members, and all library operations
 */
class Library {
    constructor() {
        this.books = new Map(); // Map of bookId -> Book object
        this.members = new Map(); // Map of memberId -> Member object
        this.nextBookId = 1;
        this.nextMemberId = 1;
    }

    /**
     * Add a new book to the library
     */
    addBook(title, author, copies) {
        try {
            const bookId = this.nextBookId++;
            const book = new Book(bookId, title, author, copies);
            this.books.set(bookId, book);
            
            return {
                success: true,
                message: `Book "${title}" by ${author} added with book ID ${bookId} (${copies} copies)`
            };
        } catch (error) {
            return {
                success: false,
                message: `Error adding book: ${error.message}`
            };
        }
    }

    /**
     * Register a new member
     */
    registerMember(name) {
        try {
            const memberId = this.nextMemberId++;
            const member = new Member(memberId, name);
            this.members.set(memberId, member);
            
            return {
                success: true,
                message: `Member registered with member ID ${memberId}: ${name}`
            };
        } catch (error) {
            return {
                success: false,
                message: `Error registering member: ${error.message}`
            };
        }
    }

    /**
     * Borrow a book for a member
     */
    borrowBook(memberId, bookId) {
        try {
            // Validate member exists
            if (!this.members.has(memberId)) {
                return {
                    success: false,
                    message: `Member ID ${memberId} not found`
                };
            }

            // Validate book exists
            if (!this.books.has(bookId)) {
                return {
                    success: false,
                    message: `Book ID ${bookId} not found`
                };
            }

            const member = this.members.get(memberId);
            const book = this.books.get(bookId);

            // Check if member can borrow more books
            if (!member.canBorrow()) {
                return {
                    success: false,
                    message: `Cannot borrow book: Member has reached borrowing limit (3 books max)`
                };
            }

            // Check if book is available
            if (!book.isAvailable()) {
                return {
                    success: false,
                    message: `Cannot borrow book: No copies available`
                };
            }

            // Attempt to borrow the book
            if (member.borrowBook(book)) {
                return {
                    success: true,
                    message: `Book "${book.title}" borrowed by member ${memberId}`
                };
            } else {
                return {
                    success: false,
                    message: `Cannot borrow book: Book already borrowed by this member`
                };
            }
        } catch (error) {
            return {
                success: false,
                message: `Error borrowing book: ${error.message}`
            };
        }
    }

    /**
     * Return a book from a member
     */
    returnBook(memberId, bookId) {
        try {
            // Validate member exists
            if (!this.members.has(memberId)) {
                return {
                    success: false,
                    message: `Member ID ${memberId} not found`
                };
            }

            // Validate book exists
            if (!this.books.has(bookId)) {
                return {
                    success: false,
                    message: `Book ID ${bookId} not found`
                };
            }

            const member = this.members.get(memberId);
            const book = this.books.get(bookId);

            // Check if member has borrowed this book
            if (!member.hasBorrowed(bookId)) {
                return {
                    success: false,
                    message: `Cannot return book: Member ${memberId} has not borrowed book ${bookId}`
                };
            }

            // Attempt to return the book
            if (member.returnBook(bookId)) {
                return {
                    success: true,
                    message: `Book "${book.title}" returned by member ${memberId}`
                };
            } else {
                return {
                    success: false,
                    message: `Error returning book: Unable to process return`
                };
            }
        } catch (error) {
            return {
                success: false,
                message: `Error returning book: ${error.message}`
            };
        }
    }

    /**
     * Check availability of a book
     */
    checkAvailability(bookId) {
        try {
            if (!this.books.has(bookId)) {
                return {
                    success: false,
                    message: `Book ID ${bookId} not found`
                };
            }

            const book = this.books.get(bookId);
            const availableCopies = book.getAvailableCopies();
            
            return {
                success: true,
                message: `Book ID ${bookId} availability: ${availableCopies} copies available`
            };
        } catch (error) {
            return {
                success: false,
                message: `Error checking availability: ${error.message}`
            };
        }
    }

    /**
     * Display books borrowed by a member
     */
    displayMemberBooks(memberId) {
        try {
            if (!this.members.has(memberId)) {
                return {
                    success: false,
                    message: `Member ID ${memberId} not found`
                };
            }

            const member = this.members.get(memberId);
            const borrowedBooks = member.getBorrowedBooks();
            
            if (borrowedBooks.length === 0) {
                return {
                    success: true,
                    message: `Member ${memberId} books: No books borrowed`
                };
            }

            const bookList = borrowedBooks.map(book => 
                `"${book.title}" (ID: ${book.id})`
            ).join(', ');

            return {
                success: true,
                message: `Member ${memberId} books: ${bookList}`
            };
        } catch (error) {
            return {
                success: false,
                message: `Error displaying member books: ${error.message}`
            };
        }
    }

    /**
     * Display overall library status
     */
    displayLibraryStatus() {
        try {
            let totalBooks = 0;
            let totalBorrowed = 0;
            let totalAvailable = 0;

            for (const book of this.books.values()) {
                totalBooks += book.totalCopies;
                totalBorrowed += book.borrowedCopies;
                totalAvailable += book.availableCopies;
            }

            return {
                success: true,
                message: `Library Status - Total books: ${totalBooks}, Borrowed: ${totalBorrowed}, Available: ${totalAvailable}`
            };
        } catch (error) {
            return {
                success: false,
                message: `Error displaying library status: ${error.message}`
            };
        }
    }

    /**
     * Get book by ID
     */
    getBook(bookId) {
        return this.books.get(bookId) || null;
    }

    /**
     * Get member by ID
     */
    getMember(memberId) {
        return this.members.get(memberId) || null;
    }
}

module.exports = Library;
