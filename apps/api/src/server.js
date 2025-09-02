import 'dotenv/config';
import pino from 'pino';
import { app } from './app.js';

const log = pino({ name: 'api' });
const port = process.env.PORT || 4000;
app.listen(port, () => log.info(`API listening on http://localhost:${port}`));
