// apps/web/app/(dashboard)/layout.jsx
'use client';

import Box from '@mui/material/Box';
import Topbar from '@/src/components/layout/Topbar';
import Sidebar from '@/src/components/layout/Sidebar';

export default function DashboardLayout({ children }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateRows: 'auto 1fr',
        gridTemplateColumns: '240px 1fr',
        minHeight: '100vh'
      }}
    >
      <Box sx={{ gridColumn: '1 / -1' }}>
        <Topbar />
      </Box>
      <Box sx={{ borderRight: '1px solid', borderColor: 'divider' }}>
        <Sidebar />
      </Box>
      <Box sx={{ p: 3 }}>{children}</Box>
    </Box>
  );
}

