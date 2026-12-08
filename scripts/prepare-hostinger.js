/**
 * NewsDarshan - Hostinger Shared Hosting Build & Package Script
 * Prepares the complete standalone `public_html/` distribution folder
 * ready to be uploaded directly to Hostinger File Manager or FTP.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.resolve(rootDir, 'public_html');

console.log('🚀 Preparing NewsDarshan Hostinger Shared Hosting Package in /public_html...');

// 0. Generate calendar data PHP file from TypeScript master
try {
  execSync('node scripts/generate-calendar-data.js', { stdio: 'inherit', cwd: rootDir });
} catch (e) {
  console.warn('⚠️ Warning: calendar data generation had a non-critical error:', e);
}

// 1. Ensure public_html exists
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Helper: Copy directory recursively
function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });

  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 2. Copy Vite Dist Assets into public_html/
const distDir = path.resolve(rootDir, 'dist');
if (fs.existsSync(distDir)) {
  console.log('📦 Copying compiled Vite assets from dist/ to public_html/...');
  copyDirRecursive(distDir, outDir);
} else {
  console.warn('⚠️ Warning: dist/ does not exist. Run "vite build" first.');
}

// 3. Copy Server-Side PHP Files, Config, Database, and Includes
const itemsToCopy = [
  '.htaccess',
  'index.php',
  'robots.txt',
  'sitemap.xml',
  'sitemap-calendar.xml',
  'sitemap-cities.xml',
  'sitemap-festivals.xml',
  'sitemap-panchang.xml',
  'sitemap-regional.xml',
  'sitemap-muhurat.xml',
  'sitemap-rashifal.xml',
  'sitemap-pages.xml',
  'sitemap.php',
  'setup.php',
  'api',
  'config',
  'database',
  'includes'
];

for (const item of itemsToCopy) {
  const srcPath = path.resolve(rootDir, item);
  const destPath = path.resolve(outDir, item);
  if (fs.existsSync(srcPath)) {
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
      console.log(`📁 Copied folder: ${item}/`);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log(`📄 Copied file: ${item}`);
    }
  }
}

console.log('✅ NewsDarshan Hostinger deployment package successfully created in /public_html!');
console.log('👉 You can upload the contents of public_html/ directly to your Hostinger public_html directory.');
