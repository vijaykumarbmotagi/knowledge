export default `<!DOCTYPE html><html lang="en" data-beasties-container><head>
  <meta charset="utf-8">
  <title>KnowledgeRepo</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<style>:root{--ngd-colors-gray-100: #ffffff;--ngd-colors-gray-200: #f7f7f7;--ngd-colors-gray-300: #edeff3;--ngd-colors-gray-400: #d5d8e0;--ngd-colors-gray-450: #c2c0c0;--ngd-colors-gray-500: #6f7480;--ngd-colors-gray-600: #4d5059;--ngd-colors-gray-650: #383a40;--ngd-colors-gray-700: #27282b;--ngd-colors-gray-800: #151516;--ngd-colors-gray-900-5: rgba(7, 7, 8, .05);--ngd-colors-gray-900-20: rgba(7, 7, 8, .2);--ngd-colors-gray-900-50: rgba(7, 7, 8, .5);--ngd-colors-acc1-400: #a977ff;--ngd-colors-acc1-500: #9140ff;--ngd-colors-acc1-500-40: rgba(145, 64, 255, .4);--ngd-colors-acc1-500-50: rgba(145, 64, 255, .5);--ngd-colors-acc1-600: #891aff;--ngd-colors-acc4-500: #1096e7}:root{--ngd-shadow: var(--ngd-colors-gray-900-20);--ngd-txt-primary-default: var(--ngd-colors-gray-800);--ngd-nav-button-primary-default: var(--ngd-colors-gray-600);--ngd-nav-button-primary-pressed: var(--ngd-colors-acc1-600);--ngd-nav-button-primary-hover: var(--ngd-colors-gray-900-5);--ngd-nav-button-primary-disabled: var(--ngd-colors-gray-450);--ngd-diagram-background-color: var(--ngd-colors-gray-200);--ngd-ui-bg-primary-default: var(--ngd-colors-gray-100);--ngd-ui-bg-tertiary-default: var(--ngd-colors-gray-200);--ngd-ui-stroke-primary-focus: var(--ngd-colors-gray-500);--ngd-pt-stroke-primary-default: var(--ngd-colors-gray-600);--ngd-node-bg-primary-default: var(--ngd-colors-gray-100);--ngd-node-stroke-primary-default: var(--ngd-colors-gray-400);--ngd-node-stroke-primary-hover: var(--ngd-colors-acc1-500);--ngd-node-port-fill-default: var(--ngd-colors-gray-100);--ngd-node-port-fill-active: var(--ngd-colors-acc1-500);--ngd-node-port-stroke-default: var(--ngd-colors-gray-500);--ngd-node-port-stroke-active: var(--ngd-colors-gray-100);--ngd-transform-box: var(--ngd-colors-acc4-500);--ngd-focus-ring-node-active: var(--ngd-colors-acc1-500-40);--ngd-button-gray-bg-default: var(--ngd-colors-gray-500);--ngd-button-gray-bg-hover: var(--ngd-colors-gray-600);--ngd-button-gray-bg-active: var(--ngd-colors-gray-650);--ngd-default-edge-label-bg-primary-default: var(--ngd-colors-gray-100);--ngd-background-line-minor-color: var(--ngd-colors-gray-450);--ngd-background-line-major-color: var(--ngd-colors-gray-500);--ngd-ui-border-color: var(--ngd-colors-gray-300);--ngd-minimap-bg-primary-default: var(--ngd-colors-gray-100);--ngd-minimap-stroke-primary-default: var(--ngd-colors-gray-400)}:root{--ngd-node-background-color: var(--ngd-node-bg-primary-default);--ngd-node-border-color: var(--ngd-node-stroke-primary-default);--ngd-node-border-color-hover: var(--ngd-node-stroke-primary-hover);--ngd-node-border-radius: .75rem;--ngd-node-border-size: .0625rem;--ngd-group-border-color: var(--ngd-ui-stroke-primary-focus);--ngd-group-border-color-hover: var(--ngd-pt-stroke-primary-default);--ngd-group-border-color-highlight: var(--ngd-colors-acc1-500);--ngd-group-box-shadow-color-highlight: var(--ngd-colors-acc1-500-50);--ngd-group-background-color-highlight: var(--ngd-colors-gray-400);--ngd-group-border-radius: .75rem;--ngd-group-highlight-size: 1.25rem;--ngd-selected-node-box-shadow: 0 0 0 .25rem var(--ngd-focus-ring-node-active);--ngd-rotate-handle-size: 2rem;--ngd-rotate-handle-distance: 2rem;--ngd-rotate-handle-background-color: var(--ngd-button-gray-bg-default);--ngd-rotate-handle-background-color-hover: var(--ngd-button-gray-bg-hover);--ngd-rotate-handle-background-color-active: var(--ngd-button-gray-bg-active);--ngd-rotate-handle-xy: calc(-.7071 * var(--ngd-rotate-handle-distance));--ngd-rotate-handle-top: var(--ngd-rotate-handle-xy);--ngd-rotate-handle-right: var(--ngd-rotate-handle-xy);--ngd-resize-line-border-width: .0625rem;--ngd-resize-line-border-style: solid;--ngd-resize-line-border-color: var(--ngd-transform-box);--ngd-resize-handle-size: .375rem;--ngd-resize-handle-background-color: var(--ngd-ui-bg-primary-default);--ngd-resize-handle-border-size: .0625rem;--ngd-resize-handle-border-style: solid;--ngd-resize-handle-border-color: var(--ngd-transform-box);--ngd-resize-handle-border-radius: 0;--ngd-port-size: .25rem;--ngd-port-background-color: var(--ngd-node-port-fill-default);--ngd-port-border-color: var(--ngd-node-port-stroke-default);--ngd-port-border-size: .125rem;--ngd-port-border-radius: 50%;--ngd-port-background-color-hover: var(--ngd-node-port-fill-active);--ngd-port-border-color-hover: var(--ngd-node-port-stroke-active);--ngd-port-border-size-hover: .25rem;--ngd-default-edge-stroke: var(--ngd-colors-gray-500);--ngd-default-edge-stroke-hover: var(--ngd-colors-gray-700);--ngd-default-edge-stroke-selected: var(--ngd-colors-acc1-500);--ngd-box-selection-border-color: #961ce7;--ngd-box-selection-border-size: 1px;--ngd-box-selection-background: rgba(43, 91, 213, .12);--ngd-default-edge-label-background-color: var(--ngd-default-edge-label-bg-primary-default);--ngd-default-edge-label-color: var(--ngd-txt-primary-default);--ngd-default-edge-label-border-color: var(--ngd-colors-gray-500);--ngd-background-dot-color: var(--ngd-colors-gray-500);--ngd-background-line-minor-width: .5;--ngd-background-line-major-width: 1;--ngd-background-line-minor-opacity: .5;--ngd-background-line-major-opacity: .6;--ngd-minimap-background: var(--ngd-minimap-bg-primary-default);--ngd-minimap-border-color: var(--ngd-minimap-stroke-primary-default);--ngd-minimap-shadow-color: var(--ngd-shadow);--ngd-minimap-border-radius: 1rem;--ngd-minimap-padding: .5rem;--ngd-minimap-margin: 1rem;--ngd-minimap-node-color: var(--ngd-colors-gray-400);--ngd-minimap-node-opacity: .8;--ngd-minimap-diagram-bounds-opacity: .3;--ngd-minimap-diagram-bounds-color: var(--ngd-colors-gray-400);--ngd-minimap-viewport-stroke-color: var(--ngd-colors-gray-400);--ngd-minimap-viewport-stroke-width: 1;--ngd-nav-button-color: var(--ngd-nav-button-primary-default);--ngd-nav-button-size: 1.25rem;--ngd-nav-button-border-radius: .5rem;--ngd-nav-button-padding: .6875rem;--ngd-nav-button-background-color-hover: var(--ngd-nav-button-primary-hover);--ngd-nav-button-color-active: var(--ngd-nav-button-primary-pressed);--ngd-nav-button-color-disabled: var(--ngd-nav-button-primary-disabled);--ngd-zoom-controls-font-size: .8125rem;--ngd-zoom-controls-font-weight: 500;--ngd-zoom-controls-color: var(--ngd-nav-button-primary-default)}body{margin:0;font-family:Lato}.mat-step-icon{display:none!important}
</style><link rel="stylesheet" href="styles-Q6DDKUTS.css" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="styles-Q6DDKUTS.css"></noscript><style ng-app-id="ng">.headerMain[_ngcontent-ng-c3305443376]{display:flex;justify-content:space-between;align-items:center;padding:0 24px;height:74px;background-color:#fff;border-bottom:1px solid #eceef1;box-shadow:0 1px 4px #1018280d}.header-left[_ngcontent-ng-c3305443376], .header-center[_ngcontent-ng-c3305443376], .header-right[_ngcontent-ng-c3305443376]{display:flex;align-items:center;gap:20px}.header-section[_ngcontent-ng-c3305443376]{display:flex;align-items:center;gap:12px}.section-label[_ngcontent-ng-c3305443376]{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#7c82a1}.section-dropdown[_ngcontent-ng-c3305443376]{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:1px solid #e4e7ef;border-radius:999px;background-color:#f7f8fb;color:#111827;font-size:14px;font-weight:600;cursor:pointer}.section-dropdown[_ngcontent-ng-c3305443376]:hover{background-color:#eef1fb}.dropdown-arrow[_ngcontent-ng-c3305443376]{display:inline-flex;font-size:12px;color:#5f67a1}.section-divider[_ngcontent-ng-c3305443376]{width:1px;height:36px;background-color:#e4e7ef}.icon-button[_ngcontent-ng-c3305443376], .notification-button[_ngcontent-ng-c3305443376]{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:none;border-radius:14px;background-color:#f6f7fb;color:#1f2937;font-size:18px;cursor:pointer}.icon-button[_ngcontent-ng-c3305443376]:hover, .notification-button[_ngcontent-ng-c3305443376]:hover{background-color:#edeff6}.notification-badge[_ngcontent-ng-c3305443376]{position:absolute;top:6px;right:6px;min-width:18px;height:18px;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;background-color:#ff4d6d;color:#fff;font-size:11px;font-weight:700}.profile-pill[_ngcontent-ng-c3305443376]{display:inline-flex;align-items:center;gap:12px;padding:10px 16px;border:1px solid #e4e7ef;border-radius:999px;background-color:#fff;cursor:pointer}.avatar[_ngcontent-ng-c3305443376]{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#f76cbb,#6c77ff);color:#fff;font-size:13px;font-weight:700}.profile-name[_ngcontent-ng-c3305443376]{font-size:14px;font-weight:600;color:#111827}.app-name[_ngcontent-ng-c3305443376]{font-size:18px;font-weight:700}</style><style ng-app-id="ng">.create-shell[_ngcontent-ng-c1022930637]{display:flex;flex-direction:column;height:100vh;width:100%;background:#f8f9fa}.stepper-header[_ngcontent-ng-c1022930637]{background:#fff;padding:0 32px;border-bottom:1px solid #e2e8f0;flex-shrink:0;box-shadow:0 2px 8px #0000000a}.content-wrapper[_ngcontent-ng-c1022930637]{display:flex;flex:1;min-height:0;overflow:hidden}.sidebar[_ngcontent-ng-c1022930637]{width:300px;background:#fff;border-right:1px solid #e2e8f0;padding:32px 24px;overflow-y:auto;flex-shrink:0;min-height:0}.main-content[_ngcontent-ng-c1022930637]{flex:1;overflow-y:auto;padding:32px;min-height:0}.custom-stepper[_ngcontent-ng-c1022930637]{width:100%;background:transparent!important;display:flex;justify-content:center}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-horizontal-stepper-header-container[_ngcontent-ng-c1022930637]{padding:0;display:flex;gap:16px;flex-wrap:wrap}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-step-header[_ngcontent-ng-c1022930637]{min-width:auto;background:transparent!important;padding:12px 0;border:none!important;position:relative;display:flex;align-items:center;gap:8px}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-step-header[_ngcontent-ng-c1022930637]:before{content:"";position:absolute;bottom:-24px;left:0;right:0;height:2px;background:#dbe2f0}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-step-header[_ngcontent-ng-c1022930637]:first-child:before{width:calc(100% + 8px)}.step-label-wrapper[_ngcontent-ng-c1022930637]{display:flex;align-items:center;gap:12px;padding:0}.step-number[_ngcontent-ng-c1022930637]{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:#d3d7e6;color:#fff;font-weight:700;font-size:13px}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-step-header.mat-active[_ngcontent-ng-c1022930637]   .step-number[_ngcontent-ng-c1022930637]{background:#f43f5e}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-step-header.mat-completed[_ngcontent-ng-c1022930637]   .step-number[_ngcontent-ng-c1022930637]{background:#22c55e}.step-text[_ngcontent-ng-c1022930637]{display:flex;flex-direction:column;gap:2px;white-space:nowrap}.step-label[_ngcontent-ng-c1022930637]{font-size:11px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.05em}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-step-header.mat-active[_ngcontent-ng-c1022930637]   .step-label[_ngcontent-ng-c1022930637]{color:#f43f5e}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-step-header.mat-completed[_ngcontent-ng-c1022930637]   .step-label[_ngcontent-ng-c1022930637]{color:#22c55e}.content-wrapper[_ngcontent-ng-c1022930637]{display:flex;flex:1;overflow:hidden}.sidebar[_ngcontent-ng-c1022930637]{width:300px;background:#fff;border-right:1px solid #e2e8f0;padding:32px 24px;overflow-y:auto;flex-shrink:0}.sidebar-content[_ngcontent-ng-c1022930637]{display:flex;flex-direction:column;gap:28px}.sidebar-section[_ngcontent-ng-c1022930637]{display:flex;flex-direction:column;gap:8px}.sidebar-label[_ngcontent-ng-c1022930637]{font-size:12px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.05em;margin:0}.sidebar-title[_ngcontent-ng-c1022930637]{font-size:18px;font-weight:700;color:#111827;margin:0;line-height:1.3}.sidebar-description[_ngcontent-ng-c1022930637]{font-size:14px;color:#475569;margin:0;line-height:1.6}.tags-list[_ngcontent-ng-c1022930637]{display:flex;flex-wrap:wrap;gap:8px}.tag[_ngcontent-ng-c1022930637]{display:inline-block;padding:6px 12px;background:#1f2937;color:#fff;border-radius:6px;font-size:12px;font-weight:600}.main-content[_ngcontent-ng-c1022930637]{flex:1;overflow-y:auto;padding:32px}.step-view[_ngcontent-ng-c1022930637]{max-width:1000px}.step-content[_ngcontent-ng-c1022930637]{width:100%}.content-header[_ngcontent-ng-c1022930637]{margin-bottom:24px}.content-header[_ngcontent-ng-c1022930637]   h2[_ngcontent-ng-c1022930637]{font-size:28px;font-weight:700;color:#111827;margin:0}.content-description[_ngcontent-ng-c1022930637]{font-size:15px;color:#475569;margin:0 0 32px;line-height:1.6}.context-sections[_ngcontent-ng-c1022930637]{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:16px;margin-bottom:40px}.context-item[_ngcontent-ng-c1022930637]{display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;cursor:pointer;transition:all .2s ease}.context-item[_ngcontent-ng-c1022930637]:hover{background:#f1f5f9;border-color:#cbd5e1}.context-label[_ngcontent-ng-c1022930637]{font-size:11px;font-weight:600;color:#64748b;text-align:center;text-transform:uppercase;letter-spacing:.05em}.context-icon[_ngcontent-ng-c1022930637]{font-size:32px}.quick-links[_ngcontent-ng-c1022930637]{margin-bottom:40px}.quick-links[_ngcontent-ng-c1022930637]   h3[_ngcontent-ng-c1022930637]{font-size:14px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.05em;margin:0 0 16px}.links-grid[_ngcontent-ng-c1022930637]{display:flex;flex-wrap:wrap;gap:12px}.quick-link[_ngcontent-ng-c1022930637]{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;background:#f1f5f9;color:#0f172a;border-radius:8px;text-decoration:none;font-size:13px;font-weight:500;border:1px solid #e2e8f0;transition:all .2s ease}.quick-link[_ngcontent-ng-c1022930637]:hover{background:#e2e8f0}.selected-context[_ngcontent-ng-c1022930637]{background:#fff;padding:24px;border-radius:12px;border:1px solid #e2e8f0}.selected-context[_ngcontent-ng-c1022930637]   h3[_ngcontent-ng-c1022930637]{font-size:13px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.05em;margin:0 0 16px}.context-item-card[_ngcontent-ng-c1022930637]{display:flex;align-items:center;gap:16px;padding:16px;background:#f8fafc;border-radius:8px;margin-bottom:12px;border:1px solid #e2e8f0}.item-icon[_ngcontent-ng-c1022930637]{font-size:20px;flex-shrink:0}.item-info[_ngcontent-ng-c1022930637]{flex:1;min-width:0}.item-name[_ngcontent-ng-c1022930637]{font-size:14px;font-weight:600;color:#111827;margin:0 0 4px}.item-meta[_ngcontent-ng-c1022930637]{font-size:12px;color:#64748b;margin:0}.item-input[_ngcontent-ng-c1022930637]{flex:1;padding:8px 12px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px;color:#475569;min-width:200px}.remove-btn[_ngcontent-ng-c1022930637], .action-btn[_ngcontent-ng-c1022930637]{padding:6px 12px;background:transparent;border:none;cursor:pointer;font-size:16px;transition:all .2s ease;flex-shrink:0}.action-btn.confirm[_ngcontent-ng-c1022930637]{color:#22c55e}.action-btn.cancel[_ngcontent-ng-c1022930637]{color:#f43f5e}.add-context-btn[_ngcontent-ng-c1022930637]{padding:12px;text-align:center;color:#3b82f6;font-size:13px;font-weight:600;cursor:pointer;background:#eff6ff;border:1px dashed #3b82f6;border-radius:8px;transition:all .2s ease}.add-context-btn[_ngcontent-ng-c1022930637]:hover{background:#dbeafe}.graph-panel[_ngcontent-ng-c1022930637]{padding:24px;background:#fff;border:1px solid #e2e8f0;border-radius:20px;min-height:520px}.diagram-canvas[_ngcontent-ng-c1022930637]{width:100%;min-height:520px;height:520px;border-radius:18px;overflow:hidden}.diagram-canvas[_ngcontent-ng-c1022930637]   ng-diagram[_ngcontent-ng-c1022930637]{width:100%;height:100%}@media(max-width:980px){.graph-panel[_ngcontent-ng-c1022930637]{min-height:420px}.diagram-canvas[_ngcontent-ng-c1022930637]{min-height:420px;height:420px}}.action-row[_ngcontent-ng-c1022930637]{display:flex;justify-content:flex-end;gap:12px;padding:20px 32px;background:#fff;border-top:1px solid #e2e8f0;flex-shrink:0}.btn[_ngcontent-ng-c1022930637]{min-width:110px;padding:12px 20px;border-radius:6px;border:none;font-size:14px;font-weight:600;cursor:pointer;transition:all .2s ease}.btn.secondary[_ngcontent-ng-c1022930637]{color:#475569;background:#f1f5f9;border:1px solid #cbd5e1}.btn.secondary[_ngcontent-ng-c1022930637]:hover{background:#e2e8f0}.btn.primary[_ngcontent-ng-c1022930637]{color:#fff;background:#2563eb}.btn.primary[_ngcontent-ng-c1022930637]:hover{background:#1d4ed8}.btn[_ngcontent-ng-c1022930637]:disabled{opacity:.5;cursor:not-allowed}.custom-stepper[_ngcontent-ng-c1022930637]   .mat-horizontal-stepper-line[_ngcontent-ng-c1022930637]{background:transparent!important}</style><style ng-app-id="ng">.mat-stepper-vertical,
.mat-stepper-horizontal {
  display: block;
  font-family: var(--mat-stepper-container-text-font, var(--mat-sys-body-medium-font));
  background: var(--mat-stepper-container-color, var(--mat-sys-surface));
}

.mat-horizontal-stepper-header-wrapper {
  align-items: center;
  display: flex;
}

.mat-horizontal-stepper-header-container {
  white-space: nowrap;
  display: flex;
  align-items: center;
  flex-grow: 1;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container {
  align-items: flex-start;
}
.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container {
  order: 1;
}

.mat-stepper-horizontal-line {
  border-top-width: 1px;
  border-top-style: solid;
  flex: auto;
  height: 0;
  margin: 0 -16px;
  min-width: 32px;
  border-top-color: var(--mat-stepper-line-color, var(--mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-stepper-horizontal-line {
  margin: 0;
  min-width: 0;
  position: relative;
  top: calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}

.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  border-top-width: 1px;
  border-top-style: solid;
  content: "";
  display: inline-block;
  height: 0;
  position: absolute;
  width: calc(50% - 20px);
}

.mat-horizontal-stepper-header {
  display: flex;
  overflow: hidden;
  align-items: center;
  padding: 0 24px;
  height: var(--mat-stepper-header-height, 72px);
}
.mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 8px;
  flex: none;
}
[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 8px;
}
.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon {
  margin: 0;
}
.mat-horizontal-stepper-header::before, .mat-horizontal-stepper-header::after {
  border-top-color: var(--mat-stepper-line-color, var(--mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  padding: calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after {
  top: calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  box-sizing: border-box;
  flex-direction: column;
  height: auto;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  right: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before {
  left: 0;
}
[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after {
  display: none;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label {
  padding: 16px 0 0 0;
  text-align: center;
  width: 100%;
}

.mat-vertical-stepper-header {
  display: flex;
  align-items: center;
  height: 24px;
  padding: calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-vertical-stepper-header .mat-step-icon {
  margin-right: 12px;
}
[dir=rtl] .mat-vertical-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 12px;
}

.mat-horizontal-stepper-wrapper {
  display: flex;
  flex-direction: column;
}

.mat-horizontal-stepper-content {
  visibility: hidden;
  overflow: hidden;
  outline: 0;
  height: 0;
}
.mat-stepper-animations-enabled .mat-horizontal-stepper-content {
  transition: transform var(--mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous {
  transform: translate3d(-100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next {
  transform: translate3d(100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  visibility: visible;
  transform: none;
  height: auto;
}
.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  overflow: visible;
}

.mat-horizontal-content-container {
  overflow: hidden;
  padding: 0 24px 24px 24px;
}
@media (forced-colors: active) {
  .mat-horizontal-content-container {
    outline: solid 1px;
  }
}
.mat-stepper-header-position-bottom .mat-horizontal-content-container {
  padding: 24px 24px 0 24px;
}

.mat-vertical-content-container {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
  margin-left: 36px;
  border: 0;
  position: relative;
}
.mat-stepper-animations-enabled .mat-vertical-content-container {
  transition: grid-template-rows var(--mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-vertical-content-container.mat-vertical-content-container-active {
  grid-template-rows: 1fr;
}
.mat-step:last-child .mat-vertical-content-container {
  border: none;
}
@media (forced-colors: active) {
  .mat-vertical-content-container {
    outline: solid 1px;
  }
}
[dir=rtl] .mat-vertical-content-container {
  margin-left: 0;
  margin-right: 36px;
}
@supports not (grid-template-rows: 0fr) {
  .mat-vertical-content-container {
    height: 0;
  }
  .mat-vertical-content-container.mat-vertical-content-container-active {
    height: auto;
  }
}

.mat-stepper-vertical-line::before {
  content: "";
  position: absolute;
  left: 0;
  border-left-width: 1px;
  border-left-style: solid;
  border-left-color: var(--mat-stepper-line-color, var(--mat-sys-outline));
  top: calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));
  bottom: calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));
}
[dir=rtl] .mat-stepper-vertical-line::before {
  left: auto;
  right: 0;
}

.mat-vertical-stepper-content {
  overflow: hidden;
  outline: 0;
  visibility: hidden;
}
.mat-stepper-animations-enabled .mat-vertical-stepper-content {
  transition: visibility var(--mat-stepper-animation-duration, 0) linear;
}
.mat-vertical-content-container-active > .mat-vertical-stepper-content {
  visibility: visible;
}

.mat-vertical-content {
  padding: 0 24px 24px 24px;
}
</style><style ng-app-id="ng">.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
</style><style ng-app-id="ng">@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
</style><style ng-app-id="ng">.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
</style><style ng-app-id="ng">.mat-step-header {
  overflow: hidden;
  outline: none;
  cursor: pointer;
  position: relative;
  box-sizing: content-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-step-header:focus-visible .mat-focus-indicator::before {
  content: "";
}
.mat-step-header:hover[aria-disabled=true] {
  cursor: default;
}
.mat-step-header:hover:not([aria-disabled]), .mat-step-header:hover[aria-disabled=false] {
  background-color: var(--mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
  border-radius: var(--mat-stepper-header-hover-state-layer-shape, var(--mat-sys-corner-medium));
}
.mat-step-header.cdk-keyboard-focused, .mat-step-header.cdk-program-focused {
  background-color: var(--mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
  border-radius: var(--mat-stepper-header-focus-state-layer-shape, var(--mat-sys-corner-medium));
}
@media (hover: none) {
  .mat-step-header:hover {
    background: none;
  }
}
@media (forced-colors: active) {
  .mat-step-header {
    outline: solid 1px;
  }
  .mat-step-header[aria-selected=true] .mat-step-label {
    text-decoration: underline;
  }
  .mat-step-header[aria-disabled=true] {
    outline-color: GrayText;
  }
  .mat-step-header[aria-disabled=true] .mat-step-label,
  .mat-step-header[aria-disabled=true] .mat-step-icon,
  .mat-step-header[aria-disabled=true] .mat-step-optional {
    color: GrayText;
  }
}

.mat-step-optional {
  font-size: 12px;
  color: var(--mat-stepper-header-optional-label-text-color, var(--mat-sys-on-surface-variant));
}

.mat-step-sub-label-error {
  font-size: 12px;
  font-weight: normal;
}

.mat-step-icon {
  border-radius: 50%;
  height: 24px;
  width: 24px;
  flex-shrink: 0;
  position: relative;
  color: var(--mat-stepper-header-icon-foreground-color, var(--mat-sys-surface));
  background-color: var(--mat-stepper-header-icon-background-color, var(--mat-sys-on-surface-variant));
}

.mat-step-icon-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
}

.mat-step-icon .mat-icon {
  font-size: 16px;
  height: 16px;
  width: 16px;
}

.mat-step-icon-state-error {
  background-color: var(--mat-stepper-header-error-state-icon-background-color, transparent);
  color: var(--mat-stepper-header-error-state-icon-foreground-color, var(--mat-sys-error));
}
.mat-step-icon-state-error .mat-icon {
  font-size: 24px;
  height: 24px;
  width: 24px;
}

.mat-step-label {
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 50px;
  vertical-align: middle;
  font-family: var(--mat-stepper-header-label-text-font, var(--mat-sys-title-small-font));
  font-size: var(--mat-stepper-header-label-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-stepper-header-label-text-weight, var(--mat-sys-title-small-weight));
  color: var(--mat-stepper-header-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-active {
  color: var(--mat-stepper-header-selected-state-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-error {
  color: var(--mat-stepper-header-error-state-label-text-color, var(--mat-sys-error));
  font-size: var(--mat-stepper-header-error-state-label-text-size, var(--mat-sys-title-small-size));
}
.mat-step-label.mat-step-label-selected {
  font-size: var(--mat-stepper-header-selected-state-label-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-stepper-header-selected-state-label-text-weight, var(--mat-sys-title-small-weight));
}
.mat-step-header-empty-label .mat-step-label {
  min-width: 0;
}

.mat-step-text-label {
  text-overflow: ellipsis;
  overflow: hidden;
}

.mat-step-header .mat-step-header-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-step-icon-selected {
  background-color: var(--mat-stepper-header-selected-state-icon-background-color, var(--mat-sys-primary));
  color: var(--mat-stepper-header-selected-state-icon-foreground-color, var(--mat-sys-on-primary));
}

.mat-step-icon-state-done {
  background-color: var(--mat-stepper-header-done-state-icon-background-color, var(--mat-sys-primary));
  color: var(--mat-stepper-header-done-state-icon-foreground-color, var(--mat-sys-on-primary));
}

.mat-step-icon-state-edit {
  background-color: var(--mat-stepper-header-edit-state-icon-background-color, var(--mat-sys-primary));
  color: var(--mat-stepper-header-edit-state-icon-foreground-color, var(--mat-sys-on-primary));
}
</style><style ng-app-id="ng">.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
</style><style ng-app-id="ng">.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click","keydown"],[]);</script>
  <app-root ng-version="21.2.9" ngh="6" ng-server-context="ssg"><app-header _nghost-ng-c3305443376 ngh="0"><div _ngcontent-ng-c3305443376 class="headerMain"><div _ngcontent-ng-c3305443376 class="header-left"><span _ngcontent-ng-c3305443376 class="app-name">Knowledge Repo</span></div><div _ngcontent-ng-c3305443376 class="header-center"><div _ngcontent-ng-c3305443376 class="header-section"><span _ngcontent-ng-c3305443376 class="section-label">Application</span><button _ngcontent-ng-c3305443376 type="button" class="section-dropdown"><span _ngcontent-ng-c3305443376>Med Claims</span><span _ngcontent-ng-c3305443376 class="dropdown-arrow">▾</span></button></div><div _ngcontent-ng-c3305443376 class="section-divider"></div><div _ngcontent-ng-c3305443376 class="header-section"><span _ngcontent-ng-c3305443376 class="section-label">Project</span><button _ngcontent-ng-c3305443376 type="button" class="section-dropdown"><span _ngcontent-ng-c3305443376>Pensions &amp; Annuity</span><span _ngcontent-ng-c3305443376 class="dropdown-arrow">▾</span></button></div></div><div _ngcontent-ng-c3305443376 class="header-right"><button _ngcontent-ng-c3305443376 type="button" aria-label="Favorites" class="icon-button"><span _ngcontent-ng-c3305443376 class="icon">❤</span></button><button _ngcontent-ng-c3305443376 type="button" aria-label="Notifications" class="icon-button notification-button"><span _ngcontent-ng-c3305443376 class="icon">🔔</span><span _ngcontent-ng-c3305443376 class="notification-badge">2</span></button><div _ngcontent-ng-c3305443376 class="profile-pill"><div _ngcontent-ng-c3305443376 class="avatar">CT</div><span _ngcontent-ng-c3305443376 class="profile-name">Catarina Thomas</span><span _ngcontent-ng-c3305443376 class="dropdown-arrow">▾</span></div></div></div></app-header><router-outlet></router-outlet><app-create _nghost-ng-c1022930637 ngh="5"><section _ngcontent-ng-c1022930637 class="create-shell"><div _ngcontent-ng-c1022930637 class="stepper-header"><mat-horizontal-stepper _ngcontent-ng-c1022930637 linear="false" class="custom-stepper mat-stepper-horizontal mat-stepper-label-position-end" style="--mat-stepper-animation-duration: 0ms;" ngh="2"><mat-step _ngcontent-ng-c1022930637 hidden ngh="3"><!----></mat-step><!----><mat-step _ngcontent-ng-c1022930637 hidden ngh="3"><!----></mat-step><!----><mat-step _ngcontent-ng-c1022930637 hidden ngh="3"><!----></mat-step><!----><mat-step _ngcontent-ng-c1022930637 hidden ngh="3"><!----></mat-step><!----><mat-step _ngcontent-ng-c1022930637 hidden ngh="3"><!----></mat-step><!----><!----><!----><div class="mat-horizontal-stepper-wrapper"><!----><div aria-orientation="horizontal" role="tablist" class="mat-horizontal-stepper-header-container"><mat-step-header role="tab" class="mat-step-header mat-horizontal-stepper-header mat-primary" tabindex="0" id="cdk-stepper-0-label-0" aria-posinset="1" aria-setsize="5" aria-selected="true" aria-controls="cdk-stepper-0-content-0" ngh="1" jsaction="click:;keydown:;"><div matripple class="mat-ripple mat-step-header-ripple mat-focus-indicator"></div><div class="mat-step-icon mat-step-icon-state-number mat-step-icon-selected"><div class="mat-step-icon-content"><!----><span aria-hidden="true">1</span><!----><!----><!----></div></div><div class="mat-step-label mat-step-label-active mat-step-label-selected"><div class="mat-step-text-label"><div _ngcontent-ng-c1022930637 class="step-label-wrapper"><span _ngcontent-ng-c1022930637 class="step-number">1</span><div _ngcontent-ng-c1022930637 class="step-text"><span _ngcontent-ng-c1022930637 class="step-label">Associate Context</span></div></div><!----></div><!----><!----><!----><!----></div></mat-step-header><!----><div class="mat-stepper-horizontal-line"></div><!----><mat-step-header role="tab" class="mat-step-header mat-horizontal-stepper-header mat-primary" tabindex="-1" id="cdk-stepper-0-label-1" aria-posinset="2" aria-setsize="5" aria-selected="false" aria-controls="cdk-stepper-0-content-1" ngh="1" jsaction="click:;keydown:;"><div matripple class="mat-ripple mat-step-header-ripple mat-focus-indicator"></div><div class="mat-step-icon mat-step-icon-state-number"><div class="mat-step-icon-content"><!----><span aria-hidden="true">2</span><!----><!----><!----></div></div><div class="mat-step-label mat-step-label-active"><div class="mat-step-text-label"><div _ngcontent-ng-c1022930637 class="step-label-wrapper"><span _ngcontent-ng-c1022930637 class="step-number">2</span><div _ngcontent-ng-c1022930637 class="step-text"><span _ngcontent-ng-c1022930637 class="step-label">Review Baseline KG</span></div></div><!----></div><!----><!----><!----><!----></div></mat-step-header><!----><div class="mat-stepper-horizontal-line"></div><!----><mat-step-header role="tab" class="mat-step-header mat-horizontal-stepper-header mat-primary" tabindex="-1" id="cdk-stepper-0-label-2" aria-posinset="3" aria-setsize="5" aria-selected="false" aria-controls="cdk-stepper-0-content-2" ngh="1" jsaction="click:;keydown:;"><div matripple class="mat-ripple mat-step-header-ripple mat-focus-indicator"></div><div class="mat-step-icon mat-step-icon-state-number"><div class="mat-step-icon-content"><!----><span aria-hidden="true">3</span><!----><!----><!----></div></div><div class="mat-step-label mat-step-label-active"><div class="mat-step-text-label"><div _ngcontent-ng-c1022930637 class="step-label-wrapper"><span _ngcontent-ng-c1022930637 class="step-number">3</span><div _ngcontent-ng-c1022930637 class="step-text"><span _ngcontent-ng-c1022930637 class="step-label">Review Enriched KG</span></div></div><!----></div><!----><!----><!----><!----></div></mat-step-header><!----><div class="mat-stepper-horizontal-line"></div><!----><mat-step-header role="tab" class="mat-step-header mat-horizontal-stepper-header mat-primary" tabindex="-1" id="cdk-stepper-0-label-3" aria-posinset="4" aria-setsize="5" aria-selected="false" aria-controls="cdk-stepper-0-content-3" ngh="1" jsaction="click:;keydown:;"><div matripple class="mat-ripple mat-step-header-ripple mat-focus-indicator"></div><div class="mat-step-icon mat-step-icon-state-number"><div class="mat-step-icon-content"><!----><span aria-hidden="true">4</span><!----><!----><!----></div></div><div class="mat-step-label mat-step-label-active"><div class="mat-step-text-label"><div _ngcontent-ng-c1022930637 class="step-label-wrapper"><span _ngcontent-ng-c1022930637 class="step-number">4</span><div _ngcontent-ng-c1022930637 class="step-text"><span _ngcontent-ng-c1022930637 class="step-label">Generate Test Cases</span></div></div><!----></div><!----><!----><!----><!----></div></mat-step-header><!----><div class="mat-stepper-horizontal-line"></div><!----><mat-step-header role="tab" class="mat-step-header mat-horizontal-stepper-header mat-primary" tabindex="-1" id="cdk-stepper-0-label-4" aria-posinset="5" aria-setsize="5" aria-selected="false" aria-controls="cdk-stepper-0-content-4" ngh="1" jsaction="click:;keydown:;"><div matripple class="mat-ripple mat-step-header-ripple mat-focus-indicator"></div><div class="mat-step-icon mat-step-icon-state-number"><div class="mat-step-icon-content"><!----><span aria-hidden="true">5</span><!----><!----><!----></div></div><div class="mat-step-label mat-step-label-active"><div class="mat-step-text-label"><div _ngcontent-ng-c1022930637 class="step-label-wrapper"><span _ngcontent-ng-c1022930637 class="step-number">5</span><div _ngcontent-ng-c1022930637 class="step-text"><span _ngcontent-ng-c1022930637 class="step-label">Review Test Cases</span></div></div><!----></div><!----><!----><!----><!----></div></mat-step-header><!----><!----><!----></div><!----><!----><div class="mat-horizontal-content-container"><div role="tabpanel" class="mat-horizontal-stepper-content mat-horizontal-stepper-content-current" id="cdk-stepper-0-content-0" aria-labelledby="cdk-stepper-0-label-0"><!----><div _ngcontent-ng-c1022930637></div><!----><!----></div><div role="tabpanel" class="mat-horizontal-stepper-content mat-horizontal-stepper-content-next" id="cdk-stepper-0-content-1" aria-labelledby="cdk-stepper-0-label-1" inert><!----><div _ngcontent-ng-c1022930637></div><!----><!----></div><div role="tabpanel" class="mat-horizontal-stepper-content mat-horizontal-stepper-content-next" id="cdk-stepper-0-content-2" aria-labelledby="cdk-stepper-0-label-2" inert><!----><div _ngcontent-ng-c1022930637></div><!----><!----></div><div role="tabpanel" class="mat-horizontal-stepper-content mat-horizontal-stepper-content-next" id="cdk-stepper-0-content-3" aria-labelledby="cdk-stepper-0-label-3" inert><!----><div _ngcontent-ng-c1022930637></div><!----><!----></div><div role="tabpanel" class="mat-horizontal-stepper-content mat-horizontal-stepper-content-next" id="cdk-stepper-0-content-4" aria-labelledby="cdk-stepper-0-label-4" inert><!----><div _ngcontent-ng-c1022930637></div><!----><!----></div><!----></div></div><!----><!----><!----><!----></mat-horizontal-stepper></div><div _ngcontent-ng-c1022930637 class="content-wrapper"><aside _ngcontent-ng-c1022930637 class="sidebar"><div _ngcontent-ng-c1022930637 class="sidebar-content"><div _ngcontent-ng-c1022930637 class="sidebar-section"><h3 _ngcontent-ng-c1022930637 class="sidebar-label">Knowledge Graph Name :</h3><p _ngcontent-ng-c1022930637 class="sidebar-title">Claims_Extraction_Baseline</p></div><div _ngcontent-ng-c1022930637 class="sidebar-section"><h3 _ngcontent-ng-c1022930637 class="sidebar-label">Summary</h3><p _ngcontent-ng-c1022930637 class="sidebar-description">Lorem ipsum dolor sit amet consectetur. Dictum amet feugiat dignissim mesuada. Amet malesuada pede elementum.</p></div><div _ngcontent-ng-c1022930637 class="sidebar-section"><h3 _ngcontent-ng-c1022930637 class="sidebar-label">Tags</h3><div _ngcontent-ng-c1022930637 class="tags-list"><span _ngcontent-ng-c1022930637 class="tag">Tag 1</span><span _ngcontent-ng-c1022930637 class="tag">Tag 2</span><span _ngcontent-ng-c1022930637 class="tag">Tag 2</span><span _ngcontent-ng-c1022930637 class="tag">Tag 2</span><span _ngcontent-ng-c1022930637 class="tag">Tag 2</span></div></div></div></aside><!----><main _ngcontent-ng-c1022930637 class="main-content"><div _ngcontent-ng-c1022930637 class="step-content"><div _ngcontent-ng-c1022930637 class="step-view"><div _ngcontent-ng-c1022930637 class="content-header"><h2 _ngcontent-ng-c1022930637>Associate Context</h2></div><p _ngcontent-ng-c1022930637 class="content-description">Due to multiple data source to build a comprehensive knowledge graph of your application context.</p><div _ngcontent-ng-c1022930637 class="context-sections"><div _ngcontent-ng-c1022930637 class="context-item"><span _ngcontent-ng-c1022930637 class="context-label">ADD SOURCES</span><div _ngcontent-ng-c1022930637 class="context-icon">📁</div></div><div _ngcontent-ng-c1022930637 class="context-item"><span _ngcontent-ng-c1022930637 class="context-label">LOCAL FILES</span><div _ngcontent-ng-c1022930637 class="context-icon">📄</div></div><div _ngcontent-ng-c1022930637 class="context-item"><span _ngcontent-ng-c1022930637 class="context-label">KNOWLEDGE BASE</span><div _ngcontent-ng-c1022930637 class="context-icon">📚</div></div><div _ngcontent-ng-c1022930637 class="context-item"><span _ngcontent-ng-c1022930637 class="context-label">WM REQ</span><div _ngcontent-ng-c1022930637 class="context-icon">📋</div></div><div _ngcontent-ng-c1022930637 class="context-item"><span _ngcontent-ng-c1022930637 class="context-label">WM TCM</span><div _ngcontent-ng-c1022930637 class="context-icon">📊</div></div><div _ngcontent-ng-c1022930637 class="context-item"><span _ngcontent-ng-c1022930637 class="context-label">CODE REPO</span><div _ngcontent-ng-c1022930637 class="context-icon">💻</div></div></div><div _ngcontent-ng-c1022930637 class="quick-links"><h3 _ngcontent-ng-c1022930637>Quick Links</h3><div _ngcontent-ng-c1022930637 class="links-grid"><a _ngcontent-ng-c1022930637 href="#" class="quick-link">🔗 Jira</a><a _ngcontent-ng-c1022930637 href="#" class="quick-link">🔗 Confluence</a><a _ngcontent-ng-c1022930637 href="#" class="quick-link">☁️ Sharepoint</a><a _ngcontent-ng-c1022930637 href="#" class="quick-link">👥 Teams</a><a _ngcontent-ng-c1022930637 href="#" class="quick-link">☁️ Azure</a></div></div><div _ngcontent-ng-c1022930637 class="selected-context"><h3 _ngcontent-ng-c1022930637>SELECTED CONTEXT</h3><div _ngcontent-ng-c1022930637 class="context-item-card"><span _ngcontent-ng-c1022930637 class="item-icon">📁</span><div _ngcontent-ng-c1022930637 class="item-info"><p _ngcontent-ng-c1022930637 class="item-name">Pension_V1</p><p _ngcontent-ng-c1022930637 class="item-meta">Local Files/12 MB</p></div><button _ngcontent-ng-c1022930637 class="remove-btn">🗑️</button></div><div _ngcontent-ng-c1022930637 class="context-item-card"><span _ngcontent-ng-c1022930637 class="item-icon">🔗</span><div _ngcontent-ng-c1022930637 class="item-info"><p _ngcontent-ng-c1022930637 class="item-name">Jira/Story-44</p><p _ngcontent-ng-c1022930637 class="item-meta">Atlassian Claims workflow Enhancements</p></div><input _ngcontent-ng-c1022930637 type="text" placeholder="Lorem ipsum dolor sit amet consectetur. Tempus feugiat in neque." class="item-input"><button _ngcontent-ng-c1022930637 class="action-btn confirm">✓</button><button _ngcontent-ng-c1022930637 class="action-btn cancel">✕</button></div><div _ngcontent-ng-c1022930637 class="context-item-card"><span _ngcontent-ng-c1022930637 class="item-icon">📋</span><div _ngcontent-ng-c1022930637 class="item-info"><p _ngcontent-ng-c1022930637 class="item-name">Rules_Manifest</p><p _ngcontent-ng-c1022930637 class="item-meta">Knowledge Base / Latest Version</p></div><button _ngcontent-ng-c1022930637 class="remove-btn">🗑️</button></div><div _ngcontent-ng-c1022930637 class="add-context-btn">+ Add Additional context</div></div></div><!----><!----><!----></div></main></div><div _ngcontent-ng-c1022930637 class="action-row"><button _ngcontent-ng-c1022930637 mat-button type="button" class="mdc-button mat-mdc-button-base btn secondary mat-mdc-button mat-unthemed _mat-animation-noopable" mat-ripple-loader-uninitialized mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="4" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><span class="mdc-button__label">Cancel</span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button><button _ngcontent-ng-c1022930637 mat-flat-button color="primary" type="button" class="mdc-button mat-mdc-button-base btn primary mdc-button--unelevated mat-mdc-unelevated-button mat-primary _mat-animation-noopable" mat-ripple-loader-uninitialized mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="4" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><span class="mdc-button__label">Next</span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button></div></section></app-create><!----></app-root>
<script src="main-72KAEMFV.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{},{"t":{"3":"t7","4":"t8","6":"t11","7":"t13","8":"t14","9":"t15"},"c":{"3":[],"4":[{"i":"t8","r":3,"t":{"0":"t9","1":"t10"},"c":{"0":[{"i":"t9","r":1}],"1":[]}}],"6":[{"i":"t11","r":1,"c":{"1":[{"i":"t12","r":1}]}}],"7":[],"8":[],"9":[]}},{"t":{"0":"t0","1":"t1","2":"t20","3":"t6","5":"t4"},"c":{"0":[{"i":"t0","r":11}],"1":[{"i":"t1","r":1,"t":{"1":"t2","2":"t3","5":"t17"},"c":{"1":[],"2":[{"i":"t3","r":2,"c":{"0":[{"i":"t4","r":1,"t":{"2":"t5"},"c":{"2":[{"i":"t5","r":4,"c":{"0":[{"i":"t6","r":1}],"1":[{"i":"t16","r":1}]},"t":{"1":"t16"},"x":4},{"i":"t5","r":3,"c":{"0":[{"i":"t6","r":1}],"1":[]},"t":{"1":"t16"}}]}}]}}],"5":[{"i":"t17","r":1,"c":{"2":[{"i":"t18","r":3,"n":{"1":"hn12fn4f2n2"},"t":{"1":"t19"},"c":{"1":[]}}]}},{"i":"t17","r":1,"c":{"2":[{"i":"t18","r":3,"n":{"1":"hn10fn4fnfn2"},"t":{"1":"t19"},"c":{"1":[]}}]}},{"i":"t17","r":1,"c":{"2":[{"i":"t18","r":3,"n":{"1":"hn8fn4fn2fn2"},"t":{"1":"t19"},"c":{"1":[]}}]}},{"i":"t17","r":1,"c":{"2":[{"i":"t18","r":3,"n":{"1":"hn6fn4fn3fn2"},"t":{"1":"t19"},"c":{"1":[]}}]}},{"i":"t17","r":1,"c":{"2":[{"i":"t18","r":3,"n":{"1":"hn4fn4fn4fn2"},"t":{"1":"t19"},"c":{"1":[]}}]}}]}}],"2":[],"3":[],"5":[]}},{"t":{"0":"t18"},"c":{"0":[]}},{"n":{"2":"hfn","5":"hfn2"}},{"n":{"4":"2f","14":"13fnf","16":"15fnf"},"t":{"4":"t21","6":"t22","9":"t23","10":"t24","11":"t25"},"c":{"4":[{"i":"t21","r":2,"n":{"1":"0n12fn4f2"},"c":{"0":[],"1":[]},"t":{"1":"t12"}},{"i":"t21","r":2,"n":{"1":"0n10fn4fnf"},"c":{"0":[],"1":[]},"t":{"1":"t12"}},{"i":"t21","r":2,"n":{"1":"0n8fn4fn2f"},"c":{"0":[],"1":[]},"t":{"1":"t12"}},{"i":"t21","r":2,"n":{"1":"0n6fn4fn3f"},"c":{"0":[],"1":[]},"t":{"1":"t12"}},{"i":"t21","r":2,"n":{"1":"0n4fn4fn4f"},"c":{"0":[],"1":[]},"t":{"1":"t12"}}],"6":[{"i":"t22","r":1}],"9":[{"i":"t23","r":1}],"10":[],"11":[]}},{"c":{"1":[{"i":"c1022930637","r":1}]}}]}</script></body></html>`;