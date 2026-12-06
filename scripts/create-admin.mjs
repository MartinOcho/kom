import 'dotenv/config';
import { createInterface } from 'node:readline/promises';
import { randomBytes, scrypt } from 'node:crypto';
import { stdin, stdout } from 'node:process';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const KEY_LENGTH = 64;

function ask(question) {
  const prompt = createInterface({ input: stdin, output: stdout });
  return prompt.question(question).finally(() => prompt.close());
}

function askSecret(question) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
    return Promise.reject(new Error('Lancez ce script depuis un terminal interactif.'));
  }

  return new Promise((resolve, reject) => {
    const wasRaw = stdin.isRaw;
    let password = '';

    const finish = (error) => {
      stdin.off('data', onData);
      stdin.setRawMode(wasRaw);
      stdin.pause();
      stdout.write('\n');
      if (error) reject(error);
      else resolve(password);
    };

    const onData = (chunk) => {
      for (const character of chunk.toString('utf8')) {
        if (character === '\u0003') {
          finish(new Error('Création annulée.'));
          return;
        }
        if (character === '\r' || character === '\n') {
          finish();
          return;
        }
        if (character === '\u007f' || character === '\b') {
          password = Array.from(password).slice(0, -1).join('');
          continue;
        }
        if (character >= ' ') {
          password += character;
          stdout.write('*');
        }
      }
    };

    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.on('data', onData);
  });
}

function hashPassword(password) {
  const salt = randomBytes(16);
  return new Promise((resolve, reject) => {
    scrypt(password, salt, KEY_LENGTH, (error, key) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(`scrypt$${salt.toString('base64url')}$${key.toString('base64url')}`);
    });
  });
}

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Ce script est réservé à une exécution locale hors production.');
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL doit être configurée dans .env.');
  const databaseHost = new URL(connectionString).host;

  const fullName = (await ask('Nom complet admin : ')).trim();
  const username = (await ask('Identifiant admin : ')).trim().toLowerCase();
  const email = (await ask('E-mail admin : ')).trim().toLowerCase();
  const confirmation = await ask(`Base cible ${databaseHost}. Taper CREER pour confirmer : `);
  if (confirmation !== 'CREER') throw new Error('Création annulée.');
  if (fullName.length < 2) throw new Error('Le nom doit contenir au moins 2 caractères.');
  if (!/^[a-z0-9._-]{3,30}$/.test(username)) throw new Error('Identifiant invalide (3 à 30 caractères).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Adresse e-mail invalide.');

  const password = await askSecret('Mot de passe (14 caractères minimum) : ');
  const passwordConfirmation = await askSecret('Confirmer le mot de passe : ');
  if (password.length < 14) throw new Error('Le mot de passe doit contenir au moins 14 caractères.');
  if (password !== passwordConfirmation) throw new Error('Les mots de passe ne correspondent pas.');

  const pool = new Pool({ connectionString });
  const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

  try {
    const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });
    if (adminCount > 0) throw new Error('Un compte admin existe déjà; aucun nouveau compte n’a été créé.');

    await prisma.user.create({
      data: {
        fullName,
        username,
        email,
        password: await hashPassword(password),
        role: 'ADMIN',
      },
    });

    console.log('Compte admin créé. Connectez-vous sur /admin/login avec votre identifiant ou e-mail.');
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : 'Échec de création du compte admin.');
  process.exitCode = 1;
});
