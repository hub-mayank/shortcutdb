'use strict';
const fs = require('fs');
const path = require('path');

function validateShortcutFile(file, data) {
  const errors = [];
  for (const field of ['app', 'platform', 'source', 'shortcuts']) {
    if (data[field] === undefined || data[field] === '') errors.push(`${file}: missing "${field}"`);
  }
  if (typeof data.source === 'string' && !/^https?:\/\//.test(data.source)) {
    errors.push(`${file}: "source" must be a link to official documentation`);
  }
  if (!Array.isArray(data.shortcuts) || data.shortcuts.length === 0) {
    errors.push(`${file}: "shortcuts" must be a non-empty list`);
    return errors;
  }
  const seen = new Set();
  data.shortcuts.forEach((s, i) => {
    if (!s.keys || !s.action) errors.push(`${file}: shortcut ${i + 1} needs both "keys" and "action"`);
    if (s.keys && seen.has(s.keys)) errors.push(`${file}: duplicate keys "${s.keys}"`);
    if (s.keys) seen.add(s.keys);
  });
  return errors;
}

function loadAll(dir) {
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.json') && f !== 'TEMPLATE.json')
    .sort()
    .map((f) => ({ file: f, data: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }));
}

if (require.main === module) {
  const dir = path.join(__dirname, '..', 'shortcuts');
  let failed = false;
  for (const { file, data } of loadAll(dir)) {
    const errors = validateShortcutFile(file, data);
    if (errors.length) { failed = true; errors.forEach((e) => console.error(e)); }
    else console.log(`ok ${file} (${data.shortcuts.length} shortcuts)`);
  }
  process.exit(failed ? 1 : 0);
}

module.exports = { validateShortcutFile, loadAll };
