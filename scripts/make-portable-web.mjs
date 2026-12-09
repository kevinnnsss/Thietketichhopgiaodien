import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run expo export --platform web first.');
  process.exit(1);
}

const fontWeights = [
  { name: 'BeVietnamPro_400Regular', weight: 400, folder: '400Regular' },
  { name: 'BeVietnamPro_500Medium', weight: 500, folder: '500Medium' },
  { name: 'BeVietnamPro_600SemiBold', weight: 600, folder: '600SemiBold' },
  { name: 'BeVietnamPro_700Bold', weight: 700, folder: '700Bold' },
];

const fontBase = path.join(distDir, 'assets', 'node_modules', '@expo-google-fonts', 'be-vietnam-pro');
let fontFaceCss = '';

for (const fw of fontWeights) {
  const dir = path.join(fontBase, fw.folder);
  if (fs.existsSync(dir)) {
    const ttf = fs.readdirSync(dir).find((f) => f.endsWith('.ttf'));
    if (ttf) {
      const relUrl = `./assets/node_modules/@expo-google-fonts/be-vietnam-pro/${fw.folder}/${ttf}`;
      fontFaceCss += `
      @font-face {
        font-family: '${fw.name}';
        src: url('${relUrl}') format('truetype');
        font-weight: ${fw.weight};
        font-style: normal;
        font-display: swap;
      }`;
    }
  }
}

let html = fs.readFileSync(indexPath, 'utf8');
html = html
  .replaceAll('href="/favicon.ico"', 'href="./favicon.ico"')
  .replaceAll('src="/_expo/', 'src="./_expo/');

if (fontFaceCss && !html.includes('@font-face')) {
  html = html.replace(
    '</style>',
    `${fontFaceCss}\n    </style>`
  );
}

fs.writeFileSync(indexPath, html, 'utf8');

const webJsDir = path.join(distDir, '_expo', 'static', 'js', 'web');
if (fs.existsSync(webJsDir)) {
  for (const file of fs.readdirSync(webJsDir)) {
    if (file.endsWith('.js')) {
      const fullPath = path.join(webJsDir, file);
      let js = fs.readFileSync(fullPath, 'utf8');
      js = js.replaceAll('"/assets/', '"./assets/');
      fs.writeFileSync(fullPath, js, 'utf8');
    }
  }
}

console.log('Portable web build ready at:', indexPath);
