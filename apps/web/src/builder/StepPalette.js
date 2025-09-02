// apps/web/src/builder/StepPalette.jsx
'use client';

import { Paper, Typography, List, ListItemButton, ListItemText } from '@mui/material';
import { StepKinds } from './types';

export default function StepPalette({ onAdd }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, height: '100%', display: 'grid', gridTemplateRows: 'auto 1fr' }}>
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>Palette</Typography>
      <List dense sx={{ mt: 1, overflow: 'auto' }}>
        {StepKinds.map(s => (
          <ListItemButton key={s.kind} onClick={() => onAdd(s.kind)}>
            <ListItemText primary={s.label} secondary={s.kind} />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
}
