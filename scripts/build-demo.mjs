// Bundle the renderer, shaders, styles and demo graph into one offline page.
import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const result = await build({
  configFile: false,
  publicDir: false,
  build: {
    write: false,
    lib: { entry: 'src/main.js', name: 'HiveVizDemo', formats: ['iife'] },
    minify: 'esbuild',
  },
});
const [bundle] = Array.isArray(result) ? result : [result];
const script = bundle.output.find(file => file.type === 'chunk').code;
let html = await readFile('index.html', 'utf8');
for (const [, path] of html.matchAll(/<link rel="stylesheet" href="\/([^"]+)">/g)) {
  const css = await readFile(path, 'utf8');
  html = html.replace('<link rel="stylesheet" href="/' + path + '">', () => '<style>' + css + '</style>');
}
html = html.replace('<script type="module" src="/src/main.js"></script>',
  () => '<script>' + script.replace(/<\/script/gi, '<\\/script') + '</script>');
const notices = await readFile('THIRD-PARTY-NOTICES.txt', 'utf8');
html = html.replace('</body>', () => '<script type="text/plain" id="third-party-notices">' +
  notices + '</script>\n</body>');
await writeFile('Hive Viz Demo.html', html);
