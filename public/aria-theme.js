// Melos Aria 主题交互：日间/夜间/跟随系统三态菜单、阅读进度条、代码块复制/折叠、人生倒计时、外链与目录高亮。
(function () {
  var STORAGE_KEY = 'melos_aria_mode';
  var root = document.documentElement;
  var preview = root.hasAttribute('data-theme-preview');
  var body = document.body;
  var favicon = document.querySelector('link[rel="icon"][data-favicon-dark]');
  var systemQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var stickyHeader = document.querySelector('.aria-header:not(.is-static)');
  if (!stickyHeader) body.style.setProperty('--aria-sticky-header-height', '0px');
  if (stickyHeader && 'ResizeObserver' in window) {
    function updateAsideOffset() {
      body.style.setProperty('--aria-sticky-header-height', Math.ceil(stickyHeader.getBoundingClientRect().height) + 'px');
    }
    updateAsideOffset();
    new ResizeObserver(updateAsideOffset).observe(stickyHeader);
  }

  // Keep the header available while a slow same-tab navigation loads.
  var pageSkeleton = document.querySelector('[data-aria-page-skeleton]');
  if (pageSkeleton && !preview) {
    var showSkeletonTimer;
    var clearSkeletonTimer;
    function clearPageSkeleton() {
      clearTimeout(showSkeletonTimer);
      clearTimeout(clearSkeletonTimer);
      pageSkeleton.hidden = true;
      pageSkeleton.parentElement.removeAttribute('data-navigating');
      pageSkeleton.parentElement.removeAttribute('aria-busy');
    }
    window.addEventListener('pageshow', clearPageSkeleton);
    window.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var link = event.target instanceof Element && event.target.closest('a[href]');
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      var target;
      try { target = new URL(link.href); } catch (_) { return; }
      if (target.origin !== location.origin || /^\/(?:api|admin)(?:\/|$)/.test(target.pathname)
          || (target.pathname === location.pathname && target.search === location.search)) return;
      clearPageSkeleton();
      showSkeletonTimer = setTimeout(function () {
        var bounds = pageSkeleton.parentElement.getBoundingClientRect();
        pageSkeleton.style.left = bounds.left + 'px';
        pageSkeleton.style.width = bounds.width + 'px';
        pageSkeleton.hidden = false;
        pageSkeleton.parentElement.setAttribute('data-navigating', '');
        pageSkeleton.parentElement.setAttribute('aria-busy', 'true');
        clearSkeletonTimer = setTimeout(clearPageSkeleton, 12000);
      }, 180);
    });
  }

  function readSavedPref() {
    if (preview) return null;
    try {
      var val = localStorage.getItem(STORAGE_KEY);
      if (val === 'auto' || val === 'light' || val === 'dark') return val;
    } catch (_) {}
    return null;
  }

  function defaultPref() {
    var attr = (body && body.getAttribute('data-color-mode')) || root.getAttribute('data-color-mode') || 'auto';
    return attr === 'light' || attr === 'dark' ? attr : 'auto';
  }

  function resolveEffective(pref) {
    if (pref === 'dark') return 'dark';
    if (pref === 'light') return 'light';
    return systemQuery && systemQuery.matches ? 'dark' : 'light';
  }

  function modeLabel(pref, effective) {
    if (pref === 'auto') {
      return '外观模式：跟随系统（当前' + (effective === 'dark' ? '夜间' : '日间') + '）';
    }
    return pref === 'dark' ? '外观模式：夜间模式' : '外观模式：日间模式';
  }

  var currentPref = root.getAttribute('data-mode-pref') || readSavedPref() || defaultPref();

  function applyPref(pref) {
    currentPref = pref === 'light' || pref === 'dark' ? pref : 'auto';
    var effective = resolveEffective(currentPref);

    root.setAttribute('data-mode-pref', currentPref);
    if (effective === 'dark') {
      root.setAttribute('data-mode', 'dark');
    } else {
      root.removeAttribute('data-mode');
    }
    root.style.colorScheme = effective;

    if (favicon) {
      var icon = effective === 'dark' ? favicon.dataset.faviconDark : favicon.dataset.faviconLight;
      if (icon && favicon.getAttribute('href') !== icon) favicon.setAttribute('href', icon);
    }

    var label = modeLabel(currentPref, effective);
    document.querySelectorAll('[data-aria-mode-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    });
    document.querySelectorAll('[data-aria-mode-option]').forEach(function (opt) {
      var active = opt.getAttribute('data-aria-mode-option') === currentPref;
      opt.classList.toggle('is-active', active);
      opt.setAttribute('aria-checked', String(active));
    });
  }

  function closeAllModeMenus(restoreFocus) {
    document.querySelectorAll('[data-aria-mode-picker]').forEach(function (picker) {
      var menu = picker.querySelector('[data-aria-mode-menu]');
      var trigger = picker.querySelector('[data-aria-mode-toggle]');
      var wasOpen = Boolean(menu && !menu.hidden);
      if (menu) menu.hidden = true;
      if (trigger) {
        trigger.setAttribute('aria-expanded', 'false');
        if (restoreFocus && wasOpen && trigger instanceof HTMLElement) trigger.focus();
      }
      picker.classList.remove('is-open');
    });
  }

  function openModeMenu(picker) {
    closeAllModeMenus(false);
    var menu = picker.querySelector('[data-aria-mode-menu]');
    var trigger = picker.querySelector('[data-aria-mode-toggle]');
    if (!menu || !trigger) return;
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    picker.classList.add('is-open');
  }

  applyPref(currentPref);

  if (systemQuery && typeof systemQuery.addEventListener === 'function') {
    systemQuery.addEventListener('change', function () {
      if (currentPref === 'auto') applyPref('auto');
    });
  }

  window.addEventListener('storage', function (event) {
    if (preview) return;
    if (event.key === STORAGE_KEY || event.key === null) {
      applyPref(readSavedPref() || defaultPref());
    }
  });

  document.addEventListener('focusout', function (e) {
    var picker = e.target instanceof Element && e.target.closest('[data-aria-mode-picker].is-open');
    if (picker && !picker.contains(e.relatedTarget)) closeAllModeMenus(false);
  });

  document.addEventListener('keydown', function (e) {
    var openPicker = document.querySelector('[data-aria-mode-picker].is-open');
    if (!openPicker || !openPicker.contains(e.target)) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAllModeMenus(true);
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
      var items = Array.prototype.slice.call(openPicker.querySelectorAll('[data-aria-mode-option]'));
      if (!items.length) return;
      e.preventDefault();
      var idx = items.indexOf(document.activeElement);
      var nextIdx = 0;
      if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = items.length - 1;
      else if (e.key === 'ArrowDown') nextIdx = idx >= 0 ? (idx + 1) % items.length : 0;
      else if (e.key === 'ArrowUp') nextIdx = idx >= 0 ? (idx - 1 + items.length) % items.length : items.length - 1;
      if (items[nextIdx] instanceof HTMLElement) items[nextIdx].focus();
    }
  });

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;

    var optBtn = target.closest('[data-aria-mode-option]');
    if (optBtn) {
      var next = optBtn.getAttribute('data-aria-mode-option') || 'auto';
      applyPref(next);
      if (!preview) try {
        localStorage.setItem(STORAGE_KEY, currentPref);
      } catch (_) {}
      closeAllModeMenus(true);
      return;
    }

    var toggleBtn = target.closest('[data-aria-mode-toggle]');
    if (toggleBtn) {
      var picker = toggleBtn.closest('[data-aria-mode-picker]');
      if (picker) {
        if (picker.classList.contains('is-open')) {
          closeAllModeMenus(false);
        } else {
          openModeMenu(picker);
        }
      }
      return;
    }

    if (!target.closest('[data-aria-mode-picker]')) {
      closeAllModeMenus(false);
    }

    if (target.closest('[data-aria-back-top]')) {
      window.scrollTo({ top: 0, behavior: reducedMotion && reducedMotion.matches ? 'instant' : 'smooth' });
      return;
    }

  });

  // 工具栏放在滚动区域之外，长行与折叠都不会遮住按钮。
  var collapseMax = Number(body.getAttribute('data-cb-collapse') || '0');
  var allowCopy = body.getAttribute('data-code-copy') !== '0';
  document.querySelectorAll('.prose pre').forEach(function (pre, index) {
    if (pre.hasAttribute('data-melos-diagram') || pre.closest('.melos-diagram')) return;
    var foldable = collapseMax > 0 && pre.scrollHeight > collapseMax + 40;
    if (!allowCopy && !foldable) return;
    var frame = document.createElement('div');
    frame.className = 'aria-code-frame';
    var actions = document.createElement('div');
    actions.className = 'aria-code-actions';
    if (pre.dataset.lang) {
      var language = document.createElement('span');
      language.textContent = pre.dataset.lang;
      actions.append(language);
    }
    pre.id = pre.id || 'aria-code-' + index;
    pre.before(frame);
    frame.append(actions, pre);
    function action(name, label) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = name;
      button.textContent = label;
      button.setAttribute('aria-controls', pre.id);
      actions.appendChild(button);
      return button;
    }
    if (foldable) {
      var toggle = action('aria-expand-code', '展开代码');
      function setExpanded(expanded) {
        pre.classList.toggle('is-collapsed', !expanded);
        pre.style.maxHeight = expanded ? '' : collapseMax + 'px';
        toggle.textContent = expanded ? '收起代码' : '展开代码';
        toggle.setAttribute('aria-expanded', String(expanded));
      }
      setExpanded(false);
      toggle.addEventListener('click', function () {
        setExpanded(toggle.getAttribute('aria-expanded') !== 'true');
      });
    }
    if (allowCopy) {
      var copy = action('aria-copy-code', '复制');
      copy.setAttribute('data-copy-code', '');
      copy.setAttribute('aria-live', 'polite');
    }
  });

  // 按站点配置决定正文外链是否新标签打开
  if (body && body.getAttribute('data-link-blank') === '1') {
    document.querySelectorAll('.prose a[href^="http://"], .prose a[href^="https://"]').forEach(function (a) {
      a.setAttribute('target', '_blank');
      var rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
      if (rel.indexOf('noopener') === -1) rel.push('noopener');
      if (rel.indexOf('noreferrer') === -1) rel.push('noreferrer');
      a.setAttribute('rel', rel.join(' '));
    });
  }

  // 窄屏优先展示内容组件，组内仍按后台排序。
  document.querySelectorAll('.aria-aside').forEach(function (aside) {
    var asideCards = Array.from(aside.querySelectorAll('.aside-card:not(.toc-card)'));
    var primaryCards = asideCards.filter(function (card) {
      return !card.matches('[data-aside-low-priority], .aria-site-stats-card');
    }).slice(0, 2);
    var extraCards = asideCards.filter(function (card) { return !primaryCards.includes(card); });
    if (extraCards.length && asideCards.length > 1) {
      var more = document.createElement('button');
      more.type = 'button';
      more.className = 'aria-aside-toggle';
      extraCards.forEach(function (card) {
        card.classList.add('aria-aside-extra');
      });
      function expandAside(expanded) {
        more.setAttribute('aria-expanded', String(expanded));
        more.textContent = expanded ? '收起侧栏' : '展开更多侧栏内容（' + extraCards.length + '）';
      }
      expandAside(false);
      more.addEventListener('click', function () {
        expandAside(more.getAttribute('aria-expanded') !== 'true');
      });
      extraCards[0].before(more);
    }
  });

  // 两个侧栏按各自高度停靠，最远只走到正文底部。
  var contentColumn = document.querySelector('.aria-container > .aria-main');
  var sidebars = Array.from(document.querySelectorAll('.aria-container > .aria-aside')).map(function (aside) {
    return { element: aside, height: 0, follows: false, shift: 0 };
  });
  if (contentColumn && sidebars.length) {
    var sidebarFrame = 0;
    var sidebarGeometryDirty = true;
    var sidebarTopInset = 20;

    function positionSidebars() {
      sidebarFrame = 0;
      if (sidebarGeometryDirty) {
        sidebarGeometryDirty = false;
        sidebarTopInset = 20 + (stickyHeader ? stickyHeader.offsetHeight : 0);
        sidebars.forEach(function (sidebar) {
          sidebar.follows = getComputedStyle(sidebar.element).getPropertyValue('--aria-sidebar-follows').trim() === '1';
          sidebar.height = sidebar.element.getBoundingClientRect().height;
        });
      }

      var contentBounds = contentColumn.getBoundingClientRect();
      var bottomInset = window.innerHeight - 20;
      sidebars.forEach(function (sidebar) {
        var shift = 0;
        if (sidebar.follows && sidebar.height) {
          var maxShift = Math.max(0, contentBounds.height - sidebar.height);
          var pinTop = Math.min(sidebarTopInset, bottomInset - sidebar.height);
          // 在两个停靠点之间保留当前位置。向下先露出最后一张卡，反向再回到顶栏下方。
          var lower = pinTop - contentBounds.top;
          var upper = sidebarTopInset - contentBounds.top;
          var desired = Math.min(Math.max(sidebar.shift, lower), upper);
          shift = Math.max(0, Math.min(maxShift, desired));
        }
        if (shift !== sidebar.shift) {
          sidebar.shift = shift;
          sidebar.element.style.setProperty('--aria-sidebar-shift', shift + 'px');
        }
      });
    }

    function scheduleSidebars() {
      if (!sidebarFrame) sidebarFrame = window.requestAnimationFrame(positionSidebars);
    }

    function measureSidebars() {
      sidebarGeometryDirty = true;
      scheduleSidebars();
    }

    window.addEventListener('scroll', scheduleSidebars, { passive: true });
    window.addEventListener('resize', measureSidebars);
    if ('ResizeObserver' in window) {
      var sidebarObserver = new ResizeObserver(measureSidebars);
      sidebarObserver.observe(contentColumn);
      sidebars.forEach(function (sidebar) { sidebarObserver.observe(sidebar.element); });
      if (stickyHeader) sidebarObserver.observe(stickyHeader);
    }
    measureSidebars();
  }

  // 顶部阅读进度条与返回顶部按钮
  var progressBar = document.getElementById('aria-progress-bar');
  var backTop = document.querySelector('[data-aria-back-top]');
  var prose = document.querySelector('[data-reading-id]');
  var focusToggle = document.querySelector('[data-reading-focus]');
  if (prose && focusToggle) {
    focusToggle.hidden = false;
    function setFocusMode(enabled) {
      // 以视口顶部所在段落为基准，避免重排后跳到其他章节。
      var inset = stickyHeader ? stickyHeader.offsetHeight : 0;
      var anchor = document.elementFromPoint(prose.getBoundingClientRect().left + 10, inset + 32);
      var block = anchor && anchor.closest('[data-reading-id] > *');
      var top = block && block.getBoundingClientRect().top;
      body.classList.toggle('aria-reading-focus', enabled);
      focusToggle.setAttribute('aria-pressed', String(enabled));
      focusToggle.title = enabled ? '退出专注阅读 (Esc)' : '专注阅读';
      if (block) {
        var newInset = stickyHeader ? stickyHeader.offsetHeight : 0;
        window.scrollBy({ top: block.getBoundingClientRect().top - top + inset - newInset, behavior: 'instant' });
      }
      scheduleScroll();
    }
    focusToggle.addEventListener('click', function () {
      setFocusMode(!body.classList.contains('aria-reading-focus'));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || event.defaultPrevented || !body.classList.contains('aria-reading-focus')) return;
      if (document.querySelector('dialog[open]') || (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]'))) return;
      setFocusMode(false);
    });
  }
  var tools = prose && document.querySelector('.aria-float-actions');
  var sections = new Map();
  document.querySelectorAll('.toc-link, .mobile-toc-list a').forEach(function (link) {
    var heading = document.getElementById(link.hash.slice(1));
    if (!heading) return;
    if (!sections.has(heading)) sections.set(heading, []);
    sections.get(heading).push(link);
  });
  var headings = Array.from(sections.keys());
  var current;
  function highlight(offset, finished) {
    if (!headings.length) return;
    var low = 0, high = headings.length;
    while (low < high) {
      var mid = (low + high) >>> 1;
      if (headings[mid].getBoundingClientRect().top <= offset + 2) low = mid + 1;
      else high = mid;
    }
    var next = headings[finished ? headings.length - 1 : low - 1];
    if (current === next) return;
    if (current) sections.get(current).forEach(function (link) {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    });
    current = next;
    if (current) sections.get(current).forEach(function (link) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'location');
      var list = link.closest('.toc-list');
      if (!list || list.matches(':focus-visible, :has(:focus-visible)')) return;
      var rect = link.getBoundingClientRect(), bounds = list.getBoundingClientRect();
      if (rect.top < bounds.top || rect.bottom > bounds.bottom) {
        list.scrollTop += rect.top - bounds.top - list.clientHeight / 2;
      }
    });
  }

  function readingRange() {
    var offset = (stickyHeader ? Math.ceil(stickyHeader.getBoundingClientRect().height) : 0) + 15;
    var rect = prose && prose.getBoundingClientRect();
    var start = rect ? rect.top + window.scrollY - offset : 0;
    var end = (rect ? rect.bottom + window.scrollY : root.scrollHeight) - window.innerHeight;
    if (tools && window.innerWidth <= 640) end += tools.offsetHeight;
    var ratio = end <= start ? Number(window.scrollY >= end) : (window.scrollY - start) / (end - start);
    return { start: start, end: end, offset: offset, ratio: Math.min(1, Math.max(0, ratio)) };
  }

  // 只在本机保留最近 20 篇未读完的文章。锚点及浏览器自带的历史恢复优先。
  function setupResume() {
    var key = 'melos_aria_reading';
    var id = prose.dataset.readingId, version = prose.dataset.readingVersion;
    function records() {
      var data = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(data) ? data.filter(function (row) {
        return row && Number.isFinite(row.ratio) && row.ratio > 0 && row.ratio < 1;
      }) : [];
    }
    function save() {
      var range = readingRange();
      if (range.ratio === 0 || range.end - range.start < window.innerHeight) return;
      try {
        var rows = records().filter(function (row) { return row.id !== id; });
        if (range.ratio < 1) rows.unshift({ id: id, version: version, ratio: range.ratio });
        localStorage.setItem(key, JSON.stringify(rows.slice(0, 20)));
      } catch (_) {}
    }
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });
    if (location.hash || window.scrollY) return;
    var previous;
    try { previous = records().find(function (row) { return row.id === id && row.version === version; }); }
    catch (_) { return; }
    if (!previous) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'aria-resume';
    button.textContent = '继续阅读 · ' + Math.round(previous.ratio * 100) + '%';
    button.addEventListener('click', function () {
      button.remove();
      var range = readingRange();
      window.scrollTo({ top: range.start + previous.ratio * (range.end - range.start), behavior: 'instant' });
      prose.tabIndex = -1;
      prose.focus({ preventScroll: true });
    });
    prose.before(button);
  }
  if (prose && !preview) setupResume();
  var pending = false;
  function updateScroll() {
    pending = false;
    var range = readingRange();
    if (backTop) backTop.classList.toggle('is-hidden', window.scrollY <= 0);
    if (progressBar) progressBar.style.width = (range.ratio * 100).toFixed(1) + '%';
    highlight(range.offset, range.ratio === 1 && window.scrollY > 0);
  }
  function scheduleScroll() {
    if (!pending) window.requestAnimationFrame(updateScroll);
    pending = true;
  }
  if (progressBar || backTop || headings.length) {
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll);
    if (window.ResizeObserver) {
      var observer = new ResizeObserver(scheduleScroll);
      observer.observe(body);
      if (stickyHeader) observer.observe(stickyHeader);
      if (prose) observer.observe(prose);
      if (tools) observer.observe(tools);
    }
    updateScroll();
  }

  // 人生倒计时卡片
  document.querySelectorAll('[data-aria-life-list]').forEach(function (lifeList) {
    var now = new Date();
    var dayPct = ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100;
    var weekDay = (now.getDay() + 6) % 7;
    var weekPct = ((weekDay + dayPct / 100) / 7) * 100;
    var daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    var monthPct = ((now.getDate() - 1 + dayPct / 100) / daysInMonth) * 100;
    var yearStart = new Date(now.getFullYear(), 0, 1).getTime();
    var yearEnd = new Date(now.getFullYear() + 1, 0, 1).getTime();
    var yearPct = ((now.getTime() - yearStart) / (yearEnd - yearStart)) * 100;
    var rows = [
      { label: '今日已过', pct: dayPct },
      { label: '本周已过', pct: weekPct },
      { label: '本月已过', pct: monthPct },
      { label: '今年已过', pct: yearPct },
    ];
    rows.forEach(function (r) {
      var wrap = document.createElement('div');
      var head = document.createElement('div');
      head.className = 'life-item-head';
      var s1 = document.createElement('span');
      s1.textContent = r.label;
      var s2 = document.createElement('span');
      s2.textContent = r.pct.toFixed(0) + '%';
      head.appendChild(s1);
      head.appendChild(s2);
      var bar = document.createElement('div');
      bar.className = 'life-bar';
      var fill = document.createElement('div');
      fill.className = 'life-bar-fill';
      fill.style.width = Math.min(100, Math.max(2, r.pct)).toFixed(1) + '%';
      bar.appendChild(fill);
      wrap.appendChild(head);
      wrap.appendChild(bar);
      lifeList.appendChild(wrap);
    });
  });

})();
