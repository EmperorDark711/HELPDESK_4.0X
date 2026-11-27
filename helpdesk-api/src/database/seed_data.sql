USE helpdesk_db;
// DADOS ADICIONADOS A TABELA CATEGORIAS
INSERT INTO categorias (nome, descricao) VALUES
('Problemas de Hardware', 'Defeitos em computadores, mouses, teclados, monitores ou impressoras.'),
('Acesso e Senhas', 'Reset de senha, desbloqueio de conta ou liberação de novos acessos.'),
('Falha de Software', 'Erros em programas, lentidão no sistema, travamentos ou problemas com e-mail.'),
('Redes e Internet', 'Instabilidade no Wi-Fi, falta de internet ou falhas na VPN.'),
('Segurança da Informação', 'Suspeitas de vírus, phishing, bloqueio de segurança ou perda de arquivos.');
// DADOS ADICIONADOS A TABELA TÉCNICOS
INSERT INTO tecnicos (nome, email) VALUES
('Carlos Silva', 'carlos.silva@suporte.com'),
('Amanda Souza', 'amanda.souza@suporte.com'),
('Bruno Costa', 'bruno.costa@suporte.com'),
('Mariana Santos', 'mariana.santos@suporte.com'),
('Gabriel Mendes', 'gabriel.mendes@suporte.com');
// DADOS ADICIONADOS A TABELA SOLICITANTES
INSERT INTO solicitantes (nome, email, setor) VALUES
('Bruno Rocha', 'bruno.rocha@empresa.com', 'Desenvolvimento de Software'),
('Amanda Borges', 'amanda.b@empresa.com', 'Sucesso do Cliente'),
('Diego Fernandes', 'd.fernandes@empresa.com', 'Segurança da Informação'),
('Beatriz Lind', 'beatriz.lind@empresa.com', 'Produto & UX'),
('Fernando Gomes', 'fernando.gomes@empresa.com', 'Jurídico / Compliance');
// DADOS ADICIONADOS A TABELA CHAMADOS
INSERT INTO chamados (titulo, descricao, prioridade, status, solucao, solicitante_id, categoria_id, tecnico_id) VALUES
('Computador não liga', 'Ao apertar o botão de energia, o gabinete não dá sinal e os LEDs não acendem.', 'ALTA', 'ABERTO', NULL, 1, 1, NULL),
('Sem acesso à internet', 'O navegador exibe erro de DNS e nenhum site abre na estação de trabalho.', 'ALTA', 'ABERTO', NULL, 2, 2, NULL),
('Erro ao gerar relatório no ERP', 'Ao clicar em exportar PDF no módulo financeiro, o sistema fecha sozinho.', 'MEDIA', 'ABERTO', NULL, 3, 3, NULL),
('Solicitação de instalação do Office', 'Necessário instalar Word e Excel no notebook recém-entregue ao setor.', 'BAIXA', 'ABERTO', NULL, 4, 3, NULL),
('Impressora do 2º andar atolando papel', 'A impressora multifuncional puxa várias folhas juntas e trava a impressão.', 'MEDIA', 'ABERTO', NULL, 5, 1, NULL),
('Esqueci minha senha do e-mail corporativo', 'Conta bloqueada após três tentativas incorretas de login pela manhã.', 'ALTA', 'EM_ATENDIMENTO', NULL, 1, 4, 1),
('Lentidão extrema na rede Wi-Fi', 'A conexão oscila e cai a cada 10 minutos na sala de reuniões.', 'MEDIA', 'EM_ATENDIMENTO', NULL, 2, 2, 2),
('Monitor secundário piscando', 'A segunda tela apaga por alguns segundos e volta com falhas na imagem.', 'BAIXA', 'CONCLUIDO', 'Substituído o cabo HDMI danificado por um novo e testado o vídeo.', 3, 1, 1),
('Acesso à pasta compartilhada do RH', 'Usuário precisa de permissão de leitura e escrita na pasta de documentos.', 'MEDIA', 'CONCLUIDO', 'Permissões adicionadas ao grupo de rede do setor de Recursos Humanos.', 4, 4, 2),
('Teclado com teclas falhando', 'As teclas Enter e Espaço não respondem corretamente durante a digitação.', 'BAIXA', 'CONCLUIDO', 'Realizada a troca do teclado USB por um equipamento reserva do estoque.', 5, 1, 3);