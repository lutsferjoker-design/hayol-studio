import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const targetDir = 'C:\\Users\\lutsf\\Desktop\\hayol-studio-kodlar';
const targetZip = 'C:\\Users\\lutsf\\Desktop\\hayol-studio-kodlar.zip';

if (fs.existsSync(targetDir)) {
  fs.rmSync(targetDir, { recursive: true, force: true });
}
fs.mkdirSync(targetDir, { recursive: true });

// Copy src
fs.cpSync('src', path.join(targetDir, 'src'), { recursive: true });

// Copy public (skip heavy mp4 files)
fs.mkdirSync(path.join(targetDir, 'public'), { recursive: true });
for (const item of fs.readdirSync('public')) {
  if (item === 'kadirlar_60fps') continue;
  fs.cpSync(path.join('public', item), path.join(targetDir, 'public', item), { recursive: true });
}

// Copy server
if (fs.existsSync('server')) {
  fs.cpSync('server', path.join(targetDir, 'server'), { recursive: true });
}

// Copy root files
const files = [
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'vite.config.js',
  'index.html',
  'antwerp_heist_movie.html'
];

for (const f of files) {
  if (fs.existsSync(f)) {
    fs.copyFileSync(f, path.join(targetDir, f));
  }
}

// Also make a vite.config.ts alias if desired
if (fs.existsSync('vite.config.js')) {
  fs.copyFileSync('vite.config.js', path.join(targetDir, 'vite.config.ts'));
}

console.log('Folder prepared at:', targetDir);

// Zip via PowerShell Compress-Archive
if (fs.existsSync(targetZip)) {
  fs.unlinkSync(targetZip);
}

try {
  execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${targetDir}\\*' -DestinationPath '${targetZip}' -Force"`);
  const sizeMb = (fs.statSync(targetZip).size / 1024 / 1024).toFixed(2);
  console.log(`✅ ZIP created: ${targetZip} (${sizeMb} MB)`);
} catch (e) {
  console.error('Zip error:', e.message);
}

