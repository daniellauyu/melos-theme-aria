for (const list of document.querySelectorAll('[data-sidebar-sort]')) {
  const status = list.parentElement?.querySelector('[data-sidebar-status]');
  const checkbox = (row) => row.querySelector('input[type=checkbox]');
  const rows = () => Array.from(list.querySelectorAll('[data-sidebar-card]'));
  const enabled = () => rows().filter(row => checkbox(row).checked);
  const firstDisabled = () => rows().find(row => !checkbox(row).checked) ?? null;
  let drag;
  let frame = 0;

  function announce(row) {
    if (status) {
      const label = row.querySelector('label span')?.textContent?.trim();
      const position = enabled().indexOf(row) + 1;
      status.textContent = position ? `${label}已移到第 ${position} 项` : `${label}已关闭`;
    }
  }

  function syncHandle(row) {
    const handle = row.querySelector('[data-sidebar-handle]');
    handle.hidden = false;
    handle.disabled = !checkbox(row).checked;
    return handle;
  }

  for (const row of rows()) {
    const input = checkbox(row);
    syncHandle(row);
    input.addEventListener('change', () => {
      const hadFocus = document.activeElement === input;
      // 开启的组件依次排列，关闭的组件留在列表末尾供重新开启。
      list.insertBefore(row, input.checked ? firstDisabled() : null);
      syncHandle(row);
      if (hadFocus) input.focus({ preventScroll: true });
      announce(row);
    });
  }

  function targetHandle(event) {
    return event.target instanceof Element ? event.target.closest('[data-sidebar-handle]') : null;
  }

  list.addEventListener('keydown', event => {
    const handle = targetHandle(event);
    if (event.key === 'Escape' && drag) {
      event.preventDefault();
      stop(true);
      return;
    }
    if (!handle || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const row = handle.closest('[data-sidebar-card]');
    const active = enabled();
    const index = active.indexOf(row);
    const target = event.key === 'ArrowUp' ? active[index - 1] : active[index + 1];
    if (!target) return;
    list.insertBefore(row, event.key === 'ArrowUp' ? target : target.nextElementSibling);
    handle.focus();
    announce(row);
  });

  function withinColumn(x) {
    const { left, right } = list.getBoundingClientRect();
    return x >= left - 24 && x <= right + 24;
  }

  function reorder() {
    if (!drag?.moving || !withinColumn(drag.x)) return;
    const { row, handle, y } = drag;
    const target = enabled().find(candidate => {
      const box = candidate.getBoundingClientRect();
      return candidate !== row && y < box.top + box.height / 2;
    }) ?? firstDisabled();
    if (target !== row.nextElementSibling) {
      list.insertBefore(row, target);
      handle.focus({ preventScroll: true });
    }
  }

  function autoscroll() {
    frame = 0;
    if (!drag?.moving || !withinColumn(drag.x)) return;
    const step = drag.y < 72 ? -9 : drag.y > window.innerHeight - 72 ? 9 : 0;
    if (!step) return;
    const before = window.scrollY;
    window.scrollBy(0, step);
    if (window.scrollY === before) return;
    reorder();
    frame = requestAnimationFrame(autoscroll);
  }

  function stop(cancel) {
    if (!drag) return;
    const { id, row, next, moving, handle } = drag;
    drag = undefined;
    cancelAnimationFrame(frame);
    frame = 0;
    if (list.hasPointerCapture(id)) list.releasePointerCapture(id);
    row.removeAttribute('data-sidebar-dragging');
    if (cancel && moving) list.insertBefore(row, next);
    if (moving && !cancel) announce(row);
    handle.focus({ preventScroll: true });
  }

  list.addEventListener('pointerdown', event => {
    const handle = targetHandle(event);
    if (!handle || event.button !== 0 || drag) return;
    const row = handle.closest('[data-sidebar-card]');
    event.preventDefault();
    handle.focus({ preventScroll: true });
    drag = { id: event.pointerId, row, handle, next: row.nextElementSibling,
      startY: event.clientY, x: event.clientX, y: event.clientY, moving: false };
    list.setPointerCapture(event.pointerId);
  });

  list.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (!drag.moving && Math.abs(drag.y - drag.startY) < 5) return;
    drag.moving = true;
    drag.row.setAttribute('data-sidebar-dragging', '');
    reorder();
    if (!frame) frame = requestAnimationFrame(autoscroll);
  });
  list.addEventListener('pointerup', event => {
    if (event.pointerId === drag?.id) stop(!withinColumn(event.clientX));
  });
  list.addEventListener('lostpointercapture', event => {
    if (event.pointerId === drag?.id) stop(true);
  });
}
