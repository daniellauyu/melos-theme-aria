import { readFileSync, readdirSync, statSync } from 'node:fs';
import { it } from 'node:test';
import assert from 'node:assert/strict';

it('清单、代码入口及资源与版本一致', () => {
  const theme = JSON.parse(readFileSync('theme.json', 'utf8'));
  assert.equal(theme.version, JSON.parse(readFileSync('package.json', 'utf8')).version);
  assert.equal(theme.themeApiVersion, 1);
  for (const file of [theme.entry, theme.style, ...theme.assets.map(x => 'public/' + x)]) {
    assert.ok(statSync(file).isDirectory() || statSync(file).size > 0);
  }
});
it('组件依赖留在主题内或使用 Melos 公开接口', () => {
  for (const file of readdirSync('src').filter(x => x.endsWith('.astro') || x.endsWith('.ts'))) {
    const text = readFileSync('src/' + file, 'utf8');
    for (const [, path] of text.matchAll(/from ['"]([^'"]+)['"]/g)) {
      if (/^\.\/[\w-]+(?:\.ts)?$/u.test(path)) {
        assert.ok(statSync('src/' + (path.endsWith('.ts') ? path : path + '.ts')).isFile());
        continue;
      }
      assert.match(path, /^(?:@melos\/(?:theme|layout|admin|settings)|\.\/[\w-]+\.astro)$/, file);
    }
  }
});
