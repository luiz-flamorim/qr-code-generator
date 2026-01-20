// to use:
// node index.js --url "[URL]" 

const QRCode = require('qrcode-svg');
const yargs = require('yargs/yargs'); 
const { hideBin } = require('yargs/helpers'); 
const fs = require('fs');
const path = require('path');

// Configure command-line arguments
const argv = yargs(hideBin(process.argv))
  .option('url', {
    alias: 'u',
    description: 'The URL to encode in the QR code',
    type: 'string',
    demandOption: true, // Make URL a required option
  })
  .option('output', {
    alias: 'o',
    description: 'The output file name for the SVG (e.g., qrcode.svg)',
    type: 'string',
    default: 'qrcode.svg', // Default output file name
  })
  .help()
  .alias('help', 'h')
  .argv;

async function generateQrCodeSvg(url, outputPath) {
  try {
    const qrcode = new QRCode({
      content: url,
      padding: 4,
      width: 256,
      height: 256,
      color: "#000000",
      background: "#ffffff",
      ecl: "M", 
      join: true,
    });

    const svgString = qrcode.svg();

    fs.writeFileSync(outputPath, svgString);
    console.log(`QR Code SVG successfully generated at: ${outputPath}`);
  } catch (error) {
    console.error('Error generating QR code:', error);
  }
}

// Get the URL and output path from command-line arguments
const urlToEncode = argv.url;
const outputFileName = argv.output;

// Output path is absolute or relative to the current directory
const absoluteOutputPath = path.resolve(process.cwd(), outputFileName);

generateQrCodeSvg(urlToEncode, absoluteOutputPath);