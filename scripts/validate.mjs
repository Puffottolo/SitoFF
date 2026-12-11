import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function requireFile(relativePath) {
  const fullPath = path.join(root, relativePath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`File mancante: ${relativePath}`);
  }
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

requireFile('index.html');
requireFile('404.html');
requireFile('manifest.json');
requireFile('CNAME');
requireFile('assets/styles.css');
requireFile('assets/script.js');
requireFile('assets/tailwind.generated.css');
requireFile('assets/images/logos/logoazzurro.png');
requireFile('assets/images/logos/logobianco.png');

for (const relativePath of [
  'assets/images/icons/icon-192.png',
  'assets/images/icons/icon-512.png',
  'assets/images/icons/icon-maskable-192.png',
  'assets/images/icons/icon-maskable-512.png',
]) {
  requireFile(relativePath);
}

let manifest;
try {
  manifest = JSON.parse(read('manifest.json'));
  if (manifest.theme_color !== '#009de2') {
    errors.push('manifest.json: theme_color deve essere #009de2');
  }
  for (const icon of manifest.icons ?? []) {
    requireFile(icon.src.replace(/^\.\//, ''));
  }
} catch (error) {
  errors.push(`manifest.json non valido: ${error.message}`);
}

const cname = fs.existsSync(path.join(root, 'CNAME'))
  ? read('CNAME').trim()
  : '';
if (cname !== 'www.franchioni.it') {
  errors.push('CNAME deve essere www.franchioni.it');
}

for (const relativePath of ['index.html', '404.html', 'assets/styles.css', 'assets/script.js']) {
  if (!fs.existsSync(path.join(root, relativePath))) continue;
  const content = read(relativePath);
  if (content.includes('#00aeef') || content.includes('#00adef')) {
    errors.push(`${relativePath}: contiene un colore blu obsoleto`);
  }
}

const index = read('index.html');
if (!index.includes('https://www.franchioni.it/')) {
  errors.push('index.html: canonical o URL canonico www mancante');
}

for (const match of index.matchAll(/(?:src|href)="(?:\.\/)?([^"]+)"/g)) {
  const reference = match[1];
  if (/^(?:https?:|mailto:|tel:|#)/.test(reference)) continue;
  const cleanReference = reference.split(/[?#]/)[0];
  if (!cleanReference) continue;
  if (!fs.existsSync(path.join(root, cleanReference))) {
    errors.push(`Riferimento locale mancante in index.html: ${cleanReference}`);
  }
}

if (errors.length > 0) {
  console.error('Validazione fallita:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Validazione completata: HTML, manifest, CNAME e asset principali sono coerenti.');
