// apps/web/src/builder/BuilderCanvas.jsx
'use client';

import { Paper, Box, Typography, IconButton, Chip, Tooltip } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

export default function BuilderCanvas({ steps, selectedId, onSelect, onMove, onRemove }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, height: '100%', overflow: 'auto' }}>
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>Flow</Typography>
      <Box sx={{ mt: 1, display: 'grid', gap: 1 }}>
        {steps.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            No steps yet. Add a Trigger from the palette to get started.
          </Typography>
        )}
        {steps.map((s, idx) => (
          <Box
            key={s.id}
            onClick={() => onSelect(s.id)}
            className="cursor-pointer"
            sx={{
              p: 1.5,
              border: '1px solid',
              borderColor: selectedId === s.id ? 'primary.main' : 'divider',
              borderRadius: 1,
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              alignItems: 'center',
              bgcolor: selectedId === s.id ? 'primary.50' : 'background.paper'
            }}
          >
            <Box>
              <Typography fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {s.name}
                <Chip size="small" label={s.kind} variant="outlined" />
              </Typography>
              <Typography variant="caption" color="text.secondary">
                id: {s.id.slice(0, 8)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Tooltip title="Move up">
                <span>
                  <IconButton size="small" disabled={idx === 0} onClick={(e) => { e.stopPropagation(); onMove(idx, idx - 1); }}>
                    <ArrowUpwardIcon fontSize="inherit" />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title="Move down">
                <span>
                  <IconButton size="small" disabled={idx === steps.length - 1} onClick={(e) => { e.stopPropagation(); onMove(idx, idx + 1); }}>
                    <ArrowDownwardIcon fontSize="inherit" />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title="Remove">
                <IconButton size="small" onClick={(e) => { e.stopPropagation(); onRemove(s.id); }}>
                  <DeleteOutlineIcon fontSize="inherit" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
