const fs = require('fs');

const files = [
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
  'js/translations.js',
  'js/main.js'
];

let bundleContent = '';

for (const file of files) {
  if(fs.existsSync(file)) {
      let content = fs.readFileSync(file, 'utf8');
      let lines = content.split('\n');
      lines = lines.map(line => {
          if (line.trim().startsWith('export default')) return '';
          if (line.trim().startsWith('import ')) return '';
          if (line.trim().startsWith('export ')) return line.replace('export ', '');
          return line;
      });
      bundleContent += '// --- ' + file + ' ---\n';
      bundleContent += lines.join('\n') + '\n\n';
  } else {
      console.log('Skipping ' + file);
  }
}

fs.writeFileSync('js/bundle.js', bundleContent);
console.log('Bundled successfully to js/bundle.js');
