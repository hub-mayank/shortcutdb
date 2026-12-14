'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

function search(query) {
  return execFileSync(process.execPath, [path.join(__dirname, '../scripts/search.js'), query], {
    encoding: 'utf8',
  }).trim();
}

test('search prints the app, keys, and action for a case-insensitive match', () => {
  assert.match(search('command palette'), /Visual Studio Code\tCtrl\+Shift\+P\tShow Command Palette/);
});

test('search returns matches across app files', () => {
  const result = search('open');
  assert.match(result, /Google Chrome\tCtrl\+T\tOpen a new tab/);
  assert.match(result, /Visual Studio Code\tCtrl\+P\tQuick Open, go to file/);
});

test('search succeeds with no output when no action matches', () => {
  assert.equal(search('nonexistent action'), '');
});
