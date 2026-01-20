# QR Code Generator

This Node.js command-line application generates QR code images in SVG format from a given URL. Users provide a URL as a command-line argument, and the application outputs an SVG file containing the QR code.

## Key Features:

- URL Input: Accepts any valid URL as a command-line argument.
- SVG Output: Generates QR codes as Scalable Vector Graphics (SVG) files, ensuring high quality and scalability.
- Customizable Output File Name: Allows users to specify the name of the output SVG file.
- Error Handling: Includes basic error handling for issues during QR code generation or file writing.
- Command-Line Interface (CLI): Built with yargs for a user-friendly command-line experience, including help messages and argument parsing.

## How it Works:
The application uses the qrcode-svg library to convert the provided URL into an SVG string representing the QR code. The yargs library is utilized to parse command-line arguments, specifically the input URL and an optional output file name. Finally, Node.js's built-in fs (file system) module writes the generated SVG string to a file in the specified output path.

## Technical Details:

- Node.js: The runtime environment for the application.
- qrcode-svg: A JavaScript library for generating QR codes as SVG. It offers options for customizing padding, size, colors, and error correction level.
- yargs: A powerful library for parsing command-line arguments, making it easy to define options, aliases, and help messages.
- fs (File System): Node.js module for interacting with the file system, used here to write the SVG content to a file.
- path: Node.js module for working with file and directory paths, used to resolve the absolute path for the output file.
Usage:

The application is run from the terminal, requiring a URL and optionally an output file name.

## Example:
```
node index.js --url "https://www.example.com" --output "my-qrcode.svg"
```
This command will generate a file named my-qrcode.svg in the current directory, containing the QR code for "https://www.example.com".