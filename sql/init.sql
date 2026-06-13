-- AstroLectura — Schema inicial

CREATE TABLE IF NOT EXISTS sesiones (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre      TEXT        NOT NULL,
  fecha_nacimiento DATE   NOT NULL,
  signo       TEXT        NOT NULL,
  respuestas  JSONB       NOT NULL DEFAULT '{}',
  pago_completado BOOLEAN NOT NULL DEFAULT FALSE,
  stripe_session_id TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índice para buscar por stripe_session_id en el webhook
CREATE INDEX IF NOT EXISTS idx_sesiones_stripe ON sesiones (stripe_session_id);
