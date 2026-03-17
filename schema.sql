-- schema.sql
-- Drop existing tables to start fresh for MVP
DROP TABLE IF EXISTS timeline_events;
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS document_checklist;
DROP TABLE IF EXISTS documentos;
DROP TABLE IF EXISTS processos;
DROP TABLE IF EXISTS family_members;
DROP TABLE IF EXISTS auxiliary_data; -- Generic table for countries, types, etc.
DROP TABLE IF EXISTS professional_clients;
DROP TABLE IF EXISTS users;

-- 1. Users & Profiles
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('ADMIN', 'PROFISSIONAL', 'CLIENTE')),
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ATIVO' CHECK (status IN ('ATIVO', 'INATIVO')),
  phone TEXT,
  address TEXT,
  nationality TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Auxiliary Data (Parametrization)
-- category: 'PAIS', 'TIPO_PROCESSO', 'TIPO_DOCUMENTO', 'SETOR', 'STATUS_PROCESSO'
CREATE TABLE auxiliary_data (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  label TEXT NOT NULL,
  value TEXT,
  is_active INTEGER DEFAULT 1, -- 0 or 1
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. Family Groups
CREATE TABLE family_members (
  id TEXT PRIMARY KEY,
  client_id TEXT NOT NULL, -- The main client
  name TEXT NOT NULL,
  relationship TEXT NOT NULL, -- 'Cônjuge', 'Filho(a)', etc.
  birth_date DATE,
  passport TEXT,
  FOREIGN KEY (client_id) REFERENCES users(id)
);

-- 4. Processes
CREATE TABLE processos (
  id TEXT PRIMARY KEY,
  cliente_id TEXT NOT NULL,
  profissional_id TEXT, -- Responsible professional
  pais_id TEXT, -- From auxiliary_data
  tipo_id TEXT, -- From auxiliary_data
  status TEXT NOT NULL, -- e.g., 'EM_ANDAMENTO'
  etapa_atual TEXT, -- current step label
  prioridade TEXT DEFAULT 'NORMAL' CHECK (prioridade IN ('BAIXA', 'NORMAL', 'ALTA', 'URGENTE')),
  progresso_percent INTEGER DEFAULT 0,
  data_abertura DATETIME DEFAULT CURRENT_TIMESTAMP,
  previsao_conclusao DATE,
  observacoes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES users(id),
  FOREIGN KEY (profissional_id) REFERENCES users(id),
  FOREIGN KEY (pais_id) REFERENCES auxiliary_data(id),
  FOREIGN KEY (tipo_id) REFERENCES auxiliary_data(id)
);

-- 5. Documents
CREATE TABLE documentos (
  id TEXT PRIMARY KEY,
  processo_id TEXT NOT NULL,
  pessoa_id TEXT, -- Could be user.id or family_member.id
  tipo_documento_id TEXT, -- From auxiliary_data
  nome_arquivo TEXT NOT NULL,
  r2_key TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ENVIADO' CHECK (status IN ('ENVIADO', 'EM_ANALISE', 'APROVADO', 'REPROVADO', 'PENDENTE_CORRECAO')),
  origem TEXT NOT NULL CHECK (origem IN ('CLIENTE', 'EQUIPE')),
  observacoes TEXT,
  uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (processo_id) REFERENCES processos(id),
  FOREIGN KEY (tipo_documento_id) REFERENCES auxiliary_data(id)
);

-- 6. Checklist (Defines what is needed for a process)
CREATE TABLE document_checklist (
  id TEXT PRIMARY KEY,
  processo_id TEXT NOT NULL,
  tipo_documento_id TEXT NOT NULL,
  obrigatorio INTEGER DEFAULT 1,
  status TEXT DEFAULT 'PENDENTE',
  FOREIGN KEY (processo_id) REFERENCES processos(id),
  FOREIGN KEY (tipo_documento_id) REFERENCES auxiliary_data(id)
);

-- 7. Tasks
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  processo_id TEXT,
  responsavel_id TEXT NOT NULL,
  titulo TEXT NOT NULL,
  descricao TEXT,
  prazo DATE,
  prioridade TEXT DEFAULT 'NORMAL',
  status TEXT DEFAULT 'ABERTA' CHECK (status IN ('ABERTA', 'CONCLUIDA')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (processo_id) REFERENCES processos(id),
  FOREIGN KEY (responsavel_id) REFERENCES users(id)
);

-- 8. Timeline / History
CREATE TABLE timeline_events (
  id TEXT PRIMARY KEY,
  processo_id TEXT NOT NULL,
  usuario_id TEXT NOT NULL, -- Who performed the action
  event_type TEXT NOT NULL, -- 'STATUS_CHANGE', 'DOC_UPLOAD', 'STEP_ADVANCE', 'COMMENT'
  title TEXT NOT NULL,
  description TEXT,
  visivel_cliente INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (processo_id) REFERENCES processos(id),
  FOREIGN KEY (usuario_id) REFERENCES users(id)
);

-- 9. Internal Comments
CREATE TABLE comments (
  id TEXT PRIMARY KEY,
  processo_id TEXT NOT NULL,
  usuario_id TEXT NOT NULL,
  documento_id TEXT,
  content TEXT NOT NULL,
  is_internal INTEGER DEFAULT 1, -- 1 for team only, 0 for client visible
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (processo_id) REFERENCES processos(id),
  FOREIGN KEY (usuario_id) REFERENCES users(id),
  FOREIGN KEY (documento_id) REFERENCES documentos(id)
);
