'use strict';
const fs = require('fs');
const path = require('path');
const { loadAll } = require('./validate');

const dir = path.join(__dirname, '..', 'shortcuts');
const rows = loadAll(dir)
  .map(({ file, data }) => `| ${data.app} | ${data.platform} | ${data.shortcuts.length} | \`shortcuts/${file}\` |`)
  .join('\n');

const out = `# ShortcutDB index\n\nEvery app in the database. Rebuild with \`npm run index\`.\n\n| App | Platform | Shortcuts | File |\n| --- | --- | ---: | --- |\n${rows}\n`;
fs.writeFileSync(path.join(__dirname, '..', 'INDEX.md'), out);
console.log(out);
