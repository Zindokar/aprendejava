import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomBytes } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const hashToken = (token) => createHash('sha256').update(token).digest('hex');

export function openDb(file, sessionDays) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id          INTEGER PRIMARY KEY,
      github_id   INTEGER NOT NULL UNIQUE,
      login       TEXT NOT NULL,
      name        TEXT,
      avatar_url  TEXT,
      created_at  INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash  TEXT PRIMARY KEY,
      user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at  INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS progress (
      user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      item_id      TEXT NOT NULL,
      kind         TEXT NOT NULL CHECK (kind IN ('exercise','exam')),
      score        INTEGER,
      completed_at INTEGER NOT NULL,
      PRIMARY KEY (user_id, item_id)
    );
  `);

  // Todas las consultas son sentencias preparadas con parámetros (sin concatenar SQL).
  const q = {
    upsertUser: db.prepare(`
      INSERT INTO users (github_id, login, name, avatar_url, created_at) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(github_id) DO UPDATE SET login = excluded.login, name = excluded.name, avatar_url = excluded.avatar_url
      RETURNING id, login, name, avatar_url`),
    insertSession: db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)'),
    sessionUser: db.prepare(`
      SELECT u.id, u.login, u.name, u.avatar_url FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > ?`),
    deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
    purgeSessions: db.prepare('DELETE FROM sessions WHERE expires_at <= ?'),
    recordProgress: db.prepare(`
      INSERT INTO progress (user_id, item_id, kind, score, completed_at) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(user_id, item_id) DO UPDATE SET score = MAX(COALESCE(score, 0), COALESCE(excluded.score, 0))`),
    getProgress: db.prepare('SELECT item_id, kind, score, completed_at FROM progress WHERE user_id = ?'),
  };

  q.purgeSessions.run(Date.now());

  return {
    upsertUser({ githubId, login, name, avatarUrl }) {
      return q.upsertUser.get(githubId, login, name ?? null, avatarUrl ?? null, Date.now());
    },
    /** Crea una sesión y devuelve el token en claro (en la BD solo se guarda su hash). */
    createSession(userId) {
      const token = randomBytes(32).toString('base64url');
      q.insertSession.run(hashToken(token), userId, Date.now() + sessionDays * 86_400_000);
      return token;
    },
    getSessionUser(token) {
      return q.sessionUser.get(hashToken(token), Date.now()) ?? null;
    },
    deleteSession(token) {
      q.deleteSession.run(hashToken(token));
    },
    recordProgress(userId, itemId, kind, score = null) {
      q.recordProgress.run(userId, itemId, kind, score, Date.now());
    },
    getProgress(userId) {
      const items = {};
      for (const r of q.getProgress.all(userId)) {
        items[r.item_id] = { kind: r.kind, score: r.score, completedAt: r.completed_at };
      }
      return items;
    },
    close: () => db.close(),
  };
}
