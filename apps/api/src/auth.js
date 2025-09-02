import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { pool } from './db.js';

export const authRouter = express.Router();

const ROLES = ['MEMBER', 'ADMIN', 'OWNER'];
const roleRank = r => ROLES.indexOf(r);

function signJwt(payload) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET not set');
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}

export function authMiddleware(requiredRole = 'MEMBER') {
  return async (req, res, next) => {
    try {
      const header = req.headers.authorization || '';
      const token = header.startsWith('Bearer ') ? header.slice(7) : null;
      if (!token) return res.status(401).json({ ok: false, error: 'missing_token' });

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const [sessRows] = await pool.query(
        `SELECT revoked FROM sessions WHERE session_token = ? LIMIT 1`,
        [decoded.sid]
      );
      if (!sessRows.length || sessRows[0].revoked) {
        return res.status(401).json({ ok: false, error: 'session_revoked' });
      }

      const [rows] = await pool.query(
        `SELECT role FROM org_users WHERE org_id = ? AND user_id = ? LIMIT 1`,
        [decoded.org_id, decoded.sub]
      );
      if (!rows.length) return res.status(403).json({ ok: false, error: 'not_member' });

      const currentRole = rows[0].role;
      if (roleRank(currentRole) < roleRank(requiredRole)) {
        return res.status(403).json({ ok: false, error: 'insufficient_role' });
      }

      req.user = { id: decoded.sub, org_id: decoded.org_id, role: currentRole, sid: decoded.sid };
      next();
    } catch {
      return res.status(401).json({ ok: false, error: 'invalid_token' });
    }
  };
}

authRouter.post('/signup', async (req, res) => {
  try {
    const { name, email, password, orgName } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ ok: false, error: 'missing_fields' });
    }

    const [exists] = await pool.query(`SELECT id FROM users WHERE email = ? LIMIT 1`, [email]);
    if (exists.length) return res.status(409).json({ ok: false, error: 'email_taken' });

    const hash = await bcrypt.hash(password, 12);
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [userRes] = await conn.query(
        `INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)`,
        [email, name, hash]
      );
      const userId = userRes.insertId;

      const [orgRes] = await conn.query(
        `INSERT INTO organizations (name) VALUES (?)`,
        [orgName || `${name}'s Org`]
      );
      const orgId = orgRes.insertId;

      await conn.query(
        `INSERT INTO org_users (org_id, user_id, role) VALUES (?, ?, 'OWNER')`,
        [orgId, userId]
      );

      const sid = uuidv4();
      await conn.query(
        `INSERT INTO sessions (user_id, session_token) VALUES (?, ?)`,
        [userId, sid]
      );

      await conn.commit();

      const token = signJwt({ sub: userId, org_id: orgId, sid, role: 'OWNER' });
      return res.status(201).json({ ok: true, token, user: { id: userId, email, name }, org: { id: orgId } });
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  } catch {
    return res.status(500).json({ ok: false, error: 'signup_failed' });
  }
});

authRouter.post('/login', async (req, res) => {
  try {
    const { email, password, orgId } = req.body || {};
    if (!email || !password) return res.status(400).json({ ok: false, error: 'missing_fields' });

    const [users] = await pool.query(
      `SELECT id, password_hash, name FROM users WHERE email = ? LIMIT 1`, [email]
    );
    if (!users.length) return res.status(401).json({ ok: false, error: 'invalid_credentials' });

    const user = users[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ ok: false, error: 'invalid_credentials' });

    let org_id = orgId;
    if (!org_id) {
      const [ms] = await pool.query(
        `SELECT org_id FROM org_users WHERE user_id = ? ORDER BY created_at ASC LIMIT 1`,
        [user.id]
      );
      if (!ms.length) return res.status(403).json({ ok: false, error: 'no_memberships' });
      org_id = ms[0].org_id;
    }

    const [rs] = await pool.query(
      `SELECT role FROM org_users WHERE org_id = ? AND user_id = ? LIMIT 1`,
      [org_id, user.id]
    );
    const role = rs.length ? rs[0].role : 'MEMBER';

    const sid = uuidv4();
    await pool.query(
      `INSERT INTO sessions (user_id, session_token) VALUES (?, ?)`, [user.id, sid]
    );
    const token = signJwt({ sub: user.id, org_id, sid, role });

    return res.status(200).json({ ok: true, token, user: { id: user.id, email, name: user.name }, org: { id: org_id }, role });
  } catch {
    return res.status(500).json({ ok: false, error: 'login_failed' });
  }
});

authRouter.post('/logout', authMiddleware('MEMBER'), async (req, res) => {
  try {
    await pool.query(`UPDATE sessions SET revoked = 1 WHERE session_token = ?`, [req.user.sid]);
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ ok: false, error: 'logout_failed' });
  }
});
