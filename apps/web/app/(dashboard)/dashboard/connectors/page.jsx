// apps/web/app/(dashboard)/dashboard/connectors/page.jsx
'use client';

import { useState } from 'react';
import {
  Box, Grid, Card, CardHeader, CardContent, CardActions,
  Button, Chip, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Typography
} from '@mui/material';
import CableIcon from '@mui/icons-material/Cable';

const CATALOG = [
  { key: 'slack', name: 'Slack', desc: 'Send messages, react, manage channels' },
  { key: 'github', name: 'GitHub', desc: 'Issues, PRs, webhooks, checks' },
  { key: 'notion', name: 'Notion', desc: 'Databases, pages, comments' },
  { key: 'gmail', name: 'Gmail', desc: 'Read/send emails, labels' },
  { key: 'http', name: 'HTTP', desc: 'Call any HTTP endpoint' }
];

export default function ConnectorsPage() {
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ provider: '', name: '' });

  const [connected, setConnected] = useState([
    { id: 'c1', provider: 'slack', name: 'Team Slack', status: 'connected' },
    { id: 'c2', provider: 'github', name: 'Org GitHub', status: 'connected' }
  ]);

  const onCreate = () => {
    if (!form.provider || !form.name) return;
    setConnected(prev => [
      ...prev,
      { id: `c${prev.length + 1}`, provider: form.provider, name: form.name, status: 'connected' }
    ]);
    setForm({ provider: '', name: '' });
    setAddOpen(false);
  };

  const remove = id => setConnected(prev => prev.filter(x => x.id !== id));

  return (
    <Box>
      <Box className="flex items-center gap-2">
        <CableIcon />
        <Typography variant="h5" fontWeight={700}>Connectors</Typography>
        <Box sx={{ flex: 1 }} />
        <Button variant="contained" onClick={() => setAddOpen(true)}>Add Connector</Button>
      </Box>

      <Grid container spacing={2} sx={{ mt: 2 }}>
        {connected.map(conn => (
          <Grid key={conn.id} item xs={12} sm={6} md={4} lg={3}>
            <Card variant="outlined">
              <CardHeader
                title={conn.name}
                subheader={CATALOG.find(c => c.key === conn.provider)?.name ?? conn.provider}
              />
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {CATALOG.find(c => c.key === conn.provider)?.desc}
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Chip
                    size="small"
                    label={conn.status}
                    color={conn.status === 'connected' ? 'success' : 'default'}
                    variant="outlined"
                  />
                </Box>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => alert('Open settings (coming soon)')}>Settings</Button>
                <Box sx={{ flex: 1 }} />
                <Button size="small" color="error" onClick={() => remove(conn.id)}>Remove</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={addOpen} onClose={() => setAddOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add Connector</DialogTitle>
        <DialogContent dividers>
          <Box className="grid gap-4">
            <TextField
              select
              label="Provider"
              value={form.provider}
              onChange={e => setForm(f => ({ ...f, provider: e.target.value }))}
            >
              {CATALOG.map(p => (
                <MenuItem key={p.key} value={p.key}>{p.name}</MenuItem>
              ))}
            </TextField>
            <TextField
              label="Display name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="e.g., Team Slack"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onCreate}>Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
