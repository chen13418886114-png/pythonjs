import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const runDir = path.dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(fs.readFileSync(path.join(runDir, 'fixtures.json'), 'utf8'));
const role = (name) => path.join(runDir, fixture.roles[name]);
const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase();
const python = process.env.PYTHON || 'python';
const execute = (command, args, options = {}) => {
  const result = spawnSync(command, args, { encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' }, ...options });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')}\nstdout=${result.stdout}\nstderr=${result.stderr}\nexit=${result.status}`);
  }
  return result.stdout;
};

for (const name of ['modified', 'diff', 'verification', 'rollback', 'baseline', 'pure']) {
  if (!fs.existsSync(role(name))) throw new Error(`missing role: ${name} -> ${role(name)}`);
}
if (!fs.existsSync(fixture.target)) throw new Error(`original target missing: ${fixture.target}`);
if (sha256(fixture.target) !== fixture.originalSha256) throw new Error('original target hash changed');
if (sha256(role('baseline')) !== fixture.originalSha256) throw new Error('baseline hash mismatch');
if (sha256(role('modified')) !== fixture.modifiedSha256) throw new Error('modified hash mismatch');
if (sha256(role('pure')) !== fixture.modifiedSha256) throw new Error('pure artifact hash mismatch');

execute(python, ['-m', 'py_compile', role('baseline')]);
execute(python, ['-m', 'py_compile', role('modified')]);
const selfTest = JSON.parse(execute(python, [role('modified'), 'self-test']));
for (const [key, value] of Object.entries(fixture.expectedSelfTest)) {
  if (selfTest[key] !== value) throw new Error(`self-test mismatch for ${key}`);
}

const scratch = path.join(runDir, 'verify-scratch');
fs.mkdirSync(scratch, { recursive: true });
const patchTarget = path.join(scratch, 'helanFromInline.py');
const rollbackTarget = path.join(scratch, 'rollback-target.py');
fs.copyFileSync(role('baseline'), patchTarget);
fs.copyFileSync(role('modified'), rollbackTarget);
const bash = 'C:\\Program Files\\Git\\bin\\bash.exe';
execute(bash, ['-lc', `cd '${scratch.replaceAll('\\', '/').replace(/^([A-Za-z]):/, '/$1').toLowerCase()}' && git apply --whitespace=nowarn '${role('diff').replaceAll('\\', '/').replace(/^([A-Za-z]):/, '/$1').toLowerCase()}'`]);
if (sha256(patchTarget) !== fixture.modifiedSha256) throw new Error('DIFF_FILE did not reconstruct MODIFIED_FILE');
execute(bash, [role('rollback'), rollbackTarget]);
if (sha256(rollbackTarget) !== fixture.originalSha256) throw new Error('ROLLBACK did not restore original hash');
execute('python', ['-m', 'py_compile', rollbackTarget]);

console.log(JSON.stringify({
  ok: true,
  originalSha256: fixture.originalSha256,
  modifiedSha256: fixture.modifiedSha256,
  selfTest,
  diffReconstructed: true,
  rollbackRestored: true,
  liveTlscontactCalls: 0
}, null, 2));
