import { Global, css } from '@emotion/react';

export const VRM_COLORS = {
  void: '#07080a',
  surface: '#0c0d0f',
  surfaceLight: '#101111',
  burgundy: '#8f3d4d',
  burgundyBright: '#b34d63',
  burgundyGlow: 'rgba(143, 61, 77, 0.25)',
  emerald: '#4ade80',
  textPrimary: '#f4f4f6',
  textSecondary: '#c2c7ca',
  textMuted: '#78787c',
  textDim: '#3a3b3e',
  glassBorder: 'rgba(255, 255, 255, 0.04)',
  glassBorderBright: 'rgba(255, 255, 255, 0.08)',
} as const;

export const VRM_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

export const vrmGlassStyle = css`
  backdrop-filter: blur(12px);
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.02) 0%,
    rgba(0, 0, 0, 0.4) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.04);
`;

export const VrmThemeOverrides = () => (
  <Global
    styles={css`
      :root {
        /* Surface tokens */
        --rcx-color-surface-light: ${VRM_COLORS.surface} !important;
        --rcx-color-surface-tint: ${VRM_COLORS.void} !important;
        --rcx-color-surface-room: ${VRM_COLORS.surface} !important;
        --rcx-color-surface-hover: ${VRM_COLORS.surfaceLight} !important;
        --rcx-color-surface-selected: ${VRM_COLORS.burgundy} !important;
        --rcx-color-surface-dark: ${VRM_COLORS.void} !important;
        --rcx-color-surface-featured: ${VRM_COLORS.burgundy} !important;
        --rcx-color-surface-featured-hover: ${VRM_COLORS.burgundyBright} !important;
        --rcx-color-surface-overlay: rgba(7, 8, 10, 0.8) !important;
        --rcx-color-surface-sidebar: ${VRM_COLORS.void} !important;
        --rcx-color-surface-neutral: ${VRM_COLORS.surfaceLight} !important;

        /* Font tokens */
        --rcx-color-font-default: ${VRM_COLORS.textPrimary} !important;
        --rcx-color-font-secondary-info: ${VRM_COLORS.textSecondary} !important;
        --rcx-color-font-hint: ${VRM_COLORS.textMuted} !important;
        --rcx-color-font-disabled: ${VRM_COLORS.textDim} !important;
        --rcx-color-font-white: ${VRM_COLORS.textPrimary} !important;
        --rcx-color-font-on-primary: ${VRM_COLORS.textPrimary} !important;
        --rcx-color-font-info: ${VRM_COLORS.textSecondary} !important;
        --rcx-color-font-danger: #d63e53 !important;

        /* Button primary tokens */
        --rcx-color-button-background-primary-default: ${VRM_COLORS.burgundy} !important;
        --rcx-color-button-background-primary-hover: ${VRM_COLORS.burgundyBright} !important;
        --rcx-color-button-background-primary-press: #7a3342 !important;
        --rcx-color-button-background-primary-focus: ${VRM_COLORS.burgundyBright} !important;
        --rcx-color-button-background-primary-disabled: ${VRM_COLORS.textDim} !important;
        --rcx-button-primary-color: ${VRM_COLORS.textPrimary} !important;
        --rcx-color-button-font-on-primary: ${VRM_COLORS.textPrimary} !important;

        /* Button secondary tokens */
        --rcx-color-button-background-secondary-default: ${VRM_COLORS.surfaceLight} !important;
        --rcx-color-button-background-secondary-hover: rgba(
          255,
          255,
          255,
          0.08
        ) !important;
        --rcx-color-button-background-secondary-press: rgba(
          255,
          255,
          255,
          0.04
        ) !important;

        /* Stroke tokens */
        --rcx-color-stroke-light: ${VRM_COLORS.glassBorder} !important;
        --rcx-color-stroke-medium: ${VRM_COLORS.glassBorderBright} !important;
        --rcx-color-stroke-dark: rgba(255, 255, 255, 0.12) !important;
        --rcx-color-stroke-extra-dark: rgba(255, 255, 255, 0.16) !important;
        --rcx-color-stroke-extra-light: rgba(255, 255, 255, 0.02) !important;
        --rcx-color-stroke-highlight: ${VRM_COLORS.burgundy} !important;

        /* Shadow tokens */
        --rcx-color-shadow-elevation-1: rgba(0, 0, 0, 0.3) !important;
        --rcx-color-shadow-elevation-2: rgba(0, 0, 0, 0.4) !important;

        /* Status tokens */
        --rcx-color-status-font-on-success: ${VRM_COLORS.emerald} !important;
        --rcx-color-status-font-on-danger: #d63e53 !important;
        --rcx-color-status-font-on-warning: #f59e0b !important;
        --rcx-color-status-background-success: rgba(
          74,
          222,
          128,
          0.15
        ) !important;
        --rcx-color-status-background-danger: rgba(
          214,
          62,
          83,
          0.15
        ) !important;
        --rcx-color-status-background-warning: rgba(
          245,
          158,
          11,
          0.15
        ) !important;

        /* Badge tokens */
        --rcx-color-badge-background-level-2: ${VRM_COLORS.burgundy} !important;
        --rcx-color-badge-background-level-3: #d63e53 !important;
        --rcx-color-badge-background-level-4: #d63e53 !important;
      }

      /* Scrollbar styling */
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      ::-webkit-scrollbar-track {
        background: transparent;
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 3px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.2);
      }

      /* Font smoothing */
      body,
      .rcx-box {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    `}
  />
);
