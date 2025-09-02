// apps/web/app/page.jsx
import Link from 'next/link';
import { Button, Container, Typography } from '@mui/material';

export default function MarketingHome() {
  return (
    <Container sx={{ py: 10 }}>
      <Typography variant="h3" fontWeight={700}>Zapier-killer</Typography>
      <Typography sx={{ mt: 2, color: 'text.secondary', maxWidth: 640 }}>
        Connect apps, build flows, and run automations with reliability and observability.
      </Typography>
      <Button component={Link} href="/dashboard" variant="contained" sx={{ mt: 4 }}>
        Go to Dashboard
      </Button>
    </Container>
  );
}
