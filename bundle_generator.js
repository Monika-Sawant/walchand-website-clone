const fs = require('fs');

const files = [
  'js/translations.js',
  'views/home.js',
  'views/alumni.js',
  'views/clubs.js',
  'views/coders.js',
  'views/lostfound.js',
  'views/history.js',
  'views/academics.js',
  'views/admissions.js',
  'views/officials.js',
  'views/sports.js',
  'views/careers.js',
  'views/administration.js',
  'views/campus.js',
  'views/services.js',
  'js/router.js',
  'js/main.js'
];

let bundleContent = '';

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // 1. Remove module keywords completely
    let processed = content
      .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '') // remove imports
      .replace(/export\s+default\s+\w+;?/g, '') // remove export default
      .replace(/export\s+/g, ''); // remove inline exports

    // 2. Transform const/let to var for global hoisting
    // We only want to target top-level declarations to avoid over-matching
    let lines = processed.split(/\r?\n/);
    let finalLines = lines.map(line => {
      // Very simple regex for top-level const/let conversion
      if (line.trim().startsWith('const ')) {
        return line.replace('const ', 'var ');
      }
      if (line.trim().startsWith('let ')) {
        return line.replace('let ', 'var ');
      }
      return line;
    });

    bundleContent += `\n\n// ==========================================\n`;
    bundleContent += `// FILE: ${file}\n`;
    bundleContent += `// ==========================================\n\n`;
    bundleContent += finalLines.join('\n');
    bundleContent += `\n; // Global Scoping Guard\n`;
  } else {
    console.warn(`MISSING FILE: ${file}`);
  }
});

fs.writeFileSync('js/bundle.js', bundleContent);
console.log('Bundled successfully with Global Hoisting (ES5) to js/bundle.js');
