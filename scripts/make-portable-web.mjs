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

function toDataUri(filePath, mimeType) {
  const base64 = fs.readFileSync(filePath).toString('base64');
  return `data:${mimeType};base64,${base64}`;
}

function collectFiles(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, baseDir));
    } else {
      const relPosix = path.relative(baseDir, fullPath).split(path.sep).join('/');
      results.push({ fullPath, relPosix });
    }
  }
  return results;
}

const usedFontWeights = [
  { name: 'BeVietnamPro_400Regular', weight: 400, folder: '400Regular' },
  { name: 'BeVietnamPro_500Medium', weight: 500, folder: '500Medium' },
  { name: 'BeVietnamPro_600SemiBold', weight: 600, folder: '600SemiBold' },
  { name: 'BeVietnamPro_700Bold', weight: 700, folder: '700Bold' },
];

const distAssetsDir = path.join(distDir, 'assets');
const fontBase = path.join(distAssetsDir, 'node_modules', '@expo-google-fonts', 'be-vietnam-pro');
let fontFaceCss = '';
const assetDataUris = new Map();

for (const fw of usedFontWeights) {
  const dir = path.join(fontBase, fw.folder);
  if (fs.existsSync(dir)) {
    const ttf = fs.readdirSync(dir).find((f) => f.endsWith('.ttf'));
    if (ttf) {
      const fullPath = path.join(dir, ttf);
      const dataUri = toDataUri(fullPath, 'font/ttf');
      const webAssetKey = `/assets/node_modules/@expo-google-fonts/be-vietnam-pro/${fw.folder}/${ttf}`;
      assetDataUris.set(webAssetKey, dataUri);
      fontFaceCss += `
      @font-face {
        font-family: '${fw.name}';
        src: url('${dataUri}') format('truetype');
        font-weight: ${fw.weight};
        font-style: normal;
        font-display: swap;
      }`;
    }
  }
}

const mimeByExt = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

for (const { fullPath, relPosix } of collectFiles(distAssetsDir)) {
  const ext = path.extname(fullPath).toLowerCase();
  const mime = mimeByExt[ext];
  if (mime) {
    assetDataUris.set(`/assets/${relPosix}`, toDataUri(fullPath, mime));
  }
}

let html = fs.readFileSync(distIndexPath, 'utf8');

const distFaviconPath = path.join(distDir, 'favicon.ico');
if (fs.existsSync(distFaviconPath)) {
  const faviconDataUri = toDataUri(distFaviconPath, 'image/x-icon');
  html = html.replace('href="/favicon.ico"', `href="${faviconDataUri}"`);
}

if (fontFaceCss && !html.includes('@font-face')) {
  html = html.replace('</style>', `${fontFaceCss}\n    </style>`);
}

const webJsDir = path.join(distDir, '_expo', 'static', 'js', 'web');
const jsFiles = fs.existsSync(webJsDir)
  ? fs.readdirSync(webJsDir).filter((f) => f.endsWith('.js'))
  : [];

if (jsFiles.length === 0) {
  console.error('No JS bundle found in dist/_expo/static/js/web.');
  process.exit(1);
}

let combinedJs = '';
for (const file of jsFiles) {
  let js = fs.readFileSync(path.join(webJsDir, file), 'utf8');
  for (const [assetPath, dataUri] of assetDataUris.entries()) {
    js = js.replaceAll(`"${assetPath}"`, `"${dataUri}"`);
  }
  combinedJs += js.replace(/<\/script/gi, '<\\/script') + '\n';
}

html = html.replace(
  /<script\s+src="\/_expo\/static\/js\/web\/[^"]+"[^>]*><\/script>/i,
  () => `<script>${combinedJs}</script>`,
);

fs.writeFileSync(rootIndexPath, html, 'utf8');

// Remove temporary/redundant web build folders and files so FairTimeApp stays clean
fs.rmSync(distDir, { recursive: true, force: true });
fs.rmSync(rootExpoDir, { recursive: true, force: true });
fs.rmSync(rootWebAssetsDir, { recursive: true, force: true });
fs.rmSync(rootFaviconPath, { force: true });

console.log('Single-file portable web build ready at:', rootIndexPath);
