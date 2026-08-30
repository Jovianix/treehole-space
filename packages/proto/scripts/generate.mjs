import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = resolve(packageDir, 'src/generated');
const binSuffix = process.platform === 'win32' ? '.cmd' : '';
const pbjs = resolve(packageDir, '../..', `node_modules/.bin/pbjs${binSuffix}`);
const pbts = resolve(packageDir, '../..', `node_modules/.bin/pbts${binSuffix}`);
const protoFile = resolve(packageDir, 'proto/treehole.proto');
const javascriptFile = resolve(outputDir, 'treehole.js');
const declarationFile = resolve(outputDir, 'treehole.d.ts');

mkdirSync(outputDir, { recursive: true });

execFileSync(pbjs, ['-t', 'static-module', '-w', 'es6', '-o', javascriptFile, protoFile], {
  cwd: packageDir,
  stdio: 'inherit',
});
execFileSync(pbts, ['-o', declarationFile, javascriptFile], {
  cwd: packageDir,
  stdio: 'inherit',
});
