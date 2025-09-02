// apps/web/src/components/layout/Sidebar.jsx
'use client';

import { Box, Typography } from '@mui/material';
import BuildCircleIcon from '@mui/icons-material/BuildCircle';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import CableIcon from '@mui/icons-material/Cable';
import HistoryIcon from '@mui/icons-material/History';
import NavItem from '@/src/components/common/NavItem';

export default function Sidebar() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        Navigation
      </Typography>
      <div className="mt-2 flex flex-col gap-1">
        <NavItem href="/dashboard">
          <BuildCircleIcon fontSize="small" className="mr-2" /> Builder
        </NavItem>
        <NavItem href="/dashboard/connectors">
          <CableIcon fontSize="small" className="mr-2" /> Connectors
        </NavItem>
        <NavItem href="/dashboard/runs">
          <HistoryIcon fontSize="small" className="mr-2" /> Runs
        </NavItem>
        <NavItem href="/dashboard/ai">
          <AutoFixHighIcon fontSize="small" className="mr-2" /> AI Assist
        </NavItem>
      </div>
    </Box>
  );
}
