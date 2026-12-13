import { cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const hosts = { codex: '.agents', 'claude-code': '.claude' };
const root = fileURLToPath(new URL('./skills/', import.meta.url));
const entry = (file) => lstatSync(file, { throwIfNoEntry: false });

// Walk the release once. Never follow a link, merge a partial skill or replace
// a different file, even in one of the final folders.
function inspect(source, target) {
  const from = entry(source),
    to = entry(target);
  if (from.isFile())
    return Boolean(
      to?.isFile() && from.size === to.size && readFileSync(source).equals(readFileSync(target))
    );
  if (!from.isDirectory()) throw new Error('Use an extracted release without links.');
  const files = readdirSync(source);
  return (
    Boolean(to?.isDirectory() && files.length === readdirSync(target).length) &&
    files.every((file) => inspect(join(source, file), join(target, file)))
  );
}
function ensureFolder(dir) {
  const before = entry(dir);
  if (before && !before.isDirectory())
    throw new Error('Choose a project with ordinary folders for its skills. No links are followed.');
}

async function main() {
  const [host, project, mode, ...extra] = process.argv.slice(2);
  if (!Object.hasOwn(hosts, host) || !project || (mode !== undefined && mode !== '--apply') || extra.length) {
    throw new Error('Usage: node install.mjs codex|claude-code PROJECT [--apply]');
  }
  const base = realpathSync(project);
  if (!entry(base).isDirectory()) throw new Error('Choose an existing project folder.');
  const dir = join(base, hosts[host], 'skills');
  for (const path of [root, join(base, hosts[host]), dir]) ensureFolder(path);
  const names = readdirSync(root)
    .filter((name) => /^yoink(?:-[a-z]+)?$/.test(name))
    .sort();
  if (names.length !== 12 || !names.includes('yoink')) throw new Error('Use the full Yoink release.');
  const pending = [],
    conflicts = [];
  for (const name of names) {
    const from = join(root, name),
      to = join(dir, name);
    if (
      !entry(from).isDirectory() ||
      !entry(join(from, 'SKILL.md'))?.isFile() ||
      readdirSync(from, { recursive: true, withFileTypes: true }).some((f) => !f.isDirectory() && !f.isFile())
    ) {
      throw new Error('Incomplete skill or linked content in ' + name + '. Use the extracted release.');
    }
    if (!entry(to)) pending.push(name);
    else if (!inspect(from, to)) conflicts.push(name);
  }
  if (conflicts.length)
    throw new Error(
      'No files changed. Existing copies differ: ' + conflicts.join(', ') + '. Review them before installing.'
    );
  console.log(dir);
  console.log(pending.length + ' to add, ' + (names.length - pending.length) + ' unchanged.');
  if (!mode) {
    console.log('Preview only. Append --apply to install and run the drawer example.');
    return;
  }
  if (pending.length) mkdirSync(dir, { recursive: true });
  for (const name of pending) {
    const target = join(dir, name);
    mkdirSync(target);
    cpSync(join(root, name), target, { recursive: true, force: false, errorOnExist: true });
    if (!inspect(join(root, name), target)) throw new Error('Check the copy of ' + name + '.');
  }
  console.log('Installed files verified. Running the project copy.');
  const { study, explain } = await import(pathToFileURL(join(dir, 'yoink', 'scripts', 'flick.mjs')).href);
  const result = study();
  console.log(explain(result));
  if (result.misses || !result.baselineMisses) throw new Error('The controlled example failed.');
  console.log('Open a new agent session in the project and ask it to use yoink-setup.');
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 2;
});
