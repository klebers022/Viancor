const fs = require('fs');
const path = require('path');

const root = __dirname;
const dist = path.join(root, 'dist');
const filesToCopy = ['index.html', 'style.css', 'script.js'];
const dirsToCopy = ['assets'];

function removeDir(target) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

function copyFile(source, target) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}

function copyDir(source, target) {
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, targetPath);
    } else {
      copyFile(sourcePath, targetPath);
    }
  }
}

removeDir(dist);
fs.mkdirSync(dist, { recursive: true });

for (const file of filesToCopy) {
  copyFile(path.join(root, file), path.join(dist, file));
}

for (const dir of dirsToCopy) {
  copyDir(path.join(root, dir), path.join(dist, dir));
}

console.log('Build concluído. Arquivos gerados em /dist.');
