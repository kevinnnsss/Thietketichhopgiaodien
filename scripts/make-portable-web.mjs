import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const distIndexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(distIndexPath)) {
  console.error('dist/index.html not found. Run expo export --platform web first.');
  process.exit(1);
}

const rootExpoDir = path.join(rootDir, '_expo');
const rootWebAssetsDir = path.join(rootDir, 'web_assets');
const rootIndexPath = path.join(rootDir, 'index.html');
const rootFaviconPath = path.join(rootDir, 'favicon.ico');

// Clean previous root web build artifacts so old hashed bundles don't accumulate
fs.rmSync(rootExpoDir, { recursive: true, force: true });
fs.rmSync(rootWebAssetsDir, { recursive: true, force: true });

// Copy _expo, assets -> web_assets, favicon.ico to project root
fs.cpSync(path.join(distDir, '_expo'), rootExpoDir, { recursive: true });
if (fs.existsSync(path.join(distDir, 'assets'))) {
  fs.cpSync(path.join(distDir, 'assets'), rootWebAssetsDir, { recursive: true });
}
if (fs.existsSync(path.join(distDir, 'favicon.ico'))) {
  fs.copyFileSync(path.join(distDir, 'favicon.ico'), rootFaviconPath);
}

const fontWeights = [
  { name: 'BeVietnamPro_400Regular', weight: 400, folder: '400Regular' },
  { name: 'BeVietnamPro_500Medium', weight: 500, folder: '500Medium' },
  { name: 'BeVietnamPro_600SemiBold', weight: 600, folder: '600SemiBold' },
  { name: 'BeVietnamPro_700Bold', weight: 700, folder: '700Bold' },
];

const fontBase = path.join(rootWebAssetsDir, 'node_modules', '@expo-google-fonts', 'be-vietnam-pro');
let fontFaceCss = '';

for (const fw of fontWeights) {
  const dir = path.join(fontBase, fw.folder);
  if (fs.existsSync(dir)) {
    const ttf = fs.readdirSync(dir).find((f) => f.endsWith('.ttf'));
    if (ttf) {
      const relUrl = `./web_assets/node_modules/@expo-google-fonts/be-vietnam-pro/${fw.folder}/${ttf}`;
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

let html = fs.readFileSync(distIndexPath, 'utf8');
html = html
  .replaceAll('href="/favicon.ico"', 'href="./favicon.ico"')
  .replaceAll('src="/_expo/', 'src="./_expo/');

if (fontFaceCss && !html.includes('@font-face')) {
  html = html.replace('</style>', `${fontFaceCss}\n    </style>`);
}

fs.writeFileSync(rootIndexPath, html, 'utf8');
fs.writeFileSync(distIndexPath, html.replaceAll('./web_assets/', './assets/'), 'utf8');

const webJsDir = path.join(rootExpoDir, 'static', 'js', 'web');
if (fs.existsSync(webJsDir)) {
  for (const file of fs.readdirSync(webJsDir)) {
    if (file.endsWith('.js')) {
      const fullPath = path.join(webJsDir, file);
      let js = fs.readFileSync(fullPath, 'utf8');
      js = js.replaceAll('"/assets/', '"./web_assets/');
      fs.writeFileSync(fullPath, js, 'utf8');
    }
  }
}

console.log('Portable root index.html ready at:', rootIndexPath);
