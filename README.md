# Library Management System

A simple library management system I built for the Infraspec assignment. It's a Node.js CLI application that lets you manage books and library members - pretty straightforward stuff!

## What it does

You can:
- Add books to the library (with multiple copies)
- Register new members
- Let members borrow books (max 3 per person)
- Return books
- Check what's available
- See what someone has borrowed
- Get an overview of the whole library

The cool part is you can either use it interactively (type commands one by one) or run commands from a file.

## Getting started

You'll need Node.js 14+ installed. That's it - no other dependencies!

```bash
# Interactive mode
node src/index.js

# Run commands from a file
node src/index.js sample_input.txt

# Get help
node src/index.js --help
```

## Commands

| Command | What it does | Example |
|---------|--------------|---------|
| `add_book "title" "author" copies` | Adds a book | `add_book "1984" "George Orwell" 2` |
| `register_member "name"` | Registers a member | `register_member "Alice"` |
| `borrow_book member_id book_id` | Borrows a book | `borrow_book 1 1` |
| `return_book member_id book_id` | Returns a book | `return_book 1 1` |
| `check_availability book_id` | Shows available copies | `check_availability 1` |
| `display_member_books member_id` | Shows what someone borrowed | `display_member_books 1` |
| `display_library_status` | Shows library stats | `display_library_status` |
| `help` | Shows this help | `help` |
| `exit` | Quits the program | `exit` |

## How it works

### Interactive mode
Just run the app and start typing commands:

```bash
$ node src/index.js
Welcome to Library Management System!
Type "help" for available commands or "exit" to quit.

library> add_book "1984" "George Orwell" 1
Book "1984" by George Orwell added with book ID 1 (1 copies)

library> register_member "Alice"
Member registered with member ID 1: Alice

library> borrow_book 1 1
Book "1984" borrowed by member 1

library> exit
Goodbye!
```

### File mode
Create a text file with commands and run it:

```bash
# commands.txt
add_book "The Great Gatsby" "F. Scott Fitzgerald" 2
register_member "Alice"
borrow_book 1 1
display_library_status

# Run it
node src/index.js commands.txt
```

## The rules

- Book and member IDs start from 1 and go up automatically
- Members can borrow max 3 books at once
- Books can have multiple copies - each copy is tracked separately
- You can't borrow books that don't exist or aren't available
- You can't return books you didn't borrow
- Books are matched by ID, not title (so you can have multiple books with the same title)

## Project structure

```
infraspec/
├── src/
│   ├── Book.js              # Book class
│   ├── Member.js            # Member class  
│   ├── Library.js           # Main library logic
│   ├── CommandProcessor.js  # Handles command parsing
│   └── index.js             # CLI entry point
├── sample_input.txt         # Test commands
├── package.json
└── README.md
```

## Testing

I included a `sample_input.txt` file that tests all the functionality. Try it out:

```bash
node src/index.js sample_input.txt
```

## Code structure

I tried to keep it clean and simple:
- Each class has one job
- Commands are parsed and executed separately
- Error handling is built in
- Everything is in-memory (no database needed for this assignment)

The code uses modern JavaScript features and has decent error messages when things go wrong.

## License

MIT - This was built for the Infraspec assignment.