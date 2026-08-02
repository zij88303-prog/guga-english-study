const { contextBridge } = require('electron');
const fs = require('node:fs');
const path = require('node:path');

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', `${name}.json`), 'utf8'));
}

contextBridge.exposeInMainWorld('gugaData', {
  words: readJson('words').words,
  sentences: readJson('sentences').sentences,
  writing: readJson('writing').writing,
  grammar: readJson('grammar').modules
});
