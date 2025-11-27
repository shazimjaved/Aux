const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get the root directory
const rootDir = process.cwd();
const zipFile = path.join(rootDir, 'Audio-Exchange-2.0-upload.zip');

// Remove existing zip if it exists
if (fs.existsSync(zipFile)) {
  fs.unlinkSync(zipFile);
}

// Files and folders to exclude
const excludePatterns = [
  'node_modules',
  '.next',
  '.git',
  '.env.local',
  'build.log',
  'Audio-Exchange-2.0-upload.zip',
  'create-zip.js',
  'create-zip-fixed.ps1',
  '.DS_Store',
  'Thumbs.db'
];

// Check if archiver is available, if not install it temporarily
let archiver;
try {
  archiver = require('archiver');
} catch (e) {
  console.log('Installing archiver package...');
  execSync('npm install archiver --save-dev', { stdio: 'inherit' });
  archiver = require('archiver');
}

// Create zip file
const output = fs.createWriteStream(zipFile);
const archive = archiver('zip', {
  zlib: { level: 9 } // Maximum compression
});

output.on('close', () => {
  const sizeMB = (archive.pointer() / 1024 / 1024).toFixed(2);
  console.log(`✓ Zip file created successfully: ${zipFile}`);
  console.log(`  Size: ${sizeMB} MB`);
  console.log(`  Total files: ${archive.pointer()} bytes`);
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);

// Function to check if path should be excluded
function shouldExclude(filePath) {
  const normalized = filePath.replace(/\\/g, '/');
  return excludePatterns.some(pattern => {
    return normalized.includes(pattern) || 
           normalized.startsWith(pattern + '/') ||
           normalized.endsWith('/' + pattern) ||
           filePath.endsWith(pattern);
  });
}

// Function to walk directory and add files
function addDirectory(dir, baseDir = rootDir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const relativePath = path.relative(baseDir, fullPath);
    const stat = fs.statSync(fullPath);
    
    if (shouldExclude(relativePath)) {
      continue;
    }
    
    if (stat.isDirectory()) {
      addDirectory(fullPath, baseDir);
    } else {
      // Use forward slashes for cross-platform compatibility
      const zipPath = relativePath.replace(/\\/g, '/');
      archive.file(fullPath, { name: zipPath });
    }
  }
}

// Start adding files
console.log('Creating zip file...');
addDirectory(rootDir);
archive.finalize();

