-- 글마다 반응 수. path 예: /posts/tech/vibe-coding/
CREATE TABLE IF NOT EXISTS reactions (
  path  TEXT NOT NULL,
  key   TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (path, key)
);
