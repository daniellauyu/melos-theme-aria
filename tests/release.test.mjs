import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { it } from 'node:test';
import assert from 'node:assert/strict';

it('发布包包含双语 README 引用的本地文件', () => {
  const dir = mkdtempSync(join(tmpdir(), 'aria-test-'));
  try {
    execFileSync(process.execPath, ['scripts/pack-release.mjs', dir]);
    const { version } = JSON.parse(readFileSync('theme.json', 'utf8'));
    const archive = join(dir, `melos-theme-aria-v${version}.tar.gz`);
    const entries = new Set(execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).split('\n'));
    for (const name of ['README.md', 'README.en.md']) {
      const text = readFileSync(name, 'utf8');
      for (const [, file] of text.matchAll(/(?:src="|href="|\]\()\.\/([^"#)]+)/g)) {
        assert.ok(entries.has(`melos-theme-aria-${version}/${file}`), file);
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

it('首次发布创建 Release，重跑只覆盖附件', () => {
  const workflow = readFileSync('.github/workflows/release.yml', 'utf8');
  const script = workflow.split('        run: |\n').at(-1);
  for (const exists of [false, true]) {
    const output = execFileSync('bash', ['-ec', `
      gh() {
        if [[ "$1 $2" == "release view" ]]; then return ${exists ? 0 : 1}; fi
        echo "$@"
      }
      ${script}
    `], { encoding: 'utf8', env: { GITHUB_REF_NAME: 'v1.2.3' } });
    assert.ok(output.startsWith(`release ${exists ? 'upload' : 'create'} v1.2.3 `));
    assert.equal(output.includes('--clobber'), exists);
    assert.match(output, /\.tar\.gz .*\.tar\.gz\.sha256/);
  }
});
