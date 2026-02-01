import styled from '@emotion/styled';
import { Tile } from '@rocket.chat/fuselage';

export const Source = styled(Tile)`
  cursor: pointer;
  width: 180px;
  height: 200px;
  overflow: hidden;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.04);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    background-color: #16171a;
    border-color: rgba(255, 255, 255, 0.08);
  }
`;
