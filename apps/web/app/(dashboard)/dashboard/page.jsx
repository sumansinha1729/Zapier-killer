// apps/web/app/(dashboard)/dashboard/page.jsx
'use client';

import { useCallback, useMemo, useState } from 'react';
import { Box, Grid, Button, Stack } from '@mui/material';
import StepPalette from '@/src/builder/StepPalette';
import BuilderCanvas from '@/src/builder/BuilderCanvas';
import Inspector from '@/src/builder/Inspector';
import { newStep } from '@/src/builder/types';

export default function DashboardHome() {
  const [steps, setSteps] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const selected = useMemo(() => steps.find(s => s.id === selectedId) || null, [steps, selectedId]);

  const onAdd = useCallback((kind) => {
    // enforce 1 trigger at top for now
    if (kind === 'trigger' && steps.some(s => s.kind === 'trigger')) return;
    const draft = [...steps];
    if (kind === 'trigger') draft.unshift(newStep('trigger'));
    else draft.push(newStep(kind));
    setSteps(draft);
    setSelectedId(draft[draft.length - 1]?.id ?? draft[0]?.id ?? null);
  }, [steps]);

  const onMove = useCallback((from, to) => {
    const next = [...steps];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setSteps(next);
  }, [steps]);

  const onRemove = useCallback((id) => {
    const next = steps.filter(s => s.id !== id);
    setSteps(next);
    if (selectedId === id) setSelectedId(next[0]?.id ?? null);
  }, [steps, selectedId]);

  const onChange = useCallback((updated) => {
    setSteps(prev => prev.map(s => (s.id === updated.id ? updated : s)));
  }, []);

  const onSave = useCallback(() => {
    // For now, just log. Later this posts to backend.
    // You’ll see the JSON in the browser console.
    console.log('FLOW_DRAFT', {
      steps,
      edges: steps.slice(1).map((s, i) => ({ from: steps[i].id, to: s.id }))
    });
    alert('Saved draft to console (dev).');
  }, [steps]);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Stack direction="row" spacing={1} justifyContent="flex-end">
          <Button variant="outlined" onClick={() => { setSteps([]); setSelectedId(null); }}>Clear</Button>
          <Button variant="contained" onClick={onSave}>Save draft</Button>
        </Stack>
      </Grid>

      <Grid item md={3} xs={12} sx={{ height: 'calc(100vh - 140px)' }}>
        <StepPalette onAdd={onAdd} />
      </Grid>

      <Grid item md={6} xs={12} sx={{ height: 'calc(100vh - 140px)' }}>
        <BuilderCanvas
          steps={steps}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onMove={onMove}
          onRemove={onRemove}
        />
      </Grid>

      <Grid item md={3} xs={12} sx={{ height: 'calc(100vh - 140px)' }}>
        <Inspector step={selected} onChange={onChange} />
      </Grid>
    </Grid>
  );
}
