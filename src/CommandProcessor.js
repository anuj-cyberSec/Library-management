const Library = require('./Library');

/**
 * CommandProcessor class handles parsing and executing library commands
 */
class CommandProcessor {
    constructor() {
        this.library = new Library();
    }

    /**
     * Parse a command string and extract command and arguments
     * @param {string} commandLine - Raw command line string
     * @returns {Object} Parsed command object with name and args
     */
    parseCommand(commandLine) {
        const trimmed = commandLine.trim();
        if (!trimmed) {
            return { name: '', args: [] };
        }

        // Handle quoted arguments properly
        const args = [];
        let current = '';
        let inQuotes = false;
        let quoteChar = '';

        for (let i = 0; i < trimmed.length; i++) {
            const char = trimmed[i];
            
            if ((char === '"' || char === "'") && !inQuotes) {
                inQuotes = true;
                quoteChar = char;
            } else if (char === quoteChar && inQuotes) {
                inQuotes = false;
                quoteChar = '';
            } else if (char === ' ' && !inQuotes) {
                if (current.trim()) {
                    args.push(current.trim());
                    current = '';
                }
            } else {
                current += char;
            }
        }

        if (current.trim()) {
            args.push(current.trim());
        }

        const commandName = args[0] || '';
        const commandArgs = args.slice(1);

        return {
            name: commandName,
            args: commandArgs
        };
    }

    /**
     * Execute a parsed command
     * @param {Object} command - Parsed command object
     * @returns {Object} Result object with success status and message
     */
    executeCommand(command) {
        const { name, args } = command;

        switch (name) {
            case 'add_book':
                return this.handleAddBook(args);
            
            case 'register_member':
                return this.handleRegisterMember(args);
            
            case 'borrow_book':
                return this.handleBorrowBook(args);
            
            case 'return_book':
                return this.handleReturnBook(args);
            
            case 'check_availability':
                return this.handleCheckAvailability(args);
            
            case 'display_member_books':
                return this.handleDisplayMemberBooks(args);
            
            case 'display_library_status':
                return this.handleDisplayLibraryStatus(args);
            
            case 'help':
                return this.handleHelp();
            
            case 'exit':
            case 'quit':
                return { success: true, message: 'Goodbye!', shouldExit: true };
            
            default:
                if (name === '') {
                    return { success: true, message: '' }; // Empty line, do nothing
                }
                return {
                    success: false,
                    message: `Unknown command: ${name}. Type 'help' for available commands.`
                };
        }
    }

    /**
     * Handle add_book command
     * @param {Array} args - Command arguments [title, author, copies]
     * @returns {Object} Result object
     */
    handleAddBook(args) {
        if (args.length !== 3) {
            return {
                success: false,
                message: 'Usage: add_book "title" "author" copies'
            };
        }

        const [title, author, copiesStr] = args;
        const copies = parseInt(copiesStr, 10);

        if (isNaN(copies) || copies <= 0) {
            return {
                success: false,
                message: 'Error: copies must be a positive integer'
            };
        }

        return this.library.addBook(title, author, copies);
    }

    /**
     * Handle register_member command
     * @param {Array} args - Command arguments [member_name]
     * @returns {Object} Result object
     */
    handleRegisterMember(args) {
        if (args.length !== 1) {
            return {
                success: false,
                message: 'Usage: register_member "member_name"'
            };
        }

        const [memberName] = args;
        return this.library.registerMember(memberName);
    }

    /**
     * Handle borrow_book command
     * @param {Array} args - Command arguments [member_id, book_id]
     * @returns {Object} Result object
     */
    handleBorrowBook(args) {
        if (args.length !== 2) {
            return {
                success: false,
                message: 'Usage: borrow_book member_id book_id'
            };
        }

        const [memberIdStr, bookIdStr] = args;
        const memberId = parseInt(memberIdStr, 10);
        const bookId = parseInt(bookIdStr, 10);

        if (isNaN(memberId) || isNaN(bookId)) {
            return {
                success: false,
                message: 'Error: member_id and book_id must be integers'
            };
        }

        return this.library.borrowBook(memberId, bookId);
    }

    /**
     * Handle return_book command
     * @param {Array} args - Command arguments [member_id, book_id]
     * @returns {Object} Result object
     */
    handleReturnBook(args) {
        if (args.length !== 2) {
            return {
                success: false,
                message: 'Usage: return_book member_id book_id'
            };
        }

        const [memberIdStr, bookIdStr] = args;
        const memberId = parseInt(memberIdStr, 10);
        const bookId = parseInt(bookIdStr, 10);

        if (isNaN(memberId) || isNaN(bookId)) {
            return {
                success: false,
                message: 'Error: member_id and book_id must be integers'
            };
        }

        return this.library.returnBook(memberId, bookId);
    }

    /**
     * Handle check_availability command
     * @param {Array} args - Command arguments [book_id]
     * @returns {Object} Result object
     */
    handleCheckAvailability(args) {
        if (args.length !== 1) {
            return {
                success: false,
                message: 'Usage: check_availability book_id'
            };
        }

        const [bookIdStr] = args;
        const bookId = parseInt(bookIdStr, 10);

        if (isNaN(bookId)) {
            return {
                success: false,
                message: 'Error: book_id must be an integer'
            };
        }

        return this.library.checkAvailability(bookId);
    }

    /**
     * Handle display_member_books command
     * @param {Array} args - Command arguments [member_id]
     * @returns {Object} Result object
     */
    handleDisplayMemberBooks(args) {
        if (args.length !== 1) {
            return {
                success: false,
                message: 'Usage: display_member_books member_id'
            };
        }

        const [memberIdStr] = args;
        const memberId = parseInt(memberIdStr, 10);

        if (isNaN(memberId)) {
            return {
                success: false,
                message: 'Error: member_id must be an integer'
            };
        }

        return this.library.displayMemberBooks(memberId);
    }

    /**
     * Handle display_library_status command
     * @param {Array} args - Command arguments (none expected)
     * @returns {Object} Result object
     */
    handleDisplayLibraryStatus(args) {
        if (args.length !== 0) {
            return {
                success: false,
                message: 'Usage: display_library_status'
            };
        }

        return this.library.displayLibraryStatus();
    }

    /**
     * Handle help command
     * @returns {Object} Result object with help message
     */
    handleHelp() {
        const helpText = `
Available Commands:
  add_book "title" "author" copies          - Add book(s) to library
  register_member "member_name"             - Register a new member
  borrow_book member_id book_id             - Member borrows a book
  return_book member_id book_id             - Member returns a book
  check_availability book_id                - Check available copies of a book
  display_member_books member_id            - Show books borrowed by member
  display_library_status                    - Show overall library statistics
  help                                      - Show this help message
  exit/quit                                 - Exit the program

Examples:
  add_book "The Great Gatsby" "F. Scott Fitzgerald" 2
  register_member "Alice Johnson"
  borrow_book 1 1
  return_book 1 1
  check_availability 1
  display_member_books 1
  display_library_status
        `.trim();

        return {
            success: true,
            message: helpText
        };
    }

    /**
     * Process a single command line
     * @param {string} commandLine - Raw command line string
     * @returns {Object} Result object with success status and message
     */
    processCommand(commandLine) {
        const command = this.parseCommand(commandLine);
        return this.executeCommand(command);
    }

    /**
     * Get the library instance
     * @returns {Library} Library instance
     */
    getLibrary() {
        return this.library;
    }
}

module.exports = CommandProcessor;
