import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import sitesRouter from './routes/sites.js';
import attendRouter from './routes/attend.js';
import healthRouter from './routes/health.js';
import { initDatabase } from './services/db.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

// Ensure data directory exists
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
	fs.mkdirSync(dataDir, { recursive: true });
}

// Init DB
initDatabase(path.join(dataDir, 'app.db'));

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/health', healthRouter);
app.use('/api/sites', sitesRouter);
app.use('/api/attend', attendRouter);

app.listen(PORT, () => {
	console.log(`Backend escuchando en puerto ${PORT}`);
});
