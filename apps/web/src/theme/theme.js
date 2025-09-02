// apps/web/src/theme/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#5b7fff' },
    secondary: { main: '#00c2a8' },
    background: { default: '#f8fafc' }
  },
  shape: { borderRadius: 10 }
});

export default theme;
