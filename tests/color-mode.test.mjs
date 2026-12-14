import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const themeRoot = fileURLToPath(new URL('..', import.meta.url));

describe('Aria', () => {
  it('客户端初始化脚本、交互脚本与主题资源清单保持一致', () => {
    const initScript = readFileSync(join(themeRoot, 'public/aria-theme-init.js'), 'utf8');
    const themeScript = readFileSync(join(themeRoot, 'public/aria-theme.js'), 'utf8');
    const assets = JSON.parse(readFileSync(join(themeRoot, 'theme.json'))).assets;

    assert.ok(initScript.includes("saved === 'auto'"));
    assert.ok(initScript.includes('data-mode-pref'));
    assert.ok(initScript.includes('prefers-color-scheme: dark'));

    assert.ok(themeScript.includes('data-aria-mode-option'));
    assert.ok(themeScript.includes('data-aria-mode-menu'));
    assert.ok(themeScript.includes('prefers-color-scheme: dark'));
    assert.ok(themeScript.includes("window.addEventListener('storage'"));

    assert.ok(assets.includes('aria-theme-init.js'));
  });

  for (const [current,legacy,expected,preview] of [
    [undefined, 'dark', 'dark'],
    ['light', 'dark', 'light'],
    ['dark', 'dark', 'light', true],
  ]) it(preview ? '预览应用表单颜色并保留浏览器原有偏好' : '首屏将旧版外观偏好迁移到 Aria，并优先采用已有的 Aria 偏好', () => {
    const storage = new Map([['melos_joe_mode', legacy]]);
    if (current) storage.set('melos_aria_mode', current);
    const attrs = new Map();
    if (preview) {
      attrs.set('data-theme-preview', '');
      attrs.set('data-color-mode', 'light');
    }
    const init = readFileSync(join(themeRoot, 'public/aria-theme-init.js'), 'utf8');
    runInNewContext(init, {
      window: {},
      localStorage: {
        getItem: (key) => storage.get(key) ?? null,
        setItem: (key, value) => storage.set(key, value),
        removeItem: (key) => storage.delete(key),
      },
      document: {
        documentElement: {
          getAttribute: (name) => attrs.get(name) ?? null,
          setAttribute: (name, value) => attrs.set(name, value),
          removeAttribute: (name) => attrs.delete(name),
          style: {},
        },
        querySelector: () => null,
      },
    });
    assert.equal(storage.get('melos_aria_mode'), preview ? current : expected);
    assert.equal(storage.has('melos_joe_mode'), Boolean(preview));
    assert.equal(attrs.get('data-mode-pref'), expected);
  });

  it('外观菜单支持方向键、Home/End、Esc 恢复焦点，且 Tab 失焦离开后关闭并停止拦截方向键', () => {
    const script = readFileSync(join(themeRoot, 'public/aria-theme.js'), 'utf8');
    const listeners = new Map();
    class FakeElement {
      constructor(tag, attrs = {}) {
        this.tagName = tag;
        this.attrs = new Map(Object.entries(attrs));
        this.children = [];
        this.parent = null;
        this.classes = new Set();
        this.hidden = false;
        this.style = { setProperty() {}, removeProperty() {} };
        this.dataset = {};
      }
      addChild(el) { el.parent = this; this.children.push(el); return el; }
      getAttribute(k) { return this.attrs.get(k) ?? null; }
      setAttribute(k, v) { this.attrs.set(k, String(v)); }
      removeAttribute(k) { this.attrs.delete(k); }
      hasAttribute(k) { return this.attrs.has(k); }
      contains(target) {
        if (!target) return false;
        if (target === this) return true;
        return this.children.some((c) => c.contains(target));
      }
      closest(sel) {
        let cur = this;
        while (cur) {
          if (matches(cur, sel)) return cur;
          cur = cur.parent;
        }
        return null;
      }
      querySelectorAll(sel) {
        const out = [];
        const walk = (n) => {
          for (const c of n.children) {
            if (matches(c, sel)) out.push(c);
            walk(c);
          }
        };
        walk(this);
        return out;
      }
      querySelector(sel) { return this.querySelectorAll(sel)[0] ?? null; }
      focus() { doc.activeElement = this; }
      addEventListener() {}
      get classList() {
        return {
          add: (...c) => c.forEach((x) => this.classes.add(x)),
          remove: (...c) => c.forEach((x) => this.classes.delete(x)),
          contains: (c) => this.classes.has(c),
          toggle: (c, force) => (force === undefined ? !this.classes.has(c) : force) ? (this.classes.add(c), true) : (this.classes.delete(c), false),
        };
      }
    }
    const matches = (el, sel) => {
      if (sel === '[data-aria-mode-picker].is-open') return el.hasAttribute('data-aria-mode-picker') && el.classes.has('is-open');
      if (sel === '[data-aria-mode-picker]') return el.hasAttribute('data-aria-mode-picker');
      if (sel === '[data-aria-mode-menu]') return el.hasAttribute('data-aria-mode-menu');
      if (sel === '[data-aria-mode-toggle]') return el.hasAttribute('data-aria-mode-toggle');
      if (sel === '[data-aria-mode-option]') return el.hasAttribute('data-aria-mode-option');
      return false;
    };

    const root = new FakeElement('html');
    const body = root.addChild(new FakeElement('body'));
    const picker = body.addChild(new FakeElement('div', { 'data-aria-mode-picker': '' }));
    const toggle = picker.addChild(new FakeElement('button', { 'data-aria-mode-toggle': '', 'aria-expanded': 'false' }));
    const menu = picker.addChild(new FakeElement('div', { 'data-aria-mode-menu': '' }));
    menu.hidden = true;
    const optAuto = menu.addChild(new FakeElement('button', { 'data-aria-mode-option': 'auto' }));
    const optLight = menu.addChild(new FakeElement('button', { 'data-aria-mode-option': 'light' }));
    const optDark = menu.addChild(new FakeElement('button', { 'data-aria-mode-option': 'dark' }));
    const outside = body.addChild(new FakeElement('a', { href: '/' }));

    const doc = {
      documentElement: root,
      body,
      activeElement: toggle,
      readyState: 'complete',
      querySelector: (s) => root.querySelector(s),
      querySelectorAll: (s) => root.querySelectorAll(s),
      getElementById: () => null,
      addEventListener: (type, fn) => {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(fn);
      },
    };
    const dispatch = (type, event) => {
      let prevented = false;
      const ev = { ...event, preventDefault: () => { prevented = true; } };
      for (const fn of listeners.get(type) ?? []) fn(ev);
      return prevented;
    };

    runInNewContext(script, {
      window: {
        addEventListener: () => {},
        matchMedia: () => ({ matches: false, addEventListener: () => {} }),
        innerHeight: 900,
        scrollY: 0,
      },
      document: doc,
      Element: FakeElement,
      HTMLElement: FakeElement,
      localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
      requestAnimationFrame: () => 0,
      ResizeObserver: class { observe() {} },
      IntersectionObserver: class { observe() {} },
      setInterval: () => 0,
    });

    // Click toggle to open menu
    dispatch('click', { target: toggle });
    assert.equal(menu.hidden, false);
    assert.equal(picker.classList.contains('is-open'), true);
    assert.equal(toggle.getAttribute('aria-expanded'), 'true');

    // ArrowDown / ArrowUp / End / Home inside menu
    optAuto.focus();
    assert.equal(dispatch('keydown', { key: 'ArrowDown', target: optAuto }), true);
    assert.equal(doc.activeElement, optLight);
    assert.equal(dispatch('keydown', { key: 'End', target: optLight }), true);
    assert.equal(doc.activeElement, optDark);
    assert.equal(dispatch('keydown', { key: 'Home', target: optDark }), true);
    assert.equal(doc.activeElement, optAuto);
    assert.equal(dispatch('keydown', { key: 'ArrowUp', target: optAuto }), true);
    assert.equal(doc.activeElement, optDark);

    // Escape closes menu and restores focus to trigger
    assert.equal(dispatch('keydown', { key: 'Escape', target: optDark }), true);
    assert.equal(menu.hidden, true);
    assert.equal(doc.activeElement, toggle);

    // Reopen, then Tab focusout to outside element closes menu & stops intercepting ArrowDown
    dispatch('click', { target: toggle });
    assert.equal(menu.hidden, false);
    outside.focus();
    dispatch('focusout', { target: optDark, relatedTarget: outside });
    assert.equal(menu.hidden, true);
    assert.equal(picker.classList.contains('is-open'), false);
    assert.equal(dispatch('keydown', { key: 'ArrowDown', target: outside }), false);
  });
});
