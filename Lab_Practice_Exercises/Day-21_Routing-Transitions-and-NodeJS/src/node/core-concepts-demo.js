// Exercise 5: Buffers, Streams, and File System demo
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const buf = Buffer.from('Wipro TalentNext - Node.js Buffer Demo', 'utf8');
console.log('Buffer hex:', buf.toString('hex').slice(0, 32) + '...');
console.log('Buffer utf8:', buf.toString('utf8'));

const outFile = path.join(__dirname, 'sample-stream.txt');
fs.writeFileSync(outFile, 'Line 1: Student Stream Demo\nLine 2: Node.js FS Module\n');

const stream = fs.createReadStream(outFile, { encoding: 'utf8' });
stream.on('data', (chunk) => console.log('Stream chunk:\n' + chunk));
stream.on('end', () => fs.unlinkSync(outFile));