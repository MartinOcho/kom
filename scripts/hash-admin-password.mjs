import { createHash } from 'node:crypto';

const password = process.argv[2] || 'admin123';
const hash = createHash('sha256').update(password).digest('hex');

console.log('Mot de passe fourni :', password);
console.log('SHA-256 hash :', hash);
console.log('');
console.log('À copier dans le .env :'); 
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
