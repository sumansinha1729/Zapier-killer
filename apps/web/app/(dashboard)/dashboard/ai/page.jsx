// apps/web/app/(dashboard)/dashboard/ai/page.jsx
'use client';

import { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Stack } from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';

export default function AIAssistPage() {
  const [input, setInput] = useState('');
  const [reply, setReply] = useState('Describe the automation you want, and I’ll draft a flow.');

  const send = async () => {
    if (!input.trim()) return;
    // Placeholder: later we’ll call your backend /ai endpoint
    setReply(`Drafting a flow for: "${input}"\n\n• Trigger: ${input}\n• Step 1: Parse data\n• Step 2: Send to Slack\n• Retry: exponential backoff x3\n• Summary: explain failures`);
    setInput('');
  };

  return (
    <Box>
      <Box className="flex items-center gap-2">
        <AutoFixHighIcon />
        <Typography variant="h5" fontWeight={700}>AI Assist</Typography>
      </Box>

      <Paper variant="outlined" sx={{ mt: 2, p: 2 }}>
        <Stack spacing={2}>
          <TextField
            multiline
            minRows={3}
            label="Describe your automation"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <Button variant="contained" onClick={send} sx={{ alignSelf: 'flex-start' }}>
            Generate
          </Button>
          <Paper variant="outlined" sx={{ p: 2, whiteSpace: 'pre-wrap' }}>
            {reply}
          </Paper>
        </Stack>
      </Paper>
    </Box>
  );
}
