// Reconstruye el PDF de la guía gratuita en dist/ desde su copia en texto
// (assets/guia-7-dias.pdf.b64), para que viaje con el resto del código.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const b64 = await readFile('assets/guia-7-dias.pdf.b64', 'utf8');
const pdf = Buffer.from(b64.replace(/\s+/g, ''), 'base64');
await mkdir('dist', { recursive: true });
await writeFile('dist/guia-7-dias.pdf', pdf);
console.log(`Guía gratuita escrita en dist/guia-7-dias.pdf (${pdf.length} bytes).`);
