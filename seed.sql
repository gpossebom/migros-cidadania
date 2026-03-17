-- seed.sql
-- 1. Users (Roles: ADMIN, PROFISSIONAL, CLIENTE)
INSERT INTO users (id, email, password_hash, role, name, nationality) VALUES 
('adm-1', 'admin@migros.com', 'admin123', 'ADMIN', 'Bruno Admin', 'Brasileira'),
('pro-1', 'profissional@migros.com', 'pro123', 'PROFISSIONAL', 'Sarah Jenkins', 'Estadunidense'),
('cli-1', 'cliente@migros.com', 'cli123', 'CLIENTE', 'João Silva', 'Brasileira'),
('cli-2', 'elen@migros.com', 'cli123', 'CLIENTE', 'Elen Rossi', 'Italiana');

-- 2. Auxiliary Data
INSERT INTO auxiliary_data (id, category, label, value) VALUES 
('pais-it', 'PAIS', 'Itália', 'IT'),
('pais-pt', 'PAIS', 'Portugal', 'PT'),
('pais-us', 'PAIS', 'EUA', 'US'),
('tp-it', 'TIPO_PROCESSO', 'Cidadania Italiana (Jure Sanguinis)', 'it_js'),
('tp-pt', 'TIPO_PROCESSO', 'Cidadania Portuguesa (Netos)', 'pt_neto'),
('doc-id', 'TIPO_DOCUMENTO', 'Documento de Identidade', 'id_card'),
('doc-pass', 'TIPO_DOCUMENTO', 'Passaporte', 'passport'),
('doc-cert', 'TIPO_DOCUMENTO', 'Certidão de Nascimento', 'birth_cert');

-- 3. Processes
INSERT INTO processos (id, cliente_id, profissional_id, pais_id, tipo_id, status, etapa_atual, progresso_percent, previsao_conclusao) VALUES 
('proc-101', 'cli-1', 'pro-1', 'pais-it', 'tp-it', 'EM_ANDAMENTO', 'Análise Documental', 35, '2026-12-31'),
('proc-102', 'cli-2', 'pro-1', 'pais-pt', 'tp-pt', 'AGUARDANDO_DOCUMENTOS', 'Triagem Inicial', 10, '2027-06-30');

-- 4. Family Members
INSERT INTO family_members (id, client_id, name, relationship, birth_date) VALUES 
('fam-1', 'cli-1', 'Maria Silva', 'Cônjuge', '1985-05-20'),
('fam-2', 'cli-1', 'Pedro Silva', 'Filho(a)', '2010-10-15');

-- 5. Tasks
INSERT INTO tasks (id, processo_id, responsavel_id, titulo, descricao, prazo, prioridade) VALUES 
('tsk-1', 'proc-101', 'pro-1', 'Revisar certidão de batismo', 'Verificar se o nome do ascendente está correto na certidão.', '2026-04-01', 'ALTA'),
('tsk-2', 'proc-102', 'pro-1', 'Enviar contrato para assinatura', 'Contrato padrão de assessoria russa.', '2026-03-25', 'NORMAL');

-- 6. Timeline
INSERT INTO timeline_events (id, processo_id, usuario_id, event_type, title, description) VALUES 
('ev-1', 'proc-101', 'pro-1', 'STATUS_CHANGE', 'Processo Aberto', 'O processo de cidadania italiana foi iniciado com sucesso.'),
('ev-2', 'proc-101', 'cli-1', 'DOC_UPLOAD', 'Passaporte Enviado', 'O cliente João Silva enviou o passaporte digitalizado.');
