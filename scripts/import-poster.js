#!/usr/bin/env node
const fs = require('fs')
const path = require('path')

const [, , srcPath] = process.argv
if(!srcPath){
  console.error('Usage: node scripts/import-poster.js <path-to-image>')
  process.exit(2)
}

const destDir = path.join(__dirname, '..', 'public')
const destPath = path.join(destDir, 'poster.jpg')

if(!fs.existsSync(srcPath)){
  console.error('Source file not found:', srcPath)
  process.exit(2)
}

if(!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true })

// Try to optimize using sharp if available
let sharp
try{ sharp = require('sharp') } catch(e) { sharp = null }

if(sharp){
  console.log('Optimizing image with sharp...')
  sharp(srcPath)
    .resize({ width: 1920 })
    .jpeg({ quality: 82 })
    .toFile(destPath)
    .then(()=> console.log('Poster imported and optimized to', destPath))
    .catch(err => { console.error('sharp error:', err); process.exit(1) })
} else {
  // fallback: simple copy
  fs.copyFileSync(srcPath, destPath)
  console.log('Poster copied to', destPath)
  console.log('Tip: install sharp (`npm install --save-dev sharp`) to enable optimization')
}
