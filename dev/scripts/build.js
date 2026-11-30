const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

const norm = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');

const styles = norm(path.join(root, 'src', 'styles.css'));

const body = norm(path.join(root, 'src', 'body.html'));

const jsDir = path.join(root, 'src', 'js');
const jsFiles = fs.readdirSync(jsDir)
  .filter((f) => f.endsWith('.js'))
  .sort();
const app = jsFiles.map(function(f){ return norm(path.join(jsDir, f)); }).join('');

const out = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogicSim Pro — Digitaler Web-Logiksimulator</title>
  <style>
${styles}  </style>
</head>
<body>
${body}
  <script>
${app}  </script>
</body>
</html>
`.replace(/\n/g, '\r\n');

fs.writeFileSync(path.join(root, 'index.html'), out, 'utf8');
console.log('Built index.html from src/ (' + jsFiles.length + ' js files)');
