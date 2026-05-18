import fs from 'fs';
import path from 'path';

const directory = 'd:\\DEV\\landingpage\\dakthem\\public\\uni';
const files = ['vi.png', 'green.png', 'care.png', 'one.png'];

files.forEach((file) => {
  const filePath = path.join(directory, file);
  try {
    const buffer = fs.readFileSync(filePath);
    // Read 32-bit big-endian integers at offsets 16 and 20
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    console.log(`${file}: ${width}x${height}`);
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message);
  }
});
