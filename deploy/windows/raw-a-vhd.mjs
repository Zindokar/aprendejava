// Convierte una imagen de disco en bruto (.raw) en un VHD fijo, que Hyper-V sabe leer:
// un VHD fijo es el disco tal cual más un pie de 512 bytes. Evita depender de qemu-img.
//   node raw-a-vhd.mjs <imagen.raw> <salida.vhd>     (renombra el fichero; no lo copia)
// Formato: «Virtual Hard Disk Image Format Specification» de Microsoft, pie de disco fijo.
import fs from 'node:fs';
import { randomBytes } from 'node:crypto';

const [src, dst] = process.argv.slice(2);
if (!src || !dst) throw new Error('uso: node raw-a-vhd.mjs <imagen.raw> <salida.vhd>');
const size = fs.statSync(src).size;
if (size % 512) throw new Error('El tamaño de la imagen no es múltiplo de 512 bytes.');

// Geometría CHS, con el algoritmo del apéndice de la especificación.
let sectors = Math.min(size / 512, 65535 * 16 * 255);
let spt, heads, cth;
if (sectors >= 65535 * 16 * 63) {
  spt = 255; heads = 16; cth = Math.floor(sectors / spt);
} else {
  spt = 17; cth = Math.floor(sectors / spt);
  heads = Math.max(4, Math.floor((cth + 1023) / 1024));
  if (cth >= heads * 1024 || heads > 16) { spt = 31; heads = 16; cth = Math.floor(sectors / spt); }
  if (cth >= heads * 1024) { spt = 63; heads = 16; cth = Math.floor(sectors / spt); }
}
const cylinders = Math.floor(cth / heads);

const f = Buffer.alloc(512);
f.write('conectix', 0, 'ascii');
f.writeUInt32BE(0x00000002, 8); // features: reservado
f.writeUInt32BE(0x00010000, 12); // versión del formato
f.writeBigUInt64BE(0xffffffffffffffffn, 16); // data offset: disco fijo
f.writeUInt32BE(Math.floor(Date.now() / 1000) - 946684800, 24); // segundos desde 2000-01-01
f.write('win ', 28, 'ascii');
f.writeUInt32BE(0x000a0000, 32);
f.write('Wi2k', 36, 'ascii');
f.writeBigUInt64BE(BigInt(size), 40); // tamaño original
f.writeBigUInt64BE(BigInt(size), 48); // tamaño actual
f.writeUInt16BE(cylinders, 56);
f.writeUInt8(heads, 58);
f.writeUInt8(spt, 59);
f.writeUInt32BE(2, 60); // tipo: fijo
randomBytes(16).copy(f, 68); // identificador único
let sum = 0;
for (const b of f) sum += b; // con el campo de la suma a cero
f.writeUInt32BE(~sum >>> 0, 64);

fs.appendFileSync(src, f);
fs.renameSync(src, dst);
console.log(`${dst}: ${size} bytes de disco + pie VHD (C/H/S ${cylinders}/${heads}/${spt}).`);
