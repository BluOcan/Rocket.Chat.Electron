import { Box } from '@rocket.chat/fuselage';
import { useSelector } from 'react-redux';

import type { RootState } from '../../../store/rootReducer';

export const TopBar = () => {
  const mainWindowTitle = useSelector(
    ({ mainWindowTitle }: RootState) => mainWindowTitle
  );
  return (
    <Box
      height='x28'
      display='flex'
      flexDirection='row'
      justifyContent='center'
      alignItems='center'
      color='default'
      width='100%'
      style={{
        borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <Box fontScale='p2' style={{ opacity: 0.7 }}>
        {mainWindowTitle}
      </Box>
    </Box>
  );
};
