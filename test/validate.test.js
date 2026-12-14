'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { validateShortcutFile, loadAll } = require('../scripts/validate');

test('every shortcut file in shortcuts/ is valid', () => {
  const files = loadAll(path.join(__dirname, '..', 'shortcuts'));
  assert.ok(files.length >= 3, 'expected at least the 3 seed apps');
  for (const { file, data } of files) {
    assert.deepStrictEqual(validateShortcutFile(file, data), [], file);
  }
});

test('validator rejects duplicates and missing sources', () => {
  const bad = { app: 'X', platform: 'Windows', shortcuts: [
    { keys: 'Ctrl+S', action: 'Save' },
    { keys: 'Ctrl+S', action: 'Save again' },
  ] };
  const errors = validateShortcutFile('bad.json', bad);
  assert.ok(errors.some((e) => e.includes('source')));
  assert.ok(errors.some((e) => e.includes('duplicate')));
});
