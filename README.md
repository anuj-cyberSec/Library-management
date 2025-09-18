# Library Management System

A comprehensive Library Management System built with Node.js that allows librarians to manage books, register members, and handle book borrowing/returning operations through both interactive CLI and file-based command processing.

## Features

### Core Operations
- **Add Book** - Add new books to the library inventory with multiple copies support
- **Register Member** - Register new library members with unique IDs
- **Borrow Book** - Allow members to borrow available books (max 3 per member)
- **Return Book** - Handle book returns with proper validation
- **Check Book Availability** - Display available copies of any book
- **Display Member Books** - Show all books currently borrowed by a member
- **Display Library Status** - Show comprehensive library statistics

### Key Features
- **Interactive CLI** - User-friendly command-line interface
- **File Processing** - Execute commands from text files
- **Comprehensive Validation** - Detailed error handling and business rule enforcement
- **In-Memory Storage** - Fast, efficient data management
- **Exact Output Formatting** - Matches specified output format precisely

## Requirements

- Node.js 14.0.0 or higher
- No external dependencies (uses only Node.js built-in modules)

## Installation

1. Clone or download the project
2. Navigate to the project directory
3. No additional installation required - uses only Node.js built-ins

## Usage

### Interactive Mode
Start the interactive CLI where you can type commands one by one:

```bash
node src/index.js
```

### File Processing Mode
Execute commands from a text file:

```bash
node src/index.js <filename>
```

### Help
Show usage information:

```bash
node src/index.js --help
```

## Supported Commands

| Command | Description | Example |
|---------|-------------|---------|
| `add_book "title" "author" copies` | Add book(s) to library | `add_book "The Great Gatsby" "F. Scott Fitzgerald" 2` |
| `register_member "member_name"` | Register a new member | `register_member "Alice Johnson"` |
| `borrow_book member_id book_id` | Member borrows a book | `borrow_book 1 1` |
| `return_book member_id book_id` | Member returns a book | `return_book 1 1` |
| `check_availability book_id` | Check available copies | `check_availability 1` |
| `display_member_books member_id` | Show member's borrowed books | `display_member_books 1` |
| `display_library_status` | Show library statistics | `display_library_status` |
| `help` | Show available commands | `help` |
| `exit` / `quit` | Exit the program | `exit` |

## Sample Usage

### Interactive Mode Example
```bash
$ node src/index.js
Welcome to Library Management System!
Type "help" for available commands or "exit" to quit.

library> add_book "1984" "George Orwell" 1
Book "1984" by George Orwell added with book ID 1 (1 copies)

library> register_member "Alice Johnson"
Member registered with member ID 1: Alice Johnson

library> borrow_book 1 1
Book "1984" borrowed by member 1

library> display_library_status
Library Status - Total books: 1, Borrowed: 1, Available: 0

library> exit
Goodbye!
```

### File Processing Example
Create a file `commands.txt`:
```
add_book "The Great Gatsby" "F. Scott Fitzgerald" 2
register_member "Alice Johnson"
borrow_book 1 1
display_library_status
```

Execute the commands:
```bash
$ node src/index.js commands.txt
Book "The Great Gatsby" by F. Scott Fitzgerald added with book ID 1 (2 copies)
Member registered with member ID 1: Alice Johnson
Book "The Great Gatsby" borrowed by member 1
Library Status - Total books: 2, Borrowed: 1, Available: 1
```

## Business Rules

1. **Auto-generated IDs**: Book IDs and Member IDs are incremental integers starting from 1
2. **Borrowing Limit**: Maximum 3 books per member
3. **Multiple Copies**: Books can have multiple copies - each copy is tracked independently
4. **Validation Rules**:
   - Cannot borrow non-existent books or invalid member IDs
   - Cannot borrow when no copies are available
   - Cannot exceed member borrowing limit
   - Cannot return books that weren't borrowed by that member
5. **Book Matching**: Done by book ID, not by title (multiple books can have same title)

## Project Structure

```
library-management-system/
├── src/
│   ├── Book.js              # Book domain model
│   ├── Member.js            # Member domain model
│   ├── Library.js           # Main library management class
│   ├── CommandProcessor.js  # Command parsing and execution
│   └── index.js             # Main CLI application
├── sample_input.txt         # Sample command file for testing
├── package.json             # Node.js project configuration
└── README.md               # This documentation
```

## Architecture

### Domain Models
- **Book**: Represents a book with title, author, and copy management
- **Member**: Represents a library member with borrowing capabilities
- **Library**: Main orchestrator managing books, members, and operations

### Design Patterns
- **Command Pattern**: Used for command processing and execution
- **Domain-Driven Design**: Clear separation of business logic and infrastructure
- **Single Responsibility**: Each class has a focused responsibility

### Error Handling
- Comprehensive validation for all operations
- Detailed error messages for debugging
- Graceful handling of edge cases
- Input validation and type checking

## Testing

The system includes a sample input file (`sample_input.txt`) that demonstrates all functionality and produces the exact expected output format.

Run the test:
```bash
node src/index.js sample_input.txt
```

## Development

### Code Conventions
- ES6+ JavaScript features
- Clear, descriptive variable and function names
- Comprehensive JSDoc comments
- Consistent indentation and formatting
- Error handling for all operations

### Extensibility
The modular design allows for easy extension:
- Add new command types in `CommandProcessor.js`
- Extend domain models with additional properties
- Add new validation rules in the respective classes

## License

MIT License - This project is created for educational purposes as part of the Infraspec assignment.

## Author

Created as part of Infraspec technical assignment - Library Management System implementation.
