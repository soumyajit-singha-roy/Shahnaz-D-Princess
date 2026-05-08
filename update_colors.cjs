const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src');

const replacements = [
  { search: /bg-luxury-black/g, replace: 'bg-luxury-bg' },
  { search: /bg-luxury-dark/g, replace: 'bg-luxury-section' },
  { search: /text-luxury-ivory/g, replace: 'text-luxury-text' },
  { search: /text-luxury-nude/g, replace: 'text-luxury-textLight' },
  { search: /border-white\/[0-9]+/g, replace: 'border-luxury-gold/20' },
  { search: /glassmorphism-dark/g, replace: 'glassmorphism-light' },
  { search: /bg-black\/40/g, replace: 'bg-white/40' },
  { search: /bg-white\/10/g, replace: 'bg-white/60' },
  { search: /bg-white\/5/g, replace: 'bg-white/40' },
  { search: /text-luxury-gold/g, replace: 'text-luxury-gold' }, // unchanged
];

function processDirectory(directory) {
  fs.readdirSync(directory).forEach(file => {
    const fullPath = path.join(directory, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.css') || fullPath.endsWith('.html')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      replacements.forEach(r => {
        content = content.replace(r.search, r.replace);
      });
      if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated:', fullPath);
      }
    }
  });
}

processDirectory(directoryPath);
