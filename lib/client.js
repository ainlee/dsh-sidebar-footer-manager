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
      blockHeight: 0, // 0 = auto; used by compact mode drag-resize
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
        close: 'Close',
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
        close: '關閉',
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
        /* Host bar: always visible at top, controls aligned right */
        '.dshSfmHost,[data-dsh-sfm-root="true"]{display:block !important;width:100% !important;max-width:100% !important;order:-9999 !important;flex:0 0 100% !important;min-width:0;margin:0 !important;padding:0;position:relative;}',
        '.dshSfmHost{display:flex !important;flex-direction:row;align-items:center;justify-content:flex-end;gap:2px;}',
        /* Compact: keep manager host on its own row to avoid overlap with login/other actions */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > .dshSfmHost,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > [data-dsh-sfm-root="true"]{flex:0 0 100% !important;width:100% !important;max-width:100% !important;order:-9999 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshSfmHost{display:flex !important;justify-content:flex-end;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > [data-dsh-sfm-root="true"]{display:block !important;width:100% !important;}',
        '.dshSfmBar{display:flex;flex-direction:row;align-items:center;gap:4px;margin-left:auto;flex:1 1 auto;min-width:0;justify-content:flex-end;}',
        '.dshSfmBtn{box-sizing:border-box;width:32px;height:32px;min-height:32px;display:inline-flex;align-items:center;justify-content:center;border:0;background:transparent;color:var(--dsw-alias-label-secondary);border-radius:var(--dsw-radius-md,10px);cursor:pointer;padding:0;margin:0;flex:0 0 auto;}',
        '.dshSfmBtn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
        '.dshSfmBtn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
        '.dshSfmBtn svg{width:16px;height:16px;display:block}',
        '.dshSfmBtn.isActive{color:var(--dsw-alias-brand-primary)}',
        '.dshSfmPanelWrap{position:fixed;z-index:10060;inset:0;background:transparent}',
        '.dshSfmPanel{position:fixed;left:12px;bottom:72px;width:min(320px,calc(100vw - 24px));max-height:min(72dvh,calc(100dvh - 24px));overflow:auto;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#111);border:1px solid var(--dsw-alias-border-primary,rgba(0,0,0,.08));border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,.16);padding:14px;font-size:13px;line-height:18px;box-sizing:border-box}',
        '.dshSfmPanelHeader{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px;min-height:20px;line-height:20px;}',
        '.dshSfmPanelHeader h4{margin:0;font-size:14px;line-height:20px;font-weight:600;min-width:0;}',
        '.dshSfmCloseBtn{appearance:none;-webkit-appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-tertiary,#777);padding:0;margin:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font:inherit;font-size:18px;line-height:20px;flex:0 0 auto;box-shadow:none;vertical-align:middle;}',
        '.dshSfmCloseBtn:hover{color:var(--dsw-alias-label-primary,#111);background:transparent;}',
        '.dshSfmCloseBtn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;border-radius:4px;}' ,
        '@media (max-width: 640px){.dshSfmPanel{left:8px;right:8px;bottom:8px;width:auto;max-width:none;max-height:min(78dvh,calc(100dvh - 16px));}}',
        '.dshSfmRow{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0}',
        '.dshSfmRow label{color:var(--dsw-alias-label-secondary,#555);min-width:72px}',
        '.dshSfmRow select{min-width:120px;max-width:160px;border:1px solid var(--dsw-alias-border-primary,rgba(0,0,0,.12));background:var(--dsw-alias-bg-layer-2,#fff);color:inherit;border-radius:8px;padding:6px 8px;font:inherit}',
        '.dshSfmRow input[type="checkbox"]{width:16px;height:16px}',
        '.dshSfmHint{margin:10px 0 0;color:var(--dsw-alias-label-tertiary,#777);font-size:12px;line-height:17px}',
        '.dshSfmActions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}',
        '.dshSfmActionBtn{appearance:none;border:1px solid var(--dsw-alias-border-primary,rgba(0,0,0,.12));background:transparent;color:inherit;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer}',
        '.dshSfmActionBtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}',
        /* Managed slot base */
        '[data-slot="sidebar.footer.action"].dshSfm-managed{gap:var(--dsh-sfm-gap,4px) !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed > *{margin:0 !important;min-width:0;}',
        /* Expanded/text mode: stable single column, no wrap/run */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded{flex-direction:column !important;flex-wrap:nowrap !important;align-items:stretch !important;align-content:stretch !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded > *{box-sizing:border-box !important;width:100% !important;max-width:100% !important;flex:0 0 auto !important;margin:0 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded > * > *,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded > a,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded > button{box-sizing:border-box !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshRemoteSidebarLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dsn-launch-label,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshWebuiRestartLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshm-entry > span,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .mock-item span,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded span{white-space:nowrap !important;overflow:hidden !important;text-overflow:ellipsis !important;min-width:0 !important;flex:1 1 0 !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dsn-launch,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshRemoteModeButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshWebuiRestartButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshm-entry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .mock-item{width:100% !important;max-width:100% !important;box-sizing:border-box !important;overflow:hidden !important;display:flex !important;align-items:center !important;gap:8px !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dsn-launch > svg,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshRemoteModeButton > svg,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshWebuiRestartButton > svg,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .dshm-entry > svg,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-expanded .mock-item > svg{flex:0 0 18px !important;width:18px !important;height:18px !important;min-width:18px !important;}',
        /* Icon-only: enforce consistent 18px icons and hide labels */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .icon,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly svg{width:18px !important;height:18px !important;min-width:18px !important;min-height:18px !important;flex:0 0 18px !important;display:block !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch-label,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry > span{display:none !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartEntry{width:36px !important;min-width:36px !important;max-width:36px !important;height:36px !important;min-height:36px !important;flex:0 0 36px !important;padding:0 !important;justify-content:center !important;align-items:center !important;gap:0 !important;box-sizing:border-box !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteModeButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry{width:36px !important;min-width:36px !important;max-width:36px !important;height:36px !important;min-height:36px !important;padding:0 !important;justify-content:center !important;align-items:center !important;gap:0 !important;box-sizing:border-box !important;}',
        /* Icon-only: flow layout (wrap icons), keep manager host on its own top row */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly{flex-direction:row !important;flex-wrap:wrap !important;align-items:center !important;align-content:flex-start !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > *{flex:0 0 auto !important;width:auto !important;max-width:100%;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > .dshSfmHost,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > [data-dsh-sfm-root="true"]{flex:0 0 100% !important;width:100% !important;max-width:100% !important;}',
        /* Row height normalization */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > *:not(.dshSfmHost),[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > *:not(.dshSfmHost){min-height:var(--dsh-sfm-row-h,36px) !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > button,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > button,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > div > button,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > div > button{height:var(--dsh-sfm-row-h,36px) !important;min-height:var(--dsh-sfm-row-h,36px) !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshWebuiRestartEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartEntry{height:var(--dsh-sfm-row-h,36px) !important;margin:0 !important;}',
        /* Icon-only: hide labels, make items icon-sized and consistent */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch-label,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartLabel,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry > span{display:none !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartEntry{width:36px !important;min-width:36px !important;max-width:36px !important;height:36px !important;min-height:36px !important;flex:0 0 36px !important;padding:0 !important;justify-content:center !important;align-items:center !important;gap:0 !important;box-sizing:border-box !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshRemoteModeButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshWebuiRestartButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dsn-launch,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly .dshm-entry{width:36px !important;min-width:36px !important;max-width:36px !important;height:36px !important;min-height:36px !important;padding:0 !important;justify-content:center !important;align-items:center !important;gap:0 !important;box-sizing:border-box !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > :not(.dshSfmHost):not([data-dsh-sfm-root="true"]) .icon,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-iconOnly > :not(.dshSfmHost):not([data-dsh-sfm-root="true"]) svg{width:18px !important;height:18px !important;min-width:18px !important;min-height:18px !important;flex:0 0 18px !important;display:block !important;}',
        /* Compact tweaks: flow layout, min fixed row height, content-based auto width */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact{flex-direction:row !important;flex-wrap:wrap !important;align-items:flex-start !important;align-content:flex-start !important;min-height:var(--dsh-sfm-row-h,36px) !important;overflow-x:hidden;overflow-y:auto;box-sizing:border-box !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact > *:not(.dshSfmHost):not([data-dsh-sfm-root="true"]){flex:0 0 auto !important;width:auto !important;min-width:0 !important;max-width:100%;box-sizing:border-box !important;height:var(--dsh-sfm-row-h,36px) !important;min-height:var(--dsh-sfm-row-h,36px) !important;display:inline-flex !important;align-items:center !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshm-entry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dsn-launch,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .mock-item{height:var(--dsh-sfm-row-h,36px) !important;min-height:var(--dsh-sfm-row-h,36px) !important;width:auto !important;max-width:100% !important;padding:0 8px !important;margin:0 !important;white-space:nowrap !important;display:inline-flex !important;align-items:center !important;box-sizing:border-box !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshRemoteSidebarEntry,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshWebuiRestartEntry{margin:0 !important;flex:0 0 auto !important;width:auto !important;height:var(--dsh-sfm-row-h,36px) !important;min-height:var(--dsh-sfm-row-h,36px) !important;display:inline-flex !important;align-items:stretch !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshRemoteModeButton,[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-compact .dshWebuiRestartButton{width:auto !important;max-width:100% !important;height:100% !important;min-height:100% !important;display:inline-flex !important;align-items:center !important;box-sizing:border-box !important;}',
        /* Resize handle (same row as settings/collapse) - available in all modes */
        '.dshSfmResizeHandle{box-sizing:border-box;flex:1 1 auto;min-width:0;height:32px;min-height:32px;display:inline-flex;align-items:center;gap:8px;border:0;background:transparent;color:var(--dsw-alias-label-tertiary,#777);border-radius:var(--dsw-radius-md,10px);cursor:ns-resize;padding:0 6px;margin:0;touch-action:none;user-select:none;}',
        '.dshSfmResizeHandle:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
        '.dshSfmResizeHandle:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
        '.dshSfmResizeHandle svg{width:16px;height:16px;display:block;flex:0 0 auto}',
        '.dshSfmResizeHandle .dshSfmResizeLine{flex:1 1 auto;height:2px;min-width:8px;border-radius:999px;background:currentColor;opacity:.35;}',
        '.dshSfmResizeHandle:hover .dshSfmResizeLine,.dshSfmResizeHandle.isDragging .dshSfmResizeLine{opacity:.75;}',
        '.dshSfmResizeHandle.isDragging{color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-interactive-bg-hover);}',
        /* Resizable container: use CSS var for height to avoid layout thrashing */
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-resizable{height:var(--dsh-sfm-block-h,auto) !important;max-height:var(--dsh-sfm-block-h,none) !important;transition:none !important;overflow-x:hidden !important;overflow-y:auto !important;min-height:var(--dsh-sfm-content-min,36px) !important;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-resizing{transition:none !important;will-change:height;}',
        '[data-slot="sidebar.footer.action"].dshSfm-managed.dshSfm-anim-height{transition:height .2s ease,max-height .2s ease !important;}',
        /* Collapsed: hide everything except our manager host */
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

    function measureContentMinHeight(container) {
      if (!container) return 0
      const prevH = container.style.height
      const prevMaxH = container.style.maxHeight
      const prevVar = container.style.getPropertyValue('--dsh-sfm-block-h')
      const prevTransition = container.style.transition
      // Temporarily release fixed height to measure natural content height.
      container.style.transition = 'none'
      container.style.removeProperty('height')
      container.style.removeProperty('max-height')
      container.style.removeProperty('--dsh-sfm-block-h')
      // scrollHeight includes padding; good enough for min clamp.
      const minH = Math.max(0, Math.ceil(container.scrollHeight || 0))
      // restore
      if (prevVar) container.style.setProperty('--dsh-sfm-block-h', prevVar)
      else container.style.removeProperty('--dsh-sfm-block-h')
      if (prevH) container.style.height = prevH
      else container.style.removeProperty('height')
      if (prevMaxH) container.style.maxHeight = prevMaxH
      else container.style.removeProperty('max-height')
      if (prevTransition) container.style.transition = prevTransition
      else container.style.removeProperty('transition')
      return minH
    }

    function applyToContainer(container, prefs, opts) {
      if (!container) return
      const options = opts || {}
      const width = container.getBoundingClientRect()?.width || 0
      const rail = isRailWidth(width)
      const compact = !rail && prefs.mode === 'compact'
      const collapsed = !rail && !!prefs.collapsible && !!prefs.collapsed
      const resizable = !rail && !collapsed

      // Rail (collapsed sidebar) mode: do not touch layout; hide our host completely.
      if (rail) {
        container.classList.remove('dshSfm-managed', 'dshSfm-iconOnly', 'dshSfm-compact', 'dshSfm-expanded', 'dshSfm-collapsed', 'dshSfm-resizable', 'dshSfm-resizing', 'dshSfm-anim-height')
        syncClass(container, 'dshSfm-rail', true)
        container.style.removeProperty('--dsh-sfm-gap')
        container.style.removeProperty('--dsh-sfm-row-h')
        container.style.removeProperty('--dsh-sfm-block-h')
        container.style.removeProperty('height')
        container.style.removeProperty('max-height')
        container.style.removeProperty('transition')
        const root = container.querySelector('[data-dsh-sfm-root="true"]')
        if (root) {
          root.style.display = 'none'
          root.style.removeProperty('width')
          root.style.removeProperty('order')
        }
        return
      }

      // Leaving rail: restore host root visibility.
      const root = container.querySelector('[data-dsh-sfm-root="true"]')
      if (root) {
        if (root.style.display === 'none') root.style.display = 'block'
        if (root.style.width !== '100%') root.style.width = '100%'
        if (root.style.order !== '-9999') root.style.order = '-9999'
      }

      syncClass(container, 'dshSfm-rail', false)
      syncClass(container, 'dshSfm-managed', true)
      syncClass(container, 'dshSfm-iconOnly', !rail && prefs.mode === 'icon-only')
      syncClass(container, 'dshSfm-compact', compact)
      syncClass(container, 'dshSfm-expanded', !rail && prefs.mode === 'expanded')
      syncClass(container, 'dshSfm-collapsed', collapsed)
      syncClass(container, 'dshSfm-resizable', resizable)
      syncClass(container, 'dshSfm-resizing', !!options.resizing)
      syncClass(container, 'dshSfm-anim-height', !!options.animateHeight && !options.resizing)
      syncVar(container, '--dsh-sfm-gap', String(Math.max(0, Number(prefs.gap) || 0)) + 'px')
      syncVar(container, '--dsh-sfm-row-h', String(Math.max(32, Number(prefs.rowHeight) || 36)) + 'px')

      const bh = Number(prefs.blockHeight) || 0
      if (resizable && !options.resizing) {
        if (bh > 0) {
          const minH = Math.max(36, measureContentMinHeight(container))
          const target = Math.max(minH, Math.round(bh))
          syncVar(container, '--dsh-sfm-block-h', String(target) + 'px')
          if (container.style.height !== 'var(--dsh-sfm-block-h)') container.style.height = 'var(--dsh-sfm-block-h)'
          if (container.style.maxHeight !== 'var(--dsh-sfm-block-h)') container.style.maxHeight = 'var(--dsh-sfm-block-h)'
          // If stored height is smaller than content min (or mode/layout changed), bump persisted value.
          if (target !== Math.round(bh) && typeof options.onClamp === 'function') options.onClamp(target)
        } else {
          container.style.removeProperty('--dsh-sfm-block-h')
          if (container.style.height) container.style.removeProperty('height')
          if (container.style.maxHeight) container.style.removeProperty('max-height')
        }
      } else if (!resizable) {
        container.style.removeProperty('--dsh-sfm-block-h')
        if (container.style.height) container.style.removeProperty('height')
        if (container.style.maxHeight) container.style.removeProperty('max-height')
      }
      // while resizing, leave inline height alone (drag owns it)

      // Keep our host at the very top of the slot (above Remote/other injected items).
      const host = container.querySelector('[data-dsh-sfm-root="true"]') || container.querySelector('.dshSfmHost')
      if (host) ensureFirst(container, host)
    }

    function clearContainer(container) {
      if (!container) return
      container.classList.remove('dshSfm-managed', 'dshSfm-rail', 'dshSfm-iconOnly', 'dshSfm-compact', 'dshSfm-expanded', 'dshSfm-collapsed', 'dshSfm-resizable', 'dshSfm-resizing', 'dshSfm-anim-height')
      container.style.removeProperty('--dsh-sfm-gap')
      container.style.removeProperty('--dsh-sfm-row-h')
      container.style.removeProperty('--dsh-sfm-block-h')
      container.style.removeProperty('height')
      container.style.removeProperty('max-height')
      container.style.removeProperty('transition')
    }

    function IconSettings() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M4 6h16M4 12h16M4 18h16' }),
        h('circle', { cx: '8', cy: '6', r: '2', fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: '16', cy: '12', r: '2', fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: '10', cy: '18', r: '2', fill: 'currentColor', stroke: 'none' })
      )
    }

    function IconChevron(props) {
      const up = !!props.up
      // down = collapse (content below), up = expand
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        up
          ? h('path', { d: 'M6 14l6-6 6 6' })
          : h('path', { d: 'M6 10l6 6 6-6' })
      )
    }

    function IconClose() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M6 6l12 12M18 6 6 18' })
      )
    }

    function IconResize() {
      // vertical resize grip
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M7 8h10M7 12h10M7 16h10' }),
        h('path', { d: 'M12 5v2M12 17v2M9.5 6.5 12 4l2.5 2.5M9.5 17.5 12 20l2.5-2.5' })
      )
    }

    function ensureFirst(container, el) {
      if (!container || !el) return
      if (container.firstElementChild === el) return
      // Only move when needed; moving nodes can trigger MutationObserver(childList).
      // Caller should call this inside raf/apply flow and our observer is childList-only.
      try { container.insertBefore(el, container.firstElementChild) } catch {}
    }

    function Manager() {
      const hostRef = useRef(null)
      const [prefs, setPrefs] = useState(function () { return loadPrefs() })
      const [open, setOpen] = useState(false)
      const [rail, setRail] = useState(false)
      const [dragging, setDragging] = useState(false)
      const dragRef = useRef(null)
      const draggingRef = useRef(false)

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
          if (draggingRef.current) {
            // 拖曳中不碰 height（拖曳自己控制），避免 ResizeObserver/MutationObserver 造成抖動
            const collapsedNow = !nextRail && !!prefs.collapsible && !!prefs.collapsed
            const resizableNow = !nextRail && !collapsedNow
            syncClass(container, 'dshSfm-managed', true)
            syncClass(container, 'dshSfm-rail', nextRail)
            syncClass(container, 'dshSfm-iconOnly', !nextRail && prefs.mode === 'icon-only')
            syncClass(container, 'dshSfm-compact', !nextRail && prefs.mode === 'compact')
            syncClass(container, 'dshSfm-expanded', !nextRail && prefs.mode === 'expanded')
            syncClass(container, 'dshSfm-collapsed', collapsedNow)
            syncClass(container, 'dshSfm-resizable', resizableNow)
            syncClass(container, 'dshSfm-resizing', true)
            syncClass(container, 'dshSfm-anim-height', false)
            syncVar(container, '--dsh-sfm-gap', String(Math.max(0, Number(prefs.gap) || 0)) + 'px')
            syncVar(container, '--dsh-sfm-row-h', String(Math.max(32, Number(prefs.rowHeight) || 36)) + 'px')
            const host = container.querySelector('[data-dsh-sfm-root="true"]') || container.querySelector('.dshSfmHost')
            if (host) ensureFirst(container, host)
          } else {
            applyToContainer(container, prefs, { resizing: false, animateHeight: false })
          }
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
      const resizable = !rail && !collapsed
      const settingsTitle = t('settings')
      const toggleTitle = collapsed ? t('expand') : t('collapse')
      const resizeTitle = detectLang() === 'zh' ? '拖曳調整底部區塊高度' : 'Drag to resize footer block height'
      function update(key, value) { setPrefs(function (prev) { return Object.assign({}, prev, { [key]: value }) }) }
      function toggleCollapsed(e) {
        if (e) { e.preventDefault(); e.stopPropagation() }
        setPrefs(function (prev) { return Object.assign({}, prev, { collapsible: true, collapsed: !prev.collapsed }) })
        setOpen(false)
      }
      function naturalContentMinHeight(container) {
        if (!container) return 36
        const prevTransition = container.style.transition
        const prevH = container.style.height
        const prevMaxH = container.style.maxHeight
        const prevVar = container.style.getPropertyValue('--dsh-sfm-block-h')
        container.style.transition = 'none'
        container.style.height = 'auto'
        container.style.maxHeight = 'none'
        container.style.removeProperty('--dsh-sfm-block-h')
        const minH = Math.max(36, Math.ceil(container.scrollHeight || 0))
        if (prevVar) container.style.setProperty('--dsh-sfm-block-h', prevVar)
        else container.style.removeProperty('--dsh-sfm-block-h')
        if (prevH) container.style.height = prevH; else container.style.removeProperty('height')
        if (prevMaxH) container.style.maxHeight = prevMaxH; else container.style.removeProperty('max-height')
        if (prevTransition) container.style.transition = prevTransition; else container.style.removeProperty('transition')
        return minH
      }
      function startResize(e) {
        if (!resizable) return
        if (e) { e.preventDefault(); e.stopPropagation() }
        const node = hostRef.current
        const container = getSlotContainer(node)
        if (!container) return
        const rect = container.getBoundingClientRect()
        const startY = e.clientY != null ? e.clientY : 0
        const startH = rect.height || Math.max(32, Number(prefs.rowHeight) || 36)
        const minH = naturalContentMinHeight(container)
        const move = function (ev) { onResizeMove(ev) }
        const up = function (ev) { endResize(ev) }
        dragRef.current = { startY, startH, minH, container, move, up }
        draggingRef.current = true
        container.style.transition = 'none'
        syncClass(container, 'dshSfm-resizing', true)
        syncClass(container, 'dshSfm-anim-height', false)
        setDragging(true)
        try { e.currentTarget && e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId) } catch {}
        globalThis.addEventListener('pointermove', move)
        globalThis.addEventListener('pointerup', up)
        globalThis.addEventListener('pointercancel', up)
      }
      function onResizeMove(e) {
        const d = dragRef.current
        if (!d) return
        if (e && e.cancelable) try { e.preventDefault() } catch {}
        const y = e && e.clientY != null ? e.clientY : d.startY
        const rowH = Math.max(32, Number(prefs.rowHeight) || 36)
        const minH = Math.max(rowH + 8, d.minH || 36)
        const maxH = Math.max(minH, Math.min(720, Math.floor((globalThis.innerHeight || 800) * 0.75)))
        // 往上拖 => 變高；往下拖 => 變矮（底部面板直覺）
        const next = Math.max(minH, Math.min(maxH, Math.round(d.startH + (d.startY - y))))
        // 直接寫 inline style（不更新 React state）避免重渲染造成抖動
        d.container.style.setProperty('--dsh-sfm-block-h', next + 'px')
        d.container.style.height = next + 'px'
        d.container.style.maxHeight = next + 'px'
        d.lastH = next
      }
      function endResize(e) {
        const d = dragRef.current
        if (!d) return
        const rowH = Math.max(32, Number(prefs.rowHeight) || 36)
        const minH = Math.max(rowH + 8, d.minH || 36)
        const maxH = Math.max(minH, Math.min(720, Math.floor((globalThis.innerHeight || 800) * 0.75)))
        const y = e && e.clientY != null ? e.clientY : d.startY
        const raw = (d.lastH != null ? d.lastH : d.startH + (d.startY - y))
        const next = Math.max(minH, Math.min(maxH, Math.round(raw)))
        try {
          globalThis.removeEventListener('pointermove', d.move)
          globalThis.removeEventListener('pointerup', d.up)
          globalThis.removeEventListener('pointercancel', d.up)
        } catch {}
        d.container.style.transition = ''
        syncClass(d.container, 'dshSfm-resizing', false)
        d.container.style.setProperty('--dsh-sfm-block-h', next + 'px')
        d.container.style.height = 'var(--dsh-sfm-block-h)'
        d.container.style.maxHeight = 'var(--dsh-sfm-block-h)'
        dragRef.current = null
        draggingRef.current = false
        setDragging(false)
        setPrefs(function (prev) { return Object.assign({}, prev, { blockHeight: next }) })
      }

      // 模式/列高切換後：若儲存高度小於內容最小高度，自動絲滑展開到最小高度
      useEffect(function () {
        const node = hostRef.current
        const container = getSlotContainer(node)
        if (!container || rail || collapsed) return
        const bh = Number(prefs.blockHeight) || 0
        if (bh > 0) {
          const minH = naturalContentMinHeight(container)
          const target = Math.max(minH, Math.round(bh))
          if (target !== Math.round(bh)) {
            container.style.transition = 'height .18s ease, max-height .18s ease'
            container.style.setProperty('--dsh-sfm-block-h', target + 'px')
            container.style.height = 'var(--dsh-sfm-block-h)'
            container.style.maxHeight = 'var(--dsh-sfm-block-h)'
            globalThis.setTimeout(function () { try { container.style.transition = '' } catch {} }, 220)
            setPrefs(function (prev) { return Object.assign({}, prev, { blockHeight: target }) })
          }
        }
      }, [prefs.mode, prefs.rowHeight, rail, collapsed])

      if (rail) return h('div', { ref: hostRef, className: 'dshSfmHost', 'data-dsh-sfm': 'true', style: { display: 'none' } })

      return h(Fragment, null,
        h('div', { ref: hostRef, className: 'dshSfmHost', 'data-dsh-sfm': 'true' },
          h('div', { className: 'dshSfmBar' },
            resizable ? h('button', {
              type: 'button',
              className: 'dshSfmResizeHandle' + (dragging ? ' isDragging' : ''),
              title: resizeTitle,
              'aria-label': resizeTitle,
              onPointerDown: startResize,
              onClick: function (e) { e.preventDefault(); e.stopPropagation() }
            },
              h('span', { className: 'dshSfmResizeLine', 'aria-hidden': 'true' }),
              h(IconResize),
              h('span', { className: 'dshSfmResizeLine', 'aria-hidden': 'true' })
            ) : null,
            h('button', {
              type: 'button',
              className: 'dshSfmBtn' + (open ? ' isActive' : ''),
              title: settingsTitle,
              'aria-label': settingsTitle,
              onClick: function (e) {
                e.preventDefault(); e.stopPropagation()
                // If collapsed, expand first so the panel is meaningful; then open settings.
                if (collapsed) {
                  setPrefs(function (prev) { return Object.assign({}, prev, { collapsible: true, collapsed: false }) })
                  setOpen(true)
                  return
                }
                setOpen(function (v) { return !v })
              },
            }, h(IconSettings, null)),
            prefs.collapsible ? h('button', {
              type: 'button',
              className: 'dshSfmBtn dshSfmToggleBtn',
              title: toggleTitle,
              'aria-label': toggleTitle,
              'aria-expanded': String(!collapsed),
              onClick: toggleCollapsed,
            }, h(IconChevron, { up: collapsed })) : null
          )
        ),
        open && !collapsed ? h('div', { className: 'dshSfmPanelWrap', onClick: function () { setOpen(false) } },
          h('div', { className: 'dshSfmPanel', role: 'dialog', 'aria-label': t('settings'), onClick: function (e) { e.stopPropagation() } },
            h('div', { className: 'dshSfmPanelHeader' },
              h('h4', null, t('title')),
              h('button', { type: 'button', className: 'dshSfmCloseBtn', title: t('close'), 'aria-label': t('close'), onClick: function () { setOpen(false) } }, '×')
            ),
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
            h('p', { className: 'dshSfmHint' }, t('hint')),
            h('div', { className: 'dshSfmActions' },
              h('button', { type: 'button', className: 'dshSfmActionBtn', onClick: function () { setPrefs(Object.assign({}, DEFAULT_PREFS)); setOpen(false) } }, t('reset'))
            )
          )
        ) : null
      )
    }

    function apply(ctx) {
      installStyle()
      if (typeof ctx?.slots?.inject === 'function') {
        ctx.slots.inject(SLOT, function () {
          // order:-100 to bias toward top; we also enforce via DOM ensureFirst() at runtime.
          return ctx.slots.register({ name: SLOT, id: 'ainlee-sidebar-footer-manager', order: -100 }, function () { return h(Manager, null) })
        })
        return
      }
      const mount = function () {
        const host = globalThis.document?.querySelector('[data-slot="sidebar.footer.action"]')
        if (!host) return
        let container = host.querySelector('[data-dsh-sfm-root="true"]')
        if (!container) {
          container = globalThis.document.createElement('div')
          container.dataset.dshSfmRoot = 'true'
          host.appendChild(container)
        }
        // Do NOT use display:contents inline; CSS controls layout (full-width top row).
        container.style.display = 'block'
        container.style.width = '100%'
        container.style.order = '-9999'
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
