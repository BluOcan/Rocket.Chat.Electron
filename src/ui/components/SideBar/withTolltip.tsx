import type { SerializedStyles } from '@emotion/react';
import { css } from '@emotion/react';

export const withTooltip = ({
  tooltip,
}: {
  tooltip?: string;
}): SerializedStyles => css`
  &::after {
    position: absolute;
    top: 50%;
    left: 100%;
    display: block;
    visibility: hidden;
    padding: 0.5rem 1rem;
    content: ${JSON.stringify(tooltip)};
    transition: all var(--transitions-duration) ease-out
      var(--transitions-duration);
    transform: translate(10px, -50%);
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    color: #f4f4f6;
    border-radius: 4px;
    background-color: #111214;
    border: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 0.875rem;
    line-height: normal;
    z-index: 100000;
  }

  &:hover::after {
    visibility: visible;
    transform: translate(0, -50%);
    opacity: 1;
  }
`;
