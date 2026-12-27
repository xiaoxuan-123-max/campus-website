/* ==========================================================================
   校园综合网站 · 公共脚本 common.js
   维护：刘绍杰｜ES6+ 原生 JavaScript，无第三方依赖
   提供：window.Campus（dom / format / store / ui / chrome / utils）
   ========================================================================== */
(function (window, document) {
  'use strict';

  var Campus = window.Campus = window.Campus || {};

  /* ---------- 基础工具 ---------- */
  var utils = Campus.utils = {
    uid: function (prefix) {
      var randomPart;
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        randomPart = window.crypto.randomUUID();
      } else {
        randomPart = Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
      }
      return (prefix || 'id') + '_' + randomPart;
    },
    debounce: function (fn, wait) {
      var timer = null;
      return function () {
        var context = this;
        var args = arguments;
        window.clearTimeout(timer);
        timer = window.setTimeout(function () { fn.apply(context, args); }, wait);
      };
    },
    clone: function (value) {
      return JSON.parse(JSON.stringify(value));
    }
  };

  /* ---------- DOM 查询与转义 ---------- */
  var dom = Campus.dom = {
    qs: function (selector, root) {
      return (root || document).querySelector(selector);
    },
    qsa: function (selector, root) {
      return Array.prototype.slice.call((root || document).querySelectorAll(selector));
    },
    escapeHtml: function (value) {
      if (value === null || value === undefined) return '';
      return String(value).replace(/[&<>"']/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
      });
    }
  };

  /* ---------- 日期与敏感信息格式化 ---------- */
  var format = Campus.format = {
    pad: function (n) { return String(n).padStart(2, '0'); },
    dateTime: function (value) {
      if (!value) return '—';
      var date;
      if (value instanceof Date) {
        date = value;
      } else {
        var text = String(value).trim();
        if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(text)) text = text.replace(' ', 'T');
        date = new Date(text);
      }
      if (isNaN(date.getTime())) return String(value);
      return date.getFullYear() + '-' + format.pad(date.getMonth() + 1) + '-' + format.pad(date.getDate()) +
        ' ' + format.pad(date.getHours()) + ':' + format.pad(date.getMinutes());
    },
    date: function (value) {
      return format.dateTime(value).slice(0, 10);
    },
    maskPhone: function (phone) {
      var digits = String(phone || '').replace(/\D/g, '');
      if (digits.length === 11) return digits.slice(0, 3) + '****' + digits.slice(-4);
      return String(phone || '—');
    }
  };

  /* ---------- 本地存储封装：读取失败回退种子，写入失败降级内存 ---------- */
  var memoryFallback = Object.create(null);
  var recoveryFlag = false;

  function readStore(key, fallbackFactory) {
    var raw = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch (error) {
      recoveryFlag = true;
      raw = null;
    }
    if (raw === null && Object.prototype.hasOwnProperty.call(memoryFallback, key)) {
      raw = memoryFallback[key];
    }
    if (raw === null) {
      return utils.clone(typeof fallbackFactory === 'function' ? fallbackFactory() : []);
    }
    try {
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new TypeError('Campus store expects an array');
      return parsed;
    } catch (error) {
      recoveryFlag = true;
      return utils.clone(typeof fallbackFactory === 'function' ? fallbackFactory() : []);
    }
  }

  function writeStore(key, value) {
    var json;
    try {
      json = JSON.stringify(value);
    } catch (error) {
      return false;
    }
    memoryFallback[key] = json;
    try {
      window.localStorage.setItem(key, json);
      return true;
    } catch (error) {
      return false;
    }
  }

  function removeStore(key) {
    delete memoryFallback[key];
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch (error) {
      return false;
    }
  }

  var store = Campus.store = {
    read: readStore,
    write: writeStore,
    remove: removeStore,
    consumeRecovery: function () {
      var flag = recoveryFlag;
      recoveryFlag = false;
      return flag;
    }
  };

  /* ---------- 交互反馈：Toast 与确认弹层 ---------- */
  function toast(message, type) {
    var region = document.getElementById('toastRegion');
    if (!region) return;
    var tone = type || 'info';
    var icons = { success: '✓', warning: '!', error: '×', info: 'i' };
    var node = document.createElement('div');
    node.className = 'toast toast--' + tone;
    node.setAttribute('role', tone === 'error' ? 'alert' : 'status');

    var icon = document.createElement('span');
    icon.className = 'toast__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = icons[tone] || icons.info;

    var text = document.createElement('span');
    text.className = 'toast__text';
    text.textContent = message;

    node.appendChild(icon);
    node.appendChild(text);
    while (region.children.length >= 3) region.removeChild(region.firstElementChild);
    region.appendChild(node);

    window.setTimeout(function () {
      node.classList.add('is-leaving');
      window.setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 260);
    }, tone === 'error' || tone === 'warning' ? 4200 : 3000);
  }

  var confirmDialog = null;
  var confirmResolver = null;

  function ensureConfirmDialog() {
    if (confirmDialog) return confirmDialog;
    var dialog = document.createElement('dialog');
    dialog.className = 'modal confirm-modal';
    dialog.id = 'campusConfirmDialog';
    dialog.setAttribute('aria-labelledby', 'confirmDialogTitle');
    dialog.setAttribute('aria-describedby', 'confirmDialogMessage');
    dialog.innerHTML =
      '<div class="modal__panel confirm-modal__panel">' +
        '<div class="confirm-modal__icon" aria-hidden="true">!</div>' +
        '<h2 class="confirm-modal__title" id="confirmDialogTitle"></h2>' +
        '<p class="confirm-modal__message" id="confirmDialogMessage"></p>' +
        '<div class="confirm-modal__actions">' +
          '<button class="btn btn--ghost" type="button" data-confirm-action="cancel"></button>' +
          '<button class="btn btn--danger" type="button" data-confirm-action="ok"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dialog);

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        settleConfirm(false);
        return;
      }
      var action = event.target.closest('[data-confirm-action]');
      if (action) settleConfirm(action.getAttribute('data-confirm-action') === 'ok');
    });
    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      settleConfirm(false);
    });
    confirmDialog = dialog;
    return dialog;
  }

  function settleConfirm(result) {
    if (!confirmResolver) return;
    var resolve = confirmResolver;
    confirmResolver = null;
    if (confirmDialog && confirmDialog.open) confirmDialog.close();
    document.body.classList.remove('modal-open');
    resolve(result);
  }

  function confirmAction(options) {
    var opts = options || {};
    var dialog = ensureConfirmDialog();
    if (confirmDialog.open) settleConfirm(false);
    dialog.querySelector('#confirmDialogTitle').textContent = opts.title || '请确认操作';
    dialog.querySelector('#confirmDialogMessage').textContent = opts.message || '';
    var cancelBtn = dialog.querySelector('[data-confirm-action="cancel"]');
    var okBtn = dialog.querySelector('[data-confirm-action="ok"]');
    cancelBtn.textContent = opts.cancelText || '取消';
    okBtn.textContent = opts.confirmText || '确认';
    okBtn.className = 'btn ' + (opts.danger === false ? 'btn--primary' : 'btn--danger');
    document.body.classList.add('modal-open');
    dialog.showModal();
    window.setTimeout(function () { cancelBtn.focus(); }, 0);
    return new Promise(function (resolve) { confirmResolver = resolve; });
  }

  /* ---------- 滚动出现观察器 ---------- */
  var revealObserver = null;
  function revealInit(root) {
    var scope = root || document;
    var items = dom.qsa('.reveal:not(.is-visible)', scope);
    if (!items.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof window.IntersectionObserver !== 'function') {
      items.forEach(function (item) { item.classList.add('is-visible'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new window.IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    }
    items.forEach(function (item) { revealObserver.observe(item); });
  }

  Campus.ui = {
    toast: toast,
    confirm: confirmAction,
    reveal: revealInit
  };

  /* ---------- 公共页头、导航高亮、返回顶部 ---------- */
  var chrome = Campus.chrome = {
    init: function () {
      var header = dom.qs('.site-header');
      if (!header) return;
      var toggle = dom.qs('.nav-toggle', header);
      var nav = dom.qs('#primaryNav', header);
      var page = document.body.getAttribute('data-page') || '';

      dom.qsa('.nav-link', header).forEach(function (link) {
        var active = link.getAttribute('data-nav') === page;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });

      function closeNav() {
        if (!toggle) return;
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '打开主导航');
      }
      if (toggle && nav) {
        toggle.addEventListener('click', function () {
          var willOpen = !header.classList.contains('nav-open');
          header.classList.toggle('nav-open', willOpen);
          toggle.setAttribute('aria-expanded', String(willOpen));
          toggle.setAttribute('aria-label', willOpen ? '关闭主导航' : '打开主导航');
        });
        nav.addEventListener('click', function (event) {
          if (event.target.closest('a')) closeNav();
        });
        document.addEventListener('click', function (event) {
          if (header.classList.contains('nav-open') && !header.contains(event.target)) closeNav();
        });
        document.addEventListener('keydown', function (event) {
          if (event.key === 'Escape' && header.classList.contains('nav-open')) {
            closeNav();
            toggle.focus();
          }
        });
        window.addEventListener('resize', function () {
          if (window.innerWidth > 768) closeNav();
        });
      }

      var backTop = dom.qs('.back-to-top');
      var ticking = false;
      function updateScrollState() {
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        header.classList.toggle('is-scrolled', y > 8);
        if (backTop) backTop.classList.toggle('is-visible', y > 420);
        ticking = false;
      }
      window.addEventListener('scroll', function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateScrollState);
        }
      }, { passive: true });
      updateScrollState();

      if (backTop) {
        backTop.addEventListener('click', function () {
          var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
          var brand = dom.qs('.brand', header);
          if (brand) brand.focus({ preventScroll: true });
        });
      }

      dom.qsa('[data-current-year]').forEach(function (node) {
        node.textContent = String(new Date().getFullYear());
      });

      revealInit(document);
    }
  };

  chrome.init();
})(window, document);
