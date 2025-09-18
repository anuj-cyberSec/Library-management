#!/usr/bin/env node

const fs = require('fs');
const readline = require('readline');
const CommandProcessor = require('./CommandProcessor');
const path = require('path');

/**
 * Main Library Management System CLI
 */
class LibraryCLI {
    constructor() {
        this.commandProcessor = new CommandProcessor();
        this.rl = null;
    }

    /**
     * Initialize the CLI interface
     */
    initialize() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: 'library> '
        });

        this.rl.on('line', (line) => {
            this.handleInput(line.trim());
        });

        this.rl.on('close', () => {
            console.log('Goodbye!');
            process.exit(0);
        });
    }

    /**
     * Handle user input
     * @param {string} input - User input line
     */
    handleInput(input) {
        if (input === '') {
            this.rl.prompt();
            return;
        }

        const result = this.commandProcessor.processCommand(input);
        
        if (result.shouldExit) {
            this.rl.close();
            return;
        }

        if (result.message) {
            console.log(result.message);
        }

        this.rl.prompt();
    }

    /**
     * Start the interactive CLI
     */
    startInteractive() {
        console.log('Welcome to Library Management System!');
        console.log('Type "help" for available commands or "exit" to quit.');
        console.log('');
        this.rl.prompt();
    }

    /**
     * Process commands from a file
     * @param {string} filename - Path to the command file
     */
    async processFile(filename) {
        try {
            const filePath = path.resolve(filename);
            
            if (!fs.existsSync(filePath)) {
                console.error(`Error: File '${filename}' not found.`);
                process.exit(1);
            }

            const fileContent = fs.readFileSync(filePath, 'utf8');
            const lines = fileContent.split('\n');

            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                
                if (line === '' || line.startsWith('#')) {
                    continue; // Skip empty lines and comments
                }

                const result = this.commandProcessor.processCommand(line);
                
                if (result.message) {
                    console.log(result.message);
                }

                if (result.shouldExit) {
                    process.exit(0);
                }
            }
        } catch (error) {
            console.error(`Error processing file: ${error.message}`);
            process.exit(1);
        }
    }

    /**
     * Show usage information
     */
    showUsage() {
        console.log('Library Management System');
        console.log('');
        console.log('Usage:');
        console.log('  node src/index.js                    - Start interactive mode');
        console.log('  node src/index.js <filename>         - Process commands from file');
        console.log('  node src/index.js --help             - Show this help');
        console.log('');
        console.log('Examples:');
        console.log('  node src/index.js');
        console.log('  node src/index.js commands.txt');
        console.log('');
    }
}

/**
 * Main entry point
 */
async function main() {
    const args = process.argv.slice(2);
    const cli = new LibraryCLI();

    if (args.length === 0) {
        // Interactive mode
        cli.initialize();
        cli.startInteractive();
    } else if (args[0] === '--help' || args[0] === '-h') {
        cli.showUsage();
    } else {
        // File processing mode
        const filename = args[0];
        await cli.processFile(filename);
    }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error.message);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});

// Start the application
if (require.main === module) {
    main().catch((error) => {
        console.error('Application Error:', error.message);
        process.exit(1);
    });
}

module.exports = LibraryCLI;
