import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
};

function fixImports(filePath) {
  const ext = path.extname(filePath);
  if (ext !== '.tsx' && ext !== '.ts') return;
  
  console.log(`Processing ${filePath}`);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace versioned imports with non-versioned ones
  const newContent = content.replace(/from\s+["']([^"']+)@\d+(\.\d+)*(\.\d+)*["']/g, 'from "$1"');
  
  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Fixed imports in ${filePath}`);
  }
}

const rootDir = __dirname;
console.log(`Fixing imports in ${rootDir}`);
walkDir(rootDir, fixImports);