'use strict';
const path = require('node:path');
const { loadAll } = require('./validate');

const query = process.argv.slice(2).join(' ').trim().toLowerCase();

if (!query) {
  console.error('Usage: node scripts/search.js "action text"');
  process.exitCode = 1;
} else {
  const dir = path.join(__dirname, '..', 'shortcuts');
  for (const { data } of loadAll(dir)) {
    for (const { keys, action } of data.shortcuts) {
      if (action.toLowerCase().includes(query)) console.log(`${data.app}\t${keys}\t${action}`);
    }
  }
}
