import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { copyFile, lstat, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(rootDir, process.argv[2] || 'dist-release');
const includePaths = ['theme.json', 'package.json', 'src', 'public', 'LICENSE', 'README.md', 'README.en.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'SECURITY.md', 'docs/badges'];

async function copyTree(from, to, rel) {
  const name = rel.split('/').at(-1);
  if (name === '.DS_Store' || name === '.git' || name === 'node_modules') return;
  const src = join(from, rel);
  let st;
  try {
    st = await lstat(src);
  } catch (err) {
    if (err.code === 'ENOENT') return;
    throw err;
  }
  const dst = join(to, rel);
  if (st.isDirectory()) {
    await mkdir(dst, { recursive: true });
    for (const entry of await readdir(src)) {
      await copyTree(from, to, `${rel}/${entry}`);
    }
  } else if (st.isFile()) {
    await mkdir(dirname(dst), { recursive: true });
    await copyFile(src, dst);
  }
}

async function sha256(filePath) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(filePath)) hash.update(chunk);
  return hash.digest('hex');
}

const manifest = JSON.parse(await readFile(join(rootDir, 'theme.json'), 'utf8'));
const pkg = JSON.parse(await readFile(join(rootDir, 'package.json'), 'utf8'));
if (manifest.version !== pkg.version) {
  throw new Error(`theme.json (${manifest.version}) 与 package.json (${pkg.version}) 版本不一致。`);
}
const version = manifest.version;
const dirName = `melos-theme-aria-${version}`;
const archiveName = `melos-theme-aria-v${version}.tar.gz`;
const stage = await mkdtemp(join(tmpdir(), 'aria-release-'));

try {
  const pkgRoot = join(stage, dirName);
  await mkdir(pkgRoot, { recursive: true });
  for (const rel of includePaths) {
    await copyTree(rootDir, pkgRoot, rel);
  }
  await mkdir(outDir, { recursive: true });
  const archivePath = join(outDir, archiveName);
  const tar = spawnSync('tar', ['-czf', archivePath, '-C', stage, dirName], { stdio: 'inherit' });
  if (tar.status !== 0) throw new Error('tar 打包失败。');
  const digest = await sha256(archivePath);
  const shaPath = `${archivePath}.sha256`;
  await writeFile(shaPath, `${digest}  ${archiveName}\n`, 'utf8');
  console.log(`Aria 主题发布包已生成：`);
  console.log(`  ${archivePath}`);
  console.log(`  ${shaPath}`);
  console.log(`  SHA-256: ${digest}`);
} finally {
  await rm(stage, { recursive: true, force: true });
}
