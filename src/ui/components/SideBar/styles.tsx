import { css } from '@emotion/react';
import styled from '@emotion/styled';

type ServerButtonWrapperProps = {
  isDragged: boolean;
  hasUnreadMessages: boolean;
  isSelected: boolean;
  tooltip?: string;
};

export const ServerButtonWrapper = styled.li<ServerButtonWrapperProps>`
  position: relative;
  display: flex;

  list-style-type: none;
  ${({ isDragged }) =>
    isDragged &&
    css`
      opacity: 0.5;
    `}

  &::before {
    position: absolute;
    width: 4px;
    height: 0;
    left: -8px;
    content: '';
    transition:
      height 0.3s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    border-radius: 0 4px 4px 0;

    background-color: #8f3d4d !important;

    ${({ isSelected }) =>
      isSelected &&
      css`
        height: 28px;
        opacity: 1;
        box-shadow: 0 0 10px rgba(143, 61, 77, 0.25);
      `}
  }
`;

type InitialsProps = {
  visible: boolean;
};

export const Initials = styled.span<InitialsProps>`
  line-height: 42px;
  font-family: 'Outfit', sans-serif;
  color: #78787c;

  ${({ visible }) => css`
    display: ${visible ? 'initial' : 'none'};
  `}
`;

type FaviconProps = {
  visible: boolean;
};

export const Favicon = styled.img<FaviconProps>`
  max-width: 100%;
  height: 100%;
  object-fit: contain;
  ${({ visible }) => css`
    display: ${visible ? 'initial' : 'none'};
  `}
`;

type AvatarProps = {
  isSelected: boolean;
};

export const Avatar = styled.span<AvatarProps>``;
