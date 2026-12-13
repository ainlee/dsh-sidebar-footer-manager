window.__ModuleLoader__.load({
  id: '@ainlee/dsh-sidebar-footer-manager',
  factory: (require) => {
    const module = { exports: {} }
    const exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

    const React = require('react')
    const { createElement: h, Fragment, useEffect, useRef, useState } = React

    const SLOT = 'sidebar.footer.action'
    const STYLE_ID = 'dsh-sidebar-footer-manager-style'
    const STORE_KEY = 'dsh-sidebar-footer-manager:prefs'

    const DEFAULT_PREFS = {
      mode: 'compact',
      gap: 4,
      rowHeight: 36,
      collapsible: true,
      collapsed: false,
    }

    const MESSAGES = {
      en: {
        title: 'Sidebar footer',
        mode: 'Mode',
        expanded: 'Expanded',
        compact: 'Compact',
        iconOnly: 'Icon only',
        gap: 'Gap',
        rowHeight: 'Row height',
        collapsible: 'Collapsible',
        collapse: 'Collapse footer area',
        expand: 'Expand footer area',
        settings: 'Footer layout settings',
        reset: 'Reset',
        hint: 'Applies to sidebar footer action area. Rail mode is left untouched.',
      },
      zh: {
        title: '側欄底部區塊',
        mode: '模式',
        expanded: '展開',
        compact: '緊湊',
        iconOnly: '僅圖示',
        gap: '間距',
        rowHeight: '列高',
        collapsible: '可折疊',
        collapse: '折疊底部區塊',
        expand: '展開底部區塊',
        settings: '底部區塊版面設定',
        reset: '重設',
        hint: '套用於側欄底部 action 區塊；窄欄（rail）模式不干預。',
      },
    }

    function detectLang() {
      const lang = String(globalThis.document?.documentElement?.lang || globalThis.navigator?.language || '').toLowerCase()
      return lang.startsWith('zh') ? 'zh' : 'en'
    }

    function t(key) {
      const lang = detectLang()
      return (MESSAGES[lang] && MESSAGES[lang][key]) || MESSAGES.en[key] || key
    }

    function loadPrefs() {
      try {
        const raw = globalThis.localStorage?.getItem(STORE_KEY)
        if (!raw) return Object.assign({}, DEFAULT_PREFS)
        const parsed = JSON.parse(raw)
        return Object.assign({}, DEFAULT_PREFS, (parsed && typeof parsed === 'object') ? parsed : {})
      } catch {
        return Object.assign({}, DEFAULT_PREFS)
      }
    }

    function savePrefs(prefs) {
      try { globalThis.localStorage?.setItem(STORE_KEY, JSON.stringify(prefs)) } catch {}
    }

    function cssText() {
      return [
        '.dshSfmHost{display:contents}',
        '.dshSfmBtn{box-sizing:border-box;width:36px;height:36px;min-height:36px;display:inline-flex;align-items:center;justify-content:center;border:0;background:transparent;color:var(--dsw-alias-label-secondary);border-radius:var(--dsw-radius-md,12px);cursor:pointer;padding:0;margin:2px;}',
        '.dshSfmBtn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
        '.dshSfmBtn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
        '.dshSfmBtn svg{width:16px;height:16px;display:block}',
        '.dshSfmBtn.isActive{color:var(--dsw-alias-brand-primary)}',
        '.dshSfmPanelWrap{position:fixed;z-index:10060;inset:0;background:transparent}',
        '.dshSfmPanel{position:fixed;left:12px;bottom:72px;width:min(320px,calc(100vw - 24px));background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#111);border:1px solid var(--dsw-alias-border-primary,rgba(0,0,0,.08));border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,.16);padding:14px;font-size:13px;line-height:18px}',
        '.dshSfmPanel h4{margin:0 0 10px;font-size:14px;line-height:20px;font-weight:600}',
        '.dshSfmRow{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0}',
        '.dshSfmRow label{color:var(--dsw-alias-label-secondary,#555);min-width:72px}',
        '.dshSfmRow select{min-width:120px;max-width:160px;border:1px solid var(--dsw-alias-border-primary,rgba(0,0,0,.12));background:var(--dsw-alias-bg-layer-2,#fff);color:inherit;border-radius:8px;padding:6px 8px;font:inherit}',
        '.dshSfmRow input[type="checkbox"]{width:16px;height:16px}',
        '.dshSfmHint{margin:10px 0 0;color:var(--dsw-alias-label-tertiary,#777);font-size:12px;line-height:17px}',
        '.dshSfmActions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}',
        '.dshSfmActionBtn{appearance:none;border:1px solid var(--dsw-alias-border-primary,rgba(0,0,0,.12));background:transparent;color:inherit;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer}',
        '.dshSfmActionBtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed{gap:var(--dsh-sfm-gap,4px) !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed > *{margin:0 !important}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > *:not(.dshSfmHost),[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > *:not(.dshSfmHost){min-height:var(--dsh-sfm-row-h,36px) !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > button,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > button,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > div > button,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > div > button{height:var(--dsh-sfm-row-h,36px) !important;min-height:var(--dsh-sfm-row-h,36px) !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshWebuiRestartEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartEntry{height:var(--dsh-sfm-row-h,36px) !important;margin:0 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch-label,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry > span{display:none !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch{width:36px !important;min-width:36px !important;max-width:36px !important;padding:0 !important;justify-content:center !important;gap:0 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartEntry{width:36px !important;min-width:36px !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteModeButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch{width:36px !important;min-width:36px !important;justify-content:center !important;gap:0 !important;padding:0 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshm-entry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dsn-launch{height:var(--dsh-sfm-row-h,36px) !important;min-height:var(--dsh-sfm-row-h,36px) !important;padding:0 8px !important;margin:0 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshWebuiRestartEntry{margin:0 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-collapsed > *:not(.dshSfmHost):not([data-dsh-sfm-root="true"]){display:none !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-collapsed{min-height:0 !important;}',
      ].join('\n')
    }

    function installStyle() {
      if (globalThis.document?.getElementById(STYLE_ID)) return
      const style = globalThis.document.createElement('style')
      style.id = STYLE_ID
      style.textContent = cssText()
      globalThis.document.head.appendChild(style)
    }

    function getSlotContainer(node) {
      return node?.closest?.('[data-slot="sidebar.footer.action"]') || null
    }

    function isRailWidth(width) {
      return width > 0 && width <= 72
    }

    // Writes here are deliberately idempotent: the container is watched by a
    // MutationObserver, and re-setting an identical class/style value still
    // produces a fresh mutation record. Unconditional writes therefore grow an
    // endless observer -> apply -> mutation -> observer microtask loop that
    // starves the renderer and freezes the whole web UI.
    function syncClass(el, name, on) {
      const has = el.classList.contains(name)
      if (on && !has) el.classList.add(name)
      else if (!on && has) el.classList.remove(name)
    }

    function syncVar(el, name, value) {
      if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value)
    }

    function applyToContainer(container, prefs) {
      if (!container) return
      const width = container.getBoundingClientRect()?.width || 0
      const rail = isRailWidth(width)
      syncClass(container, 'dshSfm-managed', true)
      syncClass(container, 'dshSfm-rail', rail)
      syncClass(container, 'dshSfm-iconOnly', !rail && prefs.mode === 'icon-only')
      syncClass(container, 'dshSfm-compact', !rail && prefs.mode === 'compact')
      syncClass(container, 'dshSfm-expanded', !rail && prefs.mode === 'expanded')
      syncClass(container, 'dshSfm-collapsed', !rail && !!prefs.collapsible && !!prefs.collapsed)
      syncVar(container, '--dsh-sfm-gap', String(Math.max(0, Number(prefs.gap) || 0)) + 'px')
      syncVar(container, '--dsh-sfm-row-h', String(Math.max(32, Number(prefs.rowHeight) || 36)) + 'px')
    }

    function clearContainer(container) {
      if (!container) return
      container.classList.remove('dshSfm-managed', 'dshSfm-rail', 'dshSfm-iconOnly', 'dshSfm-compact', 'dshSfm-expanded', 'dshSfm-collapsed')
      container.style.removeProperty('--dsh-sfm-gap')
      container.style.removeProperty('--dsh-sfm-row-h')
    }

    function Icon() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M4 6h16M4 12h16M4 18h16' }),
        h('circle', { cx: '8', cy: '6', r: '2', fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: '16', cy: '12', r: '2', fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: '10', cy: '18', r: '2', fill: 'currentColor', stroke: 'none' })
      )
    }

    function Manager() {
      const hostRef = useRef(null)
      const [prefs, setPrefs] = useState(function () { return loadPrefs() })
      const [open, setOpen] = useState(false)
      const [rail, setRail] = useState(false)

      useEffect(function () { savePrefs(prefs) }, [prefs])

      useEffect(function () {
        const node = hostRef.current
        const container = getSlotContainer(node)
        if (!container) return
        let frame = 0
        const paint = function () {
          frame = 0
          const w = container.getBoundingClientRect()?.width || 0
          const nextRail = isRailWidth(w)
          setRail(function (prev) { return prev === nextRail ? prev : nextRail })
          applyToContainer(container, prefs)
        }
        const apply = function () {
          if (frame) return
          frame = globalThis.requestAnimationFrame ? globalThis.requestAnimationFrame(paint) : (globalThis.setTimeout(paint, 16), 0)
        }
        paint()
        let ro
        if (typeof ResizeObserver === 'function') {
          ro = new ResizeObserver(apply)
          ro.observe(container)
        } else {
          globalThis.addEventListener('resize', apply)
        }
        // Only childList: observing class/style would feed our own writes back in.
        const mo = new MutationObserver(apply)
        mo.observe(container, { childList: true, subtree: false })
        return function () {
          if (frame) {
            if (globalThis.cancelAnimationFrame) globalThis.cancelAnimationFrame(frame)
            else globalThis.clearTimeout(frame)
            frame = 0
          }
          if (ro && ro.disconnect) ro.disconnect()
          mo.disconnect()
          if (!ro) globalThis.removeEventListener('resize', apply)
          clearContainer(container)
        }
      }, [prefs])

      useEffect(function () {
        if (!open) return
        const onKey = function (e) { if (e.key === 'Escape') setOpen(false) }
        globalThis.addEventListener('keydown', onKey)
        return function () { globalThis.removeEventListener('keydown', onKey) }
      }, [open])

      const collapsed = !!prefs.collapsible && !!prefs.collapsed && !rail
      const buttonTitle = collapsed ? t('expand') : t('settings')
      function update(key, value) { setPrefs(function (prev) { return Object.assign({}, prev, { [key]: value }) }) }

      if (rail) return h('div', { ref: hostRef, className: 'dshSfmHost', 'data-dsh-sfm': 'true', style: { display: 'none' } })

      return h(Fragment, null,
        h('div', { ref: hostRef, className: 'dshSfmHost', 'data-dsh-sfm': 'true' },
          h('button', {
            type: 'button',
            className: 'dshSfmBtn' + (open ? ' isActive' : ''),
            title: buttonTitle,
            'aria-label': buttonTitle,
            onClick: function (e) {
              e.preventDefault(); e.stopPropagation()
              if (collapsed) { setPrefs(function (prev) { return Object.assign({}, prev, { collapsible: true, collapsed: false }) }); return }
              setOpen(function (v) { return !v })
            },
            onContextMenu: function (e) {
              e.preventDefault()
              setPrefs(function (prev) { return Object.assign({}, prev, { collapsible: true, collapsed: !prev.collapsed }) })
            },
          }, h(Icon, null))
        ),
        open && !collapsed ? h('div', { className: 'dshSfmPanelWrap', onClick: function () { setOpen(false) } },
          h('div', { className: 'dshSfmPanel', role: 'dialog', 'aria-label': t('settings'), onClick: function (e) { e.stopPropagation() } },
            h('h4', null, t('title')),
            h('div', { className: 'dshSfmRow' },
              h('label', null, t('mode')),
              h('select', { value: prefs.mode, onChange: function (e) { update('mode', e.target.value) } },
                h('option', { value: 'expanded' }, t('expanded')),
                h('option', { value: 'compact' }, t('compact')),
                h('option', { value: 'icon-only' }, t('iconOnly'))
              )
            ),
            h('div', { className: 'dshSfmRow' },
              h('label', null, t('gap')),
              h('select', { value: String(prefs.gap), onChange: function (e) { update('gap', Number(e.target.value)) } },
                h('option', { value: '0' }, '0'),
                h('option', { value: '2' }, '2'),
                h('option', { value: '4' }, '4'),
                h('option', { value: '6' }, '6'),
                h('option', { value: '8' }, '8')
              )
            ),
            h('div', { className: 'dshSfmRow' },
              h('label', null, t('rowHeight')),
              h('select', { value: String(prefs.rowHeight), onChange: function (e) { update('rowHeight', Number(e.target.value)) } },
                h('option', { value: '32' }, '32'),
                h('option', { value: '36' }, '36'),
                h('option', { value: '40' }, '40'),
                h('option', { value: '42' }, '42')
              )
            ),
            h('div', { className: 'dshSfmRow' },
              h('label', { htmlFor: 'dsh-sfm-collapsible' }, t('collapsible')),
              h('input', { id: 'dsh-sfm-collapsible', type: 'checkbox', checked: !!prefs.collapsible, onChange: function (e) { update('collapsible', e.target.checked) } })
            ),
            h('p', { className: 'dshSfmHint' }, t('hint')),
            h('div', { className: 'dshSfmActions' },
              prefs.collapsible ? h('button', { type: 'button', className: 'dshSfmActionBtn', onClick: function () { update('collapsed', true); setOpen(false) } }, t('collapse')) : null,
              h('button', { type: 'button', className: 'dshSfmActionBtn', onClick: function () { setPrefs(Object.assign({}, DEFAULT_PREFS)) } }, t('reset'))
            )
          )
        ) : null
      )
    }

    function apply(ctx) {
      installStyle()
      if (typeof ctx?.slots?.inject === 'function') {
        ctx.slots.inject(SLOT, function () {
          return ctx.slots.register({ name: SLOT, id: 'ainlee-sidebar-footer-manager', order: 1 }, function () { return h(Manager, null) })
        })
        return
      }
      const mount = function () {
        const host = globalThis.document?.querySelector('[data-slot="sidebar.footer.action"]')
        if (!host) return
        let container = host.querySelector('[data-dsh-sfm-root="true"]')
        if (!container) {
          container = globalThis.document.createElement('div')
          container.style.display = 'contents'
          container.dataset.dshSfmRoot = 'true'
          host.appendChild(container)
        }
        const { createRoot } = require('react-dom/client')
        createRoot(container).render(h(Manager, null))
      }
      if (globalThis.document?.readyState === 'loading') globalThis.document.addEventListener('DOMContentLoaded', mount, { once: true })
      else mount()
    }

    exports.inject = ['slots']
    exports.apply = apply
    return exports
  },
})
