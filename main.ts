const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'Sorry, you said “let’s sleep on it.” We get to go home first?\n';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry);
process.stdout.write(entry);
