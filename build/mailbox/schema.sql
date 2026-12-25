CREATE TABLE IF NOT EXISTS subscribers (
 email TEXT PRIMARY KEY, source TEXT NOT NULL, consent TEXT NOT NULL,
 state TEXT NOT NULL DEFAULT 'pending', requested INTEGER NOT NULL,
 confirmKey TEXT UNIQUE, stopKey TEXT UNIQUE, confirmed INTEGER, stopped INTEGER
);
CREATE TABLE IF NOT EXISTS deliveries(
 slug TEXT NOT NULL, email TEXT NOT NULL, link TEXT UNIQUE, provider TEXT UNIQUE, sent INTEGER, clicked INTEGER, status TEXT, PRIMARY KEY(slug,email)
);
CREATE TABLE IF NOT EXISTS limits (bucket TEXT PRIMARY KEY, n INTEGER);
CREATE TABLE IF NOT EXISTS tests(slug TEXT PRIMARY KEY, approvedCopy TEXT, tested INTEGER);
