// apps/web/app/(dashboard)/dashboard/runs/page.jsx
'use client';

import { useMemo, useState } from 'react';
import {
  Box, Paper, Typography, TextField, MenuItem, Chip, List, ListItem, ListItemText, Stack
} from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';

const SAMPLE = [
  { id: 'r1', flow: 'New GitHub issue → Slack', status: 'success', startedAt: '2025-09-02T10:01:00Z' },
  { id: 'r2', flow: 'New Notion page → Gmail', status: 'failed', startedAt: '2025-09-02T09:45:00Z' },
  { id: 'r3', flow: 'HTTP ping → Slack', status: 'running', startedAt: '2025-09-02T09:44:00Z' },
  { id: 'r4', flow: 'New email → Notion', status: 'success', startedAt: '2025-09-02T09:40:00Z' }
];

const STATUS_COLORS = {
  success: 'success',
  failed: 'error',
  running: 'warning',
  queued: 'default'
};

export default function RunsPage() {
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    return SAMPLE.filter(r => (status === 'all' ? true : r.status === status))
      .filter(r => r.flow.toLowerCase().includes(q.toLowerCase()));
  }, [status, q]);

  return (
    <Box>
      <Box className="flex items-center gap-2">
        <HistoryIcon />
        <Typography variant="h5" fontWeight={700}>Runs</Typography>
      </Box>

      <Paper variant="outlined" sx={{ mt: 2, p: 2 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            select
            size="small"
            label="Status"
            value={status}
            onChange={e => setStatus(e.target.value)}
            sx={{ width: 180 }}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="success">Success</MenuItem>
            <MenuItem value="failed">Failed</MenuItem>
            <MenuItem value="running">Running</MenuItem>
            <MenuItem value="queued">Queued</MenuItem>
          </TextField>
          <TextField
            size="small"
            label="Search flows"
            value={q}
            onChange={e => setQ(e.target.value)}
            sx={{ minWidth: 280 }}
          />
        </Stack>

        <List dense sx={{ mt: 2 }}>
          {filtered.map(r => (
            <ListItem
              key={r.id}
              className="hover:bg-gray-50 rounded"
              secondaryAction={<Chip size="small" color={STATUS_COLORS[r.status]} label={r.status} />}
            >
              <ListItemText
                primary={r.flow}
                secondary={new Date(r.startedAt).toLocaleString()}
              />
            </ListItem>
          ))}
          {!filtered.length && (
            <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
              No runs found.
            </Typography>
          )}
        </List>
      </Paper>
    </Box>
  );
}
