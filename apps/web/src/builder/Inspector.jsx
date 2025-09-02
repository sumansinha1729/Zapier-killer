// apps/web/src/builder/Inspector.jsx
'use client';

import { Paper, Typography, TextField, Box } from '@mui/material';

export default function Inspector({ step, onChange }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, height: '100%', display: 'grid', gridTemplateRows: 'auto 1fr' }}>
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>Inspector</Typography>
      {!step ? (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Select a step to configure it.
        </Typography>
      ) : (
        <Box className="grid gap-3" sx={{ mt: 1 }}>
          <TextField
            label="Display name"
            value={step.name}
            onChange={(e) => onChange({ ...step, name: e.target.value })}
          />
          {/* Example fields per kind; expand later */}
          {step.kind === 'delay' && (
            <TextField
              type="number"
              label="Delay (ms)"
              value={step.config.ms ?? ''}
              onChange={(e) => onChange({ ...step, config: { ...step.config, ms: Number(e.target.value) } })}
            />
          )}
          {step.kind === 'filter' && (
            <TextField
              label="Expression"
              placeholder="e.g., payload.amount > 100"
              value={step.config.expr ?? ''}
              onChange={(e) => onChange({ ...step, config: { ...step.config, expr: e.target.value } })}
            />
          )}
        </Box>
      )}
    </Paper>
  );
}
