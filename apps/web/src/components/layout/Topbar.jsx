// apps/web/src/components/layout/Topbar.jsx
'use client';

import { AppBar, Toolbar, Box, IconButton } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Logo from '@/src/components/common/Logo';

export default function Topbar() {
  return (
    <AppBar
      elevation={0}
      position="sticky"
      color="inherit"
      sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
    >
      <Toolbar sx={{ minHeight: 56, display: 'flex', gap: 2 }}>
        <Logo />
        <Box sx={{ flex: 1 }} />
        <IconButton size="small" aria-label="help">
          <HelpOutlineIcon />
        </IconButton>
        <IconButton size="small" aria-label="account">
          <AccountCircleIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
