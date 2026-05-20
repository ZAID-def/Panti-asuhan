import fs from 'fs';
import path from 'path';

const map = {
  'amber-': 'emerald-',
  'orange-': 'teal-',
  'yellow-': 'green-',
  'stone-': 'slate-'
};

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    let filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(filePath));
    } else if (filePath.endsWith('.jsx')) {
      results.push(filePath);
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  Object.keys(map).forEach(key => {
    content = content.replace(new RegExp(key, 'g'), map[key]);
  });
  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
console.log("Color replacement done.");
