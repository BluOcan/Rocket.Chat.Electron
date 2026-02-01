export const VRM_WEBVIEW_CSS = `
:root,
body,
.rcx-sidebar--main {
  --rcx-color-surface-light: #0c0d0f !important;
  --rcx-color-surface-tint: #07080a !important;
  --rcx-color-surface-room: #07080a !important;
  --rcx-color-surface-hover: #131416 !important;
  --rcx-color-surface-selected: rgba(143, 61, 77, 0.12) !important;
  --rcx-color-surface-dark: #07080a !important;
  --rcx-color-surface-neutral: #101111 !important;
  --rcx-color-surface-featured: rgba(143, 61, 77, 0.15) !important;
  --rcx-color-surface-featured-hover: rgba(143, 61, 77, 0.22) !important;
  --rcx-color-surface-overlay: rgba(7, 8, 10, 0.85) !important;
  --rcx-color-surface-sidebar: #07080a !important;
  --rcx-color-surface-disabled: #0c0d0f !important;
  --rcx-color-font-default: #f4f4f6 !important;
  --rcx-color-font-secondary-info: #c2c7ca !important;
  --rcx-color-font-hint: #78787c !important;
  --rcx-color-font-disabled: #3a3b3e !important;
  --rcx-color-font-white: #f4f4f6 !important;
  --rcx-color-font-pure-white: #f4f4f6 !important;
  --rcx-color-font-info: #c2c7ca !important;
  --rcx-color-font-danger: #e6123f !important;
  --rcx-color-font-annotation: #78787c !important;
  --rcx-color-font-titles-labels: #f4f4f6 !important;
  --rcx-color-font-on-primary: #f4f4f6 !important;
  --rcx-color-font-on-primary-disabled: rgba(244, 244, 246, 0.4) !important;
  --rcx-color-button-background-primary-default: #8f3d4d !important;
  --rcx-color-button-background-primary-hover: #b34d63 !important;
  --rcx-color-button-background-primary-press: #7a3342 !important;
  --rcx-color-button-background-primary-focus: #8f3d4d !important;
  --rcx-color-button-background-primary-disabled: rgba(143, 61, 77, 0.3) !important;
  --rcx-color-button-font-on-primary: #f4f4f6 !important;
  --rcx-color-button-font-on-primary-disabled: rgba(244, 244, 246, 0.4) !important;
  --rcx-color-button-background-secondary-default: rgba(255, 255, 255, 0.04) !important;
  --rcx-color-button-background-secondary-hover: rgba(255, 255, 255, 0.08) !important;
  --rcx-color-button-background-secondary-press: rgba(255, 255, 255, 0.03) !important;
  --rcx-color-button-background-secondary-focus: rgba(255, 255, 255, 0.06) !important;
  --rcx-color-button-background-secondary-disabled: rgba(255, 255, 255, 0.02) !important;
  --rcx-color-button-font-on-secondary: #c2c7ca !important;
  --rcx-color-button-font-on-secondary-disabled: #3a3b3e !important;
  --rcx-color-button-background-danger-default: #e6123f !important;
  --rcx-color-button-background-danger-hover: #ff2952 !important;
  --rcx-color-button-background-danger-press: #c40e35 !important;
  --rcx-color-button-background-danger-focus: #e6123f !important;
  --rcx-color-button-background-danger-disabled: rgba(230, 18, 63, 0.3) !important;
  --rcx-color-button-font-on-danger: #f4f4f6 !important;
  --rcx-color-button-font-on-danger-disabled: rgba(244, 244, 246, 0.4) !important;
  --rcx-color-button-background-success-default: #16a34a !important;
  --rcx-color-button-background-success-hover: #22c55e !important;
  --rcx-color-button-background-success-press: #15803d !important;
  --rcx-color-button-background-success-focus: #16a34a !important;
  --rcx-color-button-background-success-disabled: rgba(22, 163, 74, 0.3) !important;
  --rcx-color-button-font-on-success: #f4f4f6 !important;
  --rcx-color-button-font-on-success-disabled: rgba(244, 244, 246, 0.4) !important;
  --rcx-color-button-background-warning-default: #f59e0b !important;
  --rcx-color-button-background-warning-hover: #fbbf24 !important;
  --rcx-color-button-background-warning-press: #d97706 !important;
  --rcx-color-button-background-warning-focus: #f59e0b !important;
  --rcx-color-button-background-warning-disabled: rgba(245, 158, 11, 0.3) !important;
  --rcx-color-button-font-on-warning: #07080a !important;
  --rcx-color-button-font-on-warning-disabled: rgba(7, 8, 10, 0.4) !important;
  --rcx-color-button-background-secondary-danger-default: rgba(230, 18, 63, 0.08) !important;
  --rcx-color-button-background-secondary-danger-hover: rgba(230, 18, 63, 0.15) !important;
  --rcx-color-button-background-secondary-danger-press: rgba(230, 18, 63, 0.06) !important;
  --rcx-color-button-background-secondary-danger-focus: rgba(230, 18, 63, 0.1) !important;
  --rcx-color-button-background-secondary-danger-disabled: rgba(230, 18, 63, 0.04) !important;
  --rcx-color-button-font-on-secondary-danger: #e6123f !important;
  --rcx-color-button-font-on-secondary-danger-disabled: rgba(230, 18, 63, 0.3) !important;
  --rcx-color-button-icon-color: #c2c7ca !important;
  --rcx-color-button-icon-hover-background-color: rgba(255, 255, 255, 0.06) !important;
  --rcx-color-button-icon-active-background-color: rgba(255, 255, 255, 0.08) !important;
  --rcx-color-button-icon-focus-shadow-color: rgba(143, 61, 77, 0.15) !important;
  --rcx-color-button-icon-disabled-color: #3a3b3e !important;
  --rcx-color-button-icon-danger-color: #e6123f !important;
  --rcx-color-button-icon-danger-hover-background-color: rgba(230, 18, 63, 0.1) !important;
  --rcx-color-button-icon-info-color: #3b82f6 !important;
  --rcx-color-button-icon-success-color: #4ade80 !important;
  --rcx-color-button-icon-warning-color: #f59e0b !important;
  --rcx-color-stroke-light: rgba(255, 255, 255, 0.04) !important;
  --rcx-color-stroke-medium: rgba(255, 255, 255, 0.08) !important;
  --rcx-color-stroke-dark: rgba(255, 255, 255, 0.12) !important;
  --rcx-color-stroke-extra-dark: rgba(255, 255, 255, 0.16) !important;
  --rcx-color-stroke-extra-light: rgba(255, 255, 255, 0.03) !important;
  --rcx-color-stroke-highlight: #8f3d4d !important;
  --rcx-color-stroke-danger: #e6123f !important;
  --rcx-color-stroke-error: #e6123f !important;
  --rcx-color-shadow-elevation-1: rgba(0, 0, 0, 0.4) !important;
  --rcx-color-shadow-elevation-border: rgba(0, 0, 0, 0.5) !important;
  --rcx-color-shadow-highlight: rgba(143, 61, 77, 0.15) !important;
  --rcx-color-shadow-danger: rgba(230, 18, 63, 0.15) !important;
  --rcx-color-status-background-success: rgba(74, 222, 128, 0.12) !important;
  --rcx-color-status-background-danger: rgba(230, 18, 63, 0.12) !important;
  --rcx-color-status-background-warning: rgba(245, 158, 11, 0.12) !important;
  --rcx-color-status-background-info: rgba(59, 130, 246, 0.12) !important;
  --rcx-color-status-font-on-success: #4ade80 !important;
  --rcx-color-status-font-on-danger: #e6123f !important;
  --rcx-color-status-font-on-warning: #f59e0b !important;
  --rcx-color-status-font-on-info: #3b82f6 !important;
  --rcx-color-status-bullet-online: #4ade80 !important;
  --rcx-color-status-bullet-busy: #e6123f !important;
  --rcx-color-status-bullet-away: #f59e0b !important;
  --rcx-color-status-bullet-offline: #78787c !important;
  --rcx-color-badge-background-level-2: #8f3d4d !important;
  --rcx-color-badge-background-level-3: #e6123f !important;
  --rcx-color-badge-background-level-4: #ff2952 !important;
  --rcx-color-blue-500: #3b82f6 !important;
  --rcx-color-green-500: #4ade80 !important;
  --rcx-color-red-500: #e6123f !important;
  --rcx-color-yellow-500: #f59e0b !important;
  --rcx-color-neutral-100: #f4f4f6 !important;
  --rcx-color-neutral-200: #c2c7ca !important;
  --rcx-color-neutral-300: #78787c !important;
  --rcx-color-neutral-400: #3a3b3e !important;
  --rcx-color-neutral-500: #1a1b1e !important;
  --rcx-color-neutral-600: #131416 !important;
  --rcx-color-neutral-700: #101111 !important;
  --rcx-color-neutral-800: #0c0d0f !important;
  --rcx-color-neutral-900: #07080a !important;
  --sidebar-background: #07080a !important;
  --sidebar-background-hover: #131416 !important;
  --sidebar-background-light: #0c0d0f !important;
  --sidebar-item-text-color: #c2c7ca !important;
  --sidebar-border-color: rgba(255, 255, 255, 0.04) !important;
  --content-background-color: #07080a !important;
  --color-gray: #78787c !important;
  --color-gray-lightest: #131416 !important;
  --color-green: #4ade80 !important;
  --color-red: #e6123f !important;
  --color-yellow: #f59e0b !important;
  --component-color: #f4f4f6 !important;
  --custom-scrollbar-color: rgba(255, 255, 255, 0.08) !important;
  --body-font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif !important;
  --input-border-color: rgba(255, 255, 255, 0.08) !important;
  --flex-nav-background: #0c0d0f !important;
  --loading-bounce-color-dark: #8f3d4d !important;
  --loading-bounce-color-light: #b34d63 !important;
  --rcx-link-color: #b34d63 !important;
  --rcx-link-visited-color: #8f3d4d !important;
}
body, html {
  background-color: #07080a !important;
  color: #f4f4f6 !important;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif !important;
  -webkit-font-smoothing: antialiased !important;
}
.rcx-sidebar--main, .sidebar, nav.rcx-sidebar, .rcx-sidebar {
  background-color: #07080a !important;
  border-right: 1px solid rgba(255, 255, 255, 0.04) !important;
}
.rcx-sidebar-item:hover, .rcx-sidebar-item--highlighted {
  background-color: #131416 !important;
}
.rcx-sidebar-item--selected, .rcx-sidebar-item--active {
  background-color: rgba(143, 61, 77, 0.12) !important;
}
.rcx-room-header, .rcx-header, header {
  background-color: rgba(12, 13, 15, 0.85) !important;
  backdrop-filter: blur(12px) !important;
  -webkit-backdrop-filter: blur(12px) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04) !important;
}
.messages-container, .rc-message-box, .message, .rcx-message-container, .main-content {
  background-color: #07080a !important;
}
.rcx-message:hover, .rcx-message--highlight {
  background-color: rgba(255, 255, 255, 0.02) !important;
}
.rcx-message--selected {
  background-color: rgba(143, 61, 77, 0.08) !important;
}
.rcx-message-composer, .rcx-box--animated, .js-input-message, .rc-message-box__textarea {
  background-color: rgba(255, 255, 255, 0.03) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  border-radius: 8px !important;
  color: #f4f4f6 !important;
}
.rcx-message-composer:focus-within {
  border-color: #8f3d4d !important;
  box-shadow: 0 0 0 2px rgba(143, 61, 77, 0.15) !important;
}
.rcx-input-box, .rcx-text-input, input[type="text"], input[type="search"], input[type="email"], input[type="password"], textarea, .rcx-select {
  background-color: rgba(255, 255, 255, 0.03) !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
  color: #f4f4f6 !important;
}
.rcx-input-box:focus, .rcx-text-input:focus, input:focus, textarea:focus {
  background-color: rgba(255, 255, 255, 0.05) !important;
  border-color: #8f3d4d !important;
  box-shadow: 0 0 0 2px rgba(143, 61, 77, 0.15) !important;
}
.rcx-vertical-bar, .rcx-contextual-bar {
  background-color: #0c0d0f !important;
  border-left: 1px solid rgba(255, 255, 255, 0.04) !important;
}
.rcx-modal, .rcx-dialog {
  background-color: #0c0d0f !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  box-shadow: 0 8px 32px -4px rgba(0, 0, 0, 0.5) !important;
}
.rcx-modal__backdrop {
  background-color: rgba(7, 8, 10, 0.8) !important;
  backdrop-filter: blur(4px) !important;
  -webkit-backdrop-filter: blur(4px) !important;
}
.rcx-popup-list, .rcx-options, [role="listbox"], [role="menu"] {
  background-color: #0c0d0f !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  box-shadow: 0 8px 32px -4px rgba(0, 0, 0, 0.5) !important;
}
.rcx-option:hover, .rcx-option--selected {
  background-color: rgba(143, 61, 77, 0.12) !important;
}
.rcx-option { color: #f4f4f6 !important; }
.rcx-option--danger { color: #e6123f !important; }
.rcx-tooltip {
  background-color: #111214 !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  color: #f4f4f6 !important;
}
.rcx-card, .rcx-box--card {
  background: linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 100%) !important;
  border: 1px solid rgba(255, 255, 255, 0.04) !important;
}
.rcx-callout, .rcx-banner {
  background-color: rgba(255, 255, 255, 0.02) !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
}
.rcx-tabs__tab-bar { border-bottom-color: rgba(255, 255, 255, 0.04) !important; }
.rcx-tabs__tab--selected {
  color: #f4f4f6 !important;
  border-bottom-color: #8f3d4d !important;
  box-shadow: 0 2px 0 0 #8f3d4d !important;
}
.rcx-toggle-switch__fake:checked, .rcx-check-box__input:checked + .rcx-check-box__fake {
  background-color: #8f3d4d !important;
  border-color: #8f3d4d !important;
}
::-webkit-scrollbar { width: 6px !important; height: 6px !important; }
::-webkit-scrollbar-track { background: transparent !important; }
::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.08) !important; border-radius: 3px !important; }
::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.14) !important; }
hr, .rcx-divider, .rcx-message-divider { border-color: rgba(255, 255, 255, 0.04) !important; }
.rcx-message-divider__bar { background-color: rgba(255, 255, 255, 0.04) !important; }
.rcx-message-divider--unread .rcx-message-divider__bar { background-color: #8f3d4d !important; }
.rcx-message-divider--unread .rcx-message-divider__wrapper { color: #b34d63 !important; }
.rcx-message-divider__wrapper { background-color: #07080a !important; color: #78787c !important; }
.rcx-tag { background-color: rgba(255, 255, 255, 0.06) !important; color: #c2c7ca !important; }
.rcx-tag--primary { background-color: rgba(143, 61, 77, 0.2) !important; color: #b34d63 !important; }
.rcx-states, .homepage { background-color: #07080a !important; }
.rcx-sidebar-search { background-color: rgba(255, 255, 255, 0.03) !important; border: 1px solid rgba(255, 255, 255, 0.06) !important; }
.rcx-emoji-picker { background-color: #0c0d0f !important; border: 1px solid rgba(255, 255, 255, 0.06) !important; }
.rcx-admin-panel, .page-container, .content { background-color: #07080a !important; }
*:focus-visible { outline-color: rgba(143, 61, 77, 0.5) !important; }
.rcx-vertical-bar__content { background-color: #0c0d0f !important; }
.rcx-vertical-bar__header {
  background-color: rgba(12, 13, 15, 0.85) !important;
  backdrop-filter: blur(12px) !important;
  -webkit-backdrop-filter: blur(12px) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04) !important;
}
.rcx-box--full, [class*="background-surface"] { background-color: #07080a !important; }
.rcx-button--icon:hover { background-color: rgba(255, 255, 255, 0.06) !important; }
a { color: #b34d63 !important; }
a:visited { color: #8f3d4d !important; }
a:hover { color: #d4607a !important; }
code, .rcx-message-body code {
  background-color: rgba(255, 255, 255, 0.04) !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  color: #b34d63 !important;
}
pre, .rcx-message-body pre {
  background-color: rgba(255, 255, 255, 0.02) !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
}
pre code, .rcx-message-body pre code {
  background-color: transparent !important;
  border: none !important;
  color: #f4f4f6 !important;
}
blockquote, .rcx-message-body blockquote {
  border-left-color: #8f3d4d !important;
  background-color: rgba(143, 61, 77, 0.04) !important;
}
.rcx-message-reactions__reaction {
  background-color: rgba(255, 255, 255, 0.04) !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
}
.rcx-message-reactions__reaction:hover { background-color: rgba(255, 255, 255, 0.08) !important; }
.rcx-message-reactions__reaction--mine {
  background-color: rgba(143, 61, 77, 0.12) !important;
  border-color: rgba(143, 61, 77, 0.3) !important;
}
.rcx-user-card {
  background-color: #0c0d0f !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  box-shadow: 0 8px 32px -4px rgba(0, 0, 0, 0.5) !important;
}
.rcx-toastbar {
  background-color: #0c0d0f !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  box-shadow: 0 8px 32px -4px rgba(0, 0, 0, 0.5) !important;
}
.rcx-attachment {
  background-color: rgba(255, 255, 255, 0.02) !important;
  border-left: 2px solid rgba(255, 255, 255, 0.08) !important;
}
.rcx-chip { background-color: rgba(255, 255, 255, 0.04) !important; border-color: rgba(255, 255, 255, 0.08) !important; }
.rcx-pagination { background-color: #0c0d0f !important; }
.rcx-skeleton {
  background: linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 100%) !important;
  background-size: 200% 100% !important;
}
.rcx-message-body audio { filter: invert(1) hue-rotate(180deg) !important; }
table { border-color: rgba(255, 255, 255, 0.06) !important; }
th { background-color: rgba(255, 255, 255, 0.02) !important; border-color: rgba(255, 255, 255, 0.06) !important; color: #f4f4f6 !important; }
td { border-color: rgba(255, 255, 255, 0.04) !important; }
.rcx-room-header__topic { color: #78787c !important; }
.rcx-message-header__name-container .rcx-box--with-inline-elements { color: #f4f4f6 !important; }
`;
