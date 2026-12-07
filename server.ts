import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { FlyxoneCatalog, SubmissionRecord, SubmissionType } from './src/data/catalogTypes';
import { SEED_CATALOG } from './src/data/seedCatalog';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.resolve(DATA_DIR, 'flyxone-db.json');

const TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface DatabaseState {
  catalog: FlyxoneCatalog;
  submissions: SubmissionRecord[];
  adminCredentialHash?: string;
}

function ensureDatabase(): DatabaseState {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial: DatabaseState = {
      catalog: structuredClone(SEED_CATALOG),
      submissions: [],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<DatabaseState>;
    return {
      catalog: parsed.catalog ? { ...SEED_CATALOG, ...parsed.catalog } : structuredClone(SEED_CATALOG),
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
      adminCredentialHash: typeof parsed.adminCredentialHash === 'string' ? parsed.adminCredentialHash : undefined,
    };
  } catch {
    const fallback: DatabaseState = {
      catalog: structuredClone(SEED_CATALOG),
      submissions: [],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
}

function saveDatabase(state: DatabaseState): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DB_FILE);
}

let dbState = ensureDatabase();

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyScryptPasscode(passcode: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 12 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ error: 'Admin authentication required' });
    return;
  }
  next();
}

function isSafeString(val: unknown, maxLen = 4000): val is string {
  return typeof val === 'string' && val.trim().length > 0 && val.length <= maxLen;
}

function sanitizeSafeUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed.startsWith('/src/assets/images/') || trimmed.startsWith('/images/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    return '';
  }
  return '';
}

function sanitizeObjectUrls<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => sanitizeObjectUrls(item)) as unknown as T;
  }
  if (input && typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      if ((k.toLowerCase().includes('url') || k === 'whatsapp') && typeof v === 'string' && v.trim()) {
        out[k] = sanitizeSafeUrl(v) || '';
      } else {
        out[k] = sanitizeObjectUrls(v);
      }
    }
    return out as T;
  }
  return input;
}

const VALID_SUBMISSION_TYPES: SubmissionType[] = [
  'general-inquiry',
  'work-visa',
  'student-consultation',
  'tourist-visa',
  'business-family-visa',
  'umrah-booking',
  'tour-booking',
  'flight-request',
  'language-registration',
];

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Public Catalog API
  app.get('/api/catalog', (_req: Request, res: Response) => {
    res.json(dbState.catalog);
  });

  // Public Submission API (Inquiries, Student Consultations, Flight Requests, Course Registrations)
  app.post('/api/submissions', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const type = body?.type as SubmissionType;
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
    const country = typeof body?.country === 'string' ? body.country.trim() : '';
    const rawDetails =
      body?.details && typeof body.details === 'object' && !Array.isArray(body.details)
        ? (body.details as Record<string, unknown>)
        : {};

    if (!VALID_SUBMISSION_TYPES.includes(type)) {
      res.status(400).json({ error: 'Invalid submission category' });
      return;
    }
    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ error: 'Please provide a valid full name' });
      return;
    }
    const phoneDigits = phone.replace(/[^\d]/g, '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (phoneDigits.length < 7 && !emailValid) {
      res.status(400).json({ error: 'Please provide a valid phone number or email address' });
      return;
    }
    if (!isSafeString(subject, 200)) {
      res.status(400).json({ error: 'Subject is required' });
      return;
    }

    const sanitizedDetails: Record<string, string> = {};
    for (const [k, v] of Object.entries(rawDetails)) {
      if (typeof v === 'string' && v.trim()) {
        sanitizedDetails[k.slice(0, 60)] = v.trim().slice(0, 1000);
      }
    }

    const record: SubmissionRecord = {
      id: `FLX-${Math.floor(100000 + Math.random() * 900000)}`,
      type,
      fullName,
      phone,
      email,
      subject,
      country: country || undefined,
      status: 'New',
      details: sanitizedDetails,
      createdAt: new Date().toISOString(),
    };

    dbState.submissions.unshift(record);
    saveDatabase(dbState);
    res.status(201).json(record);
  });

  // Admin Auth Status & Setup
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.json({ configured: true, mode: 'env' });
      return;
    }
    if (dbState.adminCredentialHash) {
      res.json({ configured: true, mode: 'claimed' });
      return;
    }
    res.json({ configured: false, mode: 'unclaimed' });
  });

  app.post('/api/admin/bootstrap', (req: Request, res: Response) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0 || dbState.adminCredentialHash) {
      res.status(409).json({ error: 'Admin passcode is already configured' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({ error: 'Passcode must be between 8 and 128 characters' });
      return;
    }
    dbState.adminCredentialHash = hashPasscode(passcode);
    saveDatabase(dbState);
    const token = signAdminToken();
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();

    if (envPasscode.length > 0) {
      const a = Buffer.from(passcode);
      const b = Buffer.from(envPasscode);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        res.json({ token: signAdminToken() });
        return;
      }
      res.status(401).json({ error: 'Invalid admin passcode' });
      return;
    }

    if (!dbState.adminCredentialHash) {
      res.status(400).json({ error: 'Admin passcode has not been set up yet' });
      return;
    }

    if (verifyScryptPasscode(passcode, dbState.adminCredentialHash)) {
      res.json({ token: signAdminToken() });
      return;
    }

    res.status(401).json({ error: 'Invalid admin passcode' });
  });

  // Protected Admin Routes
  app.get('/api/admin/submissions', requireAdmin, (_req: Request, res: Response) => {
    res.json(dbState.submissions);
  });

  app.patch('/api/admin/submissions/:id', requireAdmin, (req: Request, res: Response) => {
    const id = req.params.id;
    const status = req.body?.status;
    if (!['New', 'In Review', 'Contacted', 'Closed'].includes(status)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }
    const found = dbState.submissions.find((s) => s.id === id);
    if (!found) {
      res.status(404).json({ error: 'Submission not found' });
      return;
    }
    found.status = status;
    saveDatabase(dbState);
    res.json(found);
  });

  app.delete('/api/admin/submissions/:id', requireAdmin, (req: Request, res: Response) => {
    const id = req.params.id;
    const before = dbState.submissions.length;
    dbState.submissions = dbState.submissions.filter((s) => s.id !== id);
    if (dbState.submissions.length === before) {
      res.status(404).json({ error: 'Submission not found' });
      return;
    }
    saveDatabase(dbState);
    res.json({ deleted: id });
  });

  app.put('/api/admin/catalog/:section', requireAdmin, (req: Request, res: Response) => {
    const section = req.params.section as keyof FlyxoneCatalog;
    const validSections: (keyof FlyxoneCatalog)[] = [
      'company',
      'services',
      'workCountries',
      'studentDestinations',
      'universities',
      'touristDestinations',
      'attractions',
      'umrahPackages',
      'tourPackages',
      'languagePrograms',
      'blogPosts',
    ];
    if (!validSections.includes(section)) {
      res.status(400).json({ error: 'Invalid catalog section' });
      return;
    }
    const sanitized = sanitizeObjectUrls(req.body);
    (dbState.catalog[section] as unknown) = sanitized;
    saveDatabase(dbState);
    res.json(dbState.catalog);
  });

  app.post('/api/admin/catalog/reset', requireAdmin, (_req: Request, res: Response) => {
    dbState.catalog = structuredClone(SEED_CATALOG);
    saveDatabase(dbState);
    res.json(dbState.catalog);
  });

  // Vite Dev Middleware or Static Production Serving with SPA Fallback
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Flyxone server running on http://0.0.0.0:${PORT}`);
  });
}

createServer();
