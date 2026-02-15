// ==========================================
// TRADEFLOW - BANCO DE DADOS LOCAL
// ==========================================

const DB = {
    // Chaves do localStorage
    KEYS: {
        USERS: 'tf_users',
        CURRENT_USER: 'tf_current_user',
        NEGOCIACOES: 'tf_negociacoes',
        DEMANDAS: 'tf_demandas',
        PROPOSTAS: 'tf_propostas',
        CONTRATOS: 'tf_contratos',
        NOTIFICACOES: 'tf_notificacoes',
        MENSAGENS: 'tf_mensagens'
    },

    // Inicialização
    init() {
        // Criar dados mock se não existirem
        if (!localStorage.getItem(this.KEYS.USERS)) {
            this.seedData();
        }
    },

    // Seed inicial
    seedData() {
        const users = [
            {
                id: 'user_1',
                nome: 'João Distribuidora',
                email: 'joao@distribuidora.com',
                senha: '123456',
                tipo: 'vendedor',
                setor: 'industria',
                empresa: 'Distribuidora Silva Ltda',
                cnpj: '12.345.678/0001-90',
                endereco: 'São Paulo, SP',
                avatar: 'JS',
                plano: 'pro',
                score: 4.8,
                volumeNegociado: 2500000,
                negociacoesConcluidas: 47,
                reputacao: 98,
                createdAt: new Date().toISOString()
            },
            {
                id: 'user_2',
                nome: 'Maria Suprimentos',
                email: 'maria@suprimentos.com',
                senha: '123456',
                tipo: 'vendedor',
                setor: 'varejo',
                empresa: 'Suprimentos Maria ME',
                cnpj: '98.765.432/0001-10',
                endereco: 'Rio de Janeiro, RJ',
                avatar: 'MS',
                plano: 'pro',
                score: 4.9,
                volumeNegociado: 1800000,
                negociacoesConcluidas: 32,
                reputacao: 96,
                createdAt: new Date().toISOString()
            },
            {
                id: 'user_3',
                nome: 'Tech Solutions',
                email: 'contato@techsolutions.com',
                senha: '123456',
                tipo: 'vendedor',
                setor: 'tecnologia',
                empresa: 'Tech Solutions SA',
                cnpj: '11.222.333/0001-44',
                endereco: 'Curitiba, PR',
                avatar: 'TS',
                plano: 'enterprise',
                score: 4.7,
                volumeNegociado: 5200000,
                negociacoesConcluidas: 89,
                reputacao: 94,
                createdAt: new Date().toISOString()
            }
        ];

        const demandas = [
            {
                id: 'dem_1',
                userId: 'user_1',
                tipo: 'venda',
                categoria: 'insumos',
                titulo: 'Fornecimento de Matéria-Prima Industrial',
                descricao: 'Disponibilizamos matéria-prima de alta qualidade para indústrias têxteis. Entrega em 48h, pagamento facilitado em até 90 dias.',
                valorMin: 50000,
                valorMax: 500000,
                prazo: '7dias',
                localizacao: 'São Paulo, SP',
                status: 'ativa',
                createdAt: new Date().toISOString()
            },
            {
                id: 'dem_2',
                userId: 'user_2',
                tipo: 'venda',
                categoria: 'produtos',
                titulo: 'Equipamentos de Escritório em Lote',
                descricao: 'Lote de 500 mesas, cadeiras e armários para escritório. Produtos novos, nota fiscal garantida.',
                valorMin: 75000,
                valorMax: 150000,
                prazo: 'imediato',
                localizacao: 'Rio de Janeiro, RJ',
                status: 'ativa',
                createdAt: new Date().toISOString()
            },
            {
                id: 'dem_3',
                userId: 'user_3',
                tipo: 'venda',
                categoria: 'tecnologia',
                titulo: 'Licenciamento de Software ERP',
                descricao: 'Sistema ERP completo para gestão empresarial. Inclui implementação, treinamento e suporte 24/7.',
                valorMin: 30000,
                valorMax: 200000,
                prazo: '30dias',
                localizacao: 'Curitiba, PR',
                status: 'ativa',
                createdAt: new Date().toISOString()
            }
        ];

        localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
        localStorage.setItem(this.KEYS.DEMANDAS, JSON.stringify(demandas));
        localStorage.setItem(this.KEYS.NEGOCIACOES, JSON.stringify([]));
        localStorage.setItem(this.KEYS.PROPOSALS, JSON.stringify([]));
        localStorage.setItem(this.KEYS.CONTRATOS, JSON.stringify([]));
        localStorage.setItem(this.KEYS.NOTIFICACOES, JSON.stringify([]));
        localStorage.setItem(this.KEYS.MENSAGENS, JSON.stringify([]));
    },

    // Operações genéricas
    get(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },

    // Usuários
    getUsers() {
        return this.get(this.KEYS.USERS) || [];
    },

    getUserById(id) {
        return this.getUsers().find(u => u.id === id);
    },

    getUserByEmail(email) {
        return this.getUsers().find(u => u.email === email);
    },

    createUser(user) {
        const users = this.getUsers();
        user.id = 'user_' + Date.now();
        user.createdAt = new Date().toISOString();
        user.avatar = user.nome.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        user.plano = 'starter';
        user.score = 5.0;
        user.volumeNegociado = 0;
        user.negociacoesConcluidas = 0;
        user.reputacao = 100;
        users.push(user);
        this.set(this.KEYS.USERS, users);
        return user;
    },

    updateUser(id, updates) {
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...updates };
            this.set(this.KEYS.USERS, users);
            return users[index];
        }
        return null;
    },

    // Sessão
    getCurrentUser() {
        return this.get(this.KEYS.CURRENT_USER);
    },

    setCurrentUser(user) {
        this.set(this.KEYS.CURRENT_USER, user);
    },

    clearCurrentUser() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
    },

    // Demandas
    getDemandas() {
        return this.get(this.KEYS.DEMANDAS) || [];
    },

    getDemandaById(id) {
        return this.getDemandas().find(d => d.id === id);
    },

    createDemanda(demanda) {
        const demandas = this.getDemandas();
        demanda.id = 'dem_' + Date.now();
        demanda.status = 'ativa';
        demanda.createdAt = new Date().toISOString();
        demandas.push(demanda);
        this.set(this.KEYS.DEMANDAS, demandas);
        return demanda;
    },

    // Negociações
    getNegociacoes() {
        return this.get(this.KEYS.NEGOCIACOES) || [];
    },

    getNegociacaoById(id) {
        return this.getNegociacoes().find(n => n.id === id);
    },

    getNegociacoesByUser(userId) {
        return this.getNegociacoes().filter(n => 
            n.compradorId === userId || n.vendedorId === userId
        );
    },

    createNegociacao(negociacao) {
        const negociacoes = this.getNegociacoes();
        negociacao.id = 'neg_' + Date.now();
        negociacao.status = 'contato';
        negociacao.etapa = 'contato';
        negociacao.valorAtual = negociacao.valorInicial;
        negociacao.createdAt = new Date().toISOString();
        negociacao.updatedAt = new Date().toISOString();
        negociacoes.push(negociacao);
        this.set(this.KEYS.NEGOCIACOES, negociacoes);
        return negociacao;
    },

    updateNegociacao(id, updates) {
        const negociacoes = this.getNegociacoes();
        const index = negociacoes.findIndex(n => n.id === id);
        if (index !== -1) {
            negociacoes[index] = { 
                ...negociacoes[index], 
                ...updates,
                updatedAt: new Date().toISOString()
            };
            this.set(this.KEYS.NEGOCIACOES, negociacoes);
            return negociacoes[index];
        }
        return null;
    },

    // Propostas
    getPropostas() {
        return this.get(this.KEYS.PROPOSAS) || [];
    },

    getPropostasByNegociacao(negId) {
        return this.getPropostas()
            .filter(p => p.negociacaoId === negId)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    createProposta(proposta) {
        const propostas = this.getPropostas();
        proposta.id = 'prop_' + Date.now();
        proposta.status = 'pendente';
        proposta.createdAt = new Date().toISOString();
        propostas.push(proposta);
        this.set(this.KEYS.PROPOSAS, propostas);
        return proposta;
    },

    updateProposta(id, updates) {
        const propostas = this.getPropostas();
        const index = propostas.findIndex(p => p.id === id);
        if (index !== -1) {
            propostas[index] = { ...propostas[index], ...updates };
            this.set(this.KEYS.PROPOSAS, propostas);
            return propostas[index];
        }
        return null;
    },

    // Mensagens
    getMensagens() {
        return this.get(this.KEYS.MENSAGENS) || [];
    },

    getMensagensByNegociacao(negId) {
        return this.getMensagens()
            .filter(m => m.negociacaoId === negId)
            .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    },

    createMensagem(mensagem) {
        const mensagens = this.getMensagens();
        mensagem.id = 'msg_' + Date.now();
        mensagem.createdAt = new Date().toISOString();
        mensagens.push(mensagem);
        this.set(this.KEYS.MENSAGENS, mensagens);
        return mensagem;
    },

    // Notificações
    getNotificacoes() {
        return this.get(this.KEYS.NOTIFICACOES) || [];
    },

    getNotificacoesByUser(userId) {
        return this.getNotificacoes()
            .filter(n => n.userId === userId)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    createNotificacao(notificacao) {
        const notificacoes = this.getNotificacoes();
        notificacao.id = 'notif_' + Date.now();
        notificacao.lida = false;
        notificacao.createdAt = new Date().toISOString();
        notificacoes.push(notificacao);
        this.set(this.KEYS.NOTIFICACOES, notificacoes);
        return notificacao;
    },

    marcarNotificacoesLidas(userId) {
        const notificacoes = this.getNotificacoes();
        notificacoes.forEach(n => {
            if (n.userId === userId) n.lida = true;
        });
        this.set(this.KEYS.NOTIFICACOES, notificacoes);
    },

    // Estatísticas
    getEstatisticas() {
        const negociacoes = this.getNegociacoes();
        const users = this.getUsers();
        
        return {
            totalNegociacoes: negociacoes.length,
            negociacoesAtivas: negociacoes.filter(n => n.status === 'ativo').length,
            negociacoesFechadas: negociacoes.filter(n => n.status === 'fechado').length,
            volumeTotal: negociacoes.reduce((acc, n) => acc + (n.valorFinal || 0), 0),
            usuariosAtivos: users.length,
            usuariosPro: users.filter(u => u.plano === 'pro').length
        };
    }
};

// Inicializar DB ao carregar
DB.init();
// ==========================================
// TRADEFLOW - AUTENTICAÇÃO
// ==========================================

const Auth = {
    // Registrar novo usuário
    register(userData) {
        // Validar email único
        const existingUser = DB.getUserByEmail(userData.email);
        if (existingUser) {
            throw new Error('Email já cadastrado');
        }

        // Criar usuário
        const user = DB.createUser(userData);
        
        // Logar automaticamente
        this.login(user.email, userData.senha);
        
        return user;
    },

    // Login
    login(email, senha) {
        const user = DB.getUserByEmail(email);
        
        if (!user || user.senha !== senha) {
            throw new Error('Email ou senha incorretos');
        }

        // Criar sessão
        const session = {
            ...user,
            token: this.generateToken(),
            loginAt: new Date().toISOString()
        };

        DB.setCurrentUser(session);
        
        // Atualizar último login
        DB.updateUser(user.id, { lastLogin: new Date().toISOString() });
        
        return session;
    },

    // Logout
    logout() {
        DB.clearCurrentUser();
        window.location.href = 'index.html';
    },

    // Verificar sessão
    checkSession() {
        const user = DB.getCurrentUser();
        if (!user) {
            // Redirecionar para login se necessário
            const protectedPages = ['dashboard.html', 'negociacao.html', 'contrato.html'];
            const currentPage = window.location.pathname.split('/').pop();
            
            if (protectedPages.includes(currentPage)) {
                window.location.href = 'index.html';
                return null;
            }
        }
        return user;
    },

    // Gerar token simples
    generateToken() {
        return 'tf_' + Math.random().toString(36).substring(2) + Date.now();
    },

    // Atualizar perfil
    updateProfile(userId, updates) {
        return DB.updateUser(userId, updates);
    },

    // Alterar senha
    changePassword(userId, senhaAtual, novaSenha) {
        const user = DB.getUserById(userId);
        if (user.senha !== senhaAtual) {
            throw new Error('Senha atual incorreta');
        }
        return DB.updateUser(userId, { senha: novaSenha });
    }
};

// Handlers de formulários
function handleCadastro(event) {
    event.preventDefault();
    const form = event.target;
    const btn = form.querySelector('button[type="submit"]');
    
    try {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Criando conta...';
        
        const userData = {
            nome: form.nome.value,
            email: form.email.value,
            senha: form.senha.value,
            tipo: form.tipo.value,
            setor: form.setor.value
        };
        
        Auth.register(userData);
        showToast('Conta criada com sucesso! Redirecionando...', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
        
    } catch (error) {
        showToast(error.message, 'error');
        btn.disabled = false;
        btn.innerHTML = '<span>Criar Conta</span><i class="fas fa-arrow-right"></i>';
    }
}

function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const btn = form.querySelector('button[type="submit"]');
    
    try {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Entrando...';
        
        Auth.login(form.email.value, form.senha.value);
        showToast('Login realizado com sucesso!', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
        
    } catch (error) {
        showToast(error.message, 'error');
        btn.disabled = false;
        btn.innerHTML = '<span>Entrar</span><i class="fas fa-arrow-right"></i>';
    }
}

function logout() {
    if (confirm('Deseja realmente sair?')) {
        Auth.logout();
    }
}
// ==========================================
// TRADEFLOW - SISTEMA DE MATCHING IA
// ==========================================

const MatchingEngine = {
    // Calcular score de compatibilidade entre dois perfis
    calcularScore(demanda, usuarioAtual) {
        let score = 0;
        const fatores = [];

        // 1. Compatibilidade de tipo (25%)
        if (demanda.tipo !== usuarioAtual.tipo) {
            score += 25;
            fatores.push({ nome: 'Tipo complementar', peso: 25 });
        }

        // 2. Compatibilidade de setor (20%)
        if (demanda.setor === usuarioAtual.setor) {
            score += 20;
            fatores.push({ nome: 'Mesmo setor', peso: 20 });
        } else if (this.setoresRelacionados(demanda.setor, usuarioAtual.setor)) {
            score += 10;
            fatores.push({ nome: 'Setor relacionado', peso: 10 });
        }

        // 3. Compatibilidade geográfica (15%)
        const distancia = this.calcularDistancia(demanda.localizacao, usuarioAtual.endereco);
        if (distancia === 0) {
            score += 15;
            fatores.push({ nome: 'Mesma cidade', peso: 15 });
        } else if (distancia < 100) {
            score += 10;
            fatores.push({ nome: 'Região próxima', peso: 10 });
        } else if (distancia < 500) {
            score += 5;
            fatores.push({ nome: 'Mesmo estado', peso: 5 });
        }

        // 4. Histórico de volume (15%)
        const user = DB.getUserById(demanda.userId);
        if (user.volumeNegociado > 1000000) {
            score += 15;
            fatores.push({ nome: 'Parceiro consolidado', peso: 15 });
        } else if (user.volumeNegociado > 500000) {
            score += 10;
            fatores.push({ nome: 'Bom histórico', peso: 10 });
        }

        // 5. Reputação (15%)
        if (user.reputacao >= 95) {
            score += 15;
            fatores.push({ nome: 'Reputação excelente', peso: 15 });
        } else if (user.reputacao >= 85) {
            score += 10;
            fatores.push({ nome: 'Boa reputação', peso: 10 });
        }

        // 6. Urgência/Prazo (10%)
        if (demanda.prazo === 'imediato') {
            score += 5;
            fatores.push({ nome: 'Demanda urgente', peso: 5 });
        }

        return {
            score: Math.min(score, 100),
            fatores,
            compatibilidade: this.getNivelCompatibilidade(score)
        };
    },

    // Verificar se setores são relacionados
    setoresRelacionados(setor1, setor2) {
        const relacoes = {
            tecnologia: ['servicos', 'industria'],
            industria: ['tecnologia', 'varejo'],
            varejo: ['industria', 'servicos'],
            servicos: ['tecnologia', 'varejo', 'agronegocio'],
            agronegocio: ['servicos', 'industria']
        };
        
        return relacoes[setor1]?.includes(setor2) || false;
    },

    // Calcular distância aproximada (simulada)
    calcularDistancia(loc1, loc2) {
        // Simulação - em produção usaria API de geocodificação
        const cidades = {
            'São Paulo, SP': { lat: -23.55, lng: -46.63 },
            'Rio de Janeiro, RJ': { lat: -22.90, lng: -43.17 },
            'Curitiba, PR': { lat: -25.42, lng: -49.26 },
            'Belo Horizonte, MG': { lat: -19.91, lng: -43.93 }
        };
        
        const c1 = cidades[loc1];
        const c2 = cidades[loc2];
        
        if (!c1 || !c2) return 999;
        
        // Fórmula de Haversine simplificada
        const R = 6371; // Raio da Terra em km
        const dLat = (c2.lat - c1.lat) * Math.PI / 180;
        const dLon = (c2.lng - c1.lng) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(c1.lat * Math.PI / 180) * Math.cos(c2.lat * Math.PI / 180) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        
        return Math.round(R * c);
    },

    // Nível de compatibilidade
    getNivelCompatibilidade(score) {
        if (score >= 90) return { label: 'Excelente', cor: 'success' };
        if (score >= 75) return { label: 'Muito Bom', cor: 'info' };
        if (score >= 60) return { label: 'Bom', cor: 'warning' };
        return { label: 'Regular', cor: 'muted' };
    },

    // Encontrar matches para um usuário
    encontrarMatches(userId, filtros = {}) {
        const usuario = DB.getUserById(userId);
        const demandas = DB.getDemandas().filter(d => {
            // Excluir próprias demandas
            if (d.userId === userId) return false;
            
            // Filtros
            if (filtros.setor && d.setor !== filtros.setor) return false;
            if (filtros.valorMin && d.valorMax < filtros.valorMin) return false;
            if (filtros.valorMax && d.valorMin > filtros.valorMax) return false;
            if (filtros.matchMin) {
                const score = this.calcularScore(d, usuario).score;
                if (score < filtros.matchMin) return false;
            }
            
            return d.status === 'ativa';
        });

        // Calcular score para cada demanda
        const matches = demandas.map(d => ({
            ...d,
            match: this.calcularScore(d, usuario),
            anunciante: DB.getUserById(d.userId)
        }));

        // Ordenar por score
        return matches.sort((a, b) => b.match.score - a.match.score);
    },

    // Sugerir melhor momento para contato
    sugerirHorarioContato(userId) {
        const user = DB.getUserById(userId);
        const horario = new Date().getHours();
        
        // Simulação baseada em histórico
        if (user.ultimoLogin) {
            const ultimo = new Date(user.ultimoLogin).getHours();
            return {
                melhorHorario: `${ultimo}:00`,
                taxaResposta: '94%',
                disponibilidade: 'online'
            };
        }
        
        return {
            melhorHorario: '09:00 - 18:00',
            taxaResposta: '87%',
            disponibilidade: 'intermitente'
        };
    }
};
// ==========================================
// TRADEFLOW - ENGINE DE NEGOCIAÇÃO
// ==========================================

const NegociacaoEngine = {
    // Inicializar sala de negociação
    init() {
        const urlParams = new URLSearchParams(window.location.search);
        const negId = urlParams.get('id');
        
        if (!negId) {
            showToast('Negociação não encontrada', 'error');
            setTimeout(() => window.location.href = 'dashboard.html', 2000);
            return;
        }

        this.negociacaoId = negId;
        this.currentUser = Auth.checkSession();
        this.negociacao = DB.getNegociacaoById(negId);
        
        if (!this.negociacao) {
            // Criar negociação nova se não existir
            this.criarNegociacaoDemo();
        }

        this.renderInfo();
        this.renderChat();
        this.renderPropostas();
        this.iniciarPolling();
    },

    criarNegociacaoDemo() {
        const urlParams = new URLSearchParams(window.location.search);
        const demandaId = urlParams.get('demanda');
        const demanda = DB.getDemandaById(demandaId);
        
        if (!demanda) return;

        const parceiro = DB.getUserById(demanda.userId);
        
        this.negociacao = DB.createNegociacao({
            titulo: demanda.titulo,
            compradorId: this.currentUser.tipo === 'comprador' ? this.currentUser.id : parceiro.id,
            vendedorId: this.currentUser.tipo === 'vendedor' ? this.currentUser.id : parceiro.id,
            demandaId: demanda.id,
            valorInicial: demanda.valorMin,
            valorAtual: demanda.valorMin,
            prazo: demanda.prazo,
            descricao: demanda.descricao
        });

        // Criar mensagem inicial
        DB.createMensagem({
            negociacaoId: this.negociacao.id,
            autorId: parceiro.id,
            tipo: 'texto',
            conteudo: `Olá! Vi seu interesse em "${demanda.titulo}". Estou disponível para discutir detalhes. Qual seria sua necessidade específica?`,
            createdAt: new Date().toISOString()
        });

        // Atualizar URL
        window.history.replaceState({}, '', `?id=${this.negociacao.id}`);
    },

    renderInfo() {
        const neg = this.negociacao;
        const parceiroId = neg.compradorId === this.currentUser.id ? neg.vendedorId : neg.compradorId;
        const parceiro = DB.getUserById(parceiroId);

        document.getElementById('negTitle').textContent = neg.titulo;
        document.getElementById('negId').textContent = '#' + neg.id.split('_')[1];
        document.getElementById('partnerAvatar').textContent = parceiro.avatar;
        document.getElementById('partnerName').textContent = parceiro.nome;
        document.getElementById('partnerCompany').textContent = parceiro.empresa || 'Empresa não informada';
        document.getElementById('partnerScore').textContent = parceiro.score;
        document.getElementById('valorInicial').textContent = this.formatCurrency(neg.valorInicial);
        document.getElementById('valorAtual').textContent = this.formatCurrency(neg.valorAtual || neg.valorInicial);
        document.getElementById('prazoNeg').textContent = this.formatPrazo(neg.prazo);
        document.getElementById('dataInicio').textContent = new Date(neg.createdAt).toLocaleDateString('pt-BR');

        // Atualizar steps
        const steps = ['contato', 'proposta', 'negociacao', 'contrato', 'pagamento'];
        const currentStep = steps.indexOf(neg.etapa) || 0;
        
        steps.forEach((step, idx) => {
            const el = document.querySelector(`[data-step="${step}"]`);
            if (el) {
                el.classList.remove('completed', 'active');
                if (idx < currentStep) el.classList.add('completed');
                else if (idx === currentStep) el.classList.add('active');
            }
        });
    },

    renderChat() {
        const container = document.getElementById('chatMessages');
        const mensagens = DB.getMensagensByNegociacao(this.negociacaoId);
        
        container.innerHTML = mensagens.map(m => {
            const isOwn = m.autorId === this.currentUser.id;
            const autor = DB.getUserById(m.autorId);
            
            if (m.tipo === 'proposta') {
                return this.renderPropostaMessage(m, isOwn);
            }
            
            return `
                <div class="message ${isOwn ? 'own' : 'other'}">
                    ${m.conteudo}
                    <div class="message-time">
                        ${autor.nome} • ${new Date(m.createdAt).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}
                    </div>
                </div>
            `;
        }).join('');
        
        container.scrollTop = container.scrollHeight;
    },

    renderPropostaMessage(mensagem, isOwn) {
        const proposta = DB.getPropostas().find(p => p.id === mensagem.propostaId);
        if (!proposta) return '';
        
        return `
            <div class="message ${isOwn ? 'own' : 'other'}">
                <div class="message-proposal">
                    <div style="font-size: 0.75rem; margin-bottom: 0.5rem; opacity: 0.8;">
                        ${isOwn ? 'Você enviou uma proposta' : 'Nova proposta recebida'}
                    </div>
                    <div class="proposal-value">${this.formatCurrency(proposta.valor)}</div>
                    <div style="font-size: 0.875rem; margin: 0.5rem 0;">
                        ${proposta.condicoes || 'À vista'}
                    </div>
                    ${proposta.status === 'pendente' && !isOwn ? `
                        <div style="display: flex; gap: 0.5rem; margin-top: 0.75rem;">
                            <button class="btn btn-sm btn-success" onclick="aceitarProposta('${proposta.id}')">
                                <i class="fas fa-check"></i> Aceitar
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="recusarProposta('${proposta.id}')">
                                <i class="fas fa-times"></i> Recusar
                            </button>
                        </div>
                    ` : `
                        <div style="margin-top: 0.5rem; font-size: 0.75rem; text-transform: uppercase;">
                            Status: ${proposta.status}
                        </div>
                    `}
                </div>
                <div class="message-time">
                    ${new Date(mensagem.createdAt).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}
                </div>
            </div>
        `;
    },

    renderPropostas() {
        const container = document.getElementById('proposalsList');
        const propostas = DB.getPropostasByNegociacao(this.negociacaoId);
        
        container.innerHTML = propostas.map(p => `
            <div class="proposal-item">
                <div class="proposal-header">
                    <span>${new Date(p.createdAt).toLocaleDateString('pt-BR')}</span>
                    <span class="proposal-status ${p.status}">${p.status}</span>
                </div>
                <div class="proposal-value">${this.formatCurrency(p.valor)}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">
                    ${p.condicoes || 'À vista'}
                </div>
            </div>
        `).join('');
    },

    enviarMensagem() {
        const input = document.getElementById('chatInput');
        const conteudo = input.value.trim();
        
        if (!conteudo) return;
        
        DB.createMensagem({
            negociacaoId: this.negociacaoId,
            autorId: this.currentUser.id,
            tipo: 'texto',
            conteudo
        });
        
        input.value = '';
        this.renderChat();
        
        // Simular resposta do parceiro após 2s (demo)
        setTimeout(() => this.simularResposta(), 2000);
    },

    simularResposta() {
        const respostas = [
            'Entendi. Podemos discutir valores?',
            'Qual seria a quantidade necessária?',
            'Posso fazer um desconto para pagamento à vista.',
            'O prazo de entrega pode ser negociado.',
            'Vou verificar a disponibilidade e retorno.'
        ];
        
        const parceiroId = this.negociacao.compradorId === this.currentUser.id 
            ? this.negociacao.vendedorId 
            : this.negociacao.compradorId;
        
        DB.createMensagem({
            negociacaoId: this.negociacaoId,
            autorId: parceiroId,
            tipo: 'texto',
            conteudo: respostas[Math.floor(Math.random() * respostas.length)]
        });
        
        this.renderChat();
    },

    enviarProposta(event) {
        event.preventDefault();
        const form = event.target;
        
        const proposta = DB.createProposta({
            negociacaoId: this.negociacaoId,
            autorId: this.currentUser.id,
            tipo: form.tipoProposta.value,
            valor: parseFloat(form.valor.value),
            prazo: form.prazo.value,
            condicoes: form.pagamento.value,
            observacoes: form.observacoes.value,
            ultimaProposta: form.ultimaProposta.checked
        });
        
        // Criar mensagem vinculada
        DB.createMensagem({
            negociacaoId: this.negociacaoId,
            autorId: this.currentUser.id,
            tipo: 'proposta',
            propostaId: proposta.id,
            conteudo: `Proposta: ${this.formatCurrency(proposta.valor)}`
        });
        
        // Atualizar negociação
        DB.updateNegociacao(this.negociacaoId, {
            etapa: 'negociacao',
            valorAtual: proposta.valor
        });
        
        closeModal();
        this.renderChat();
        this.renderPropostas();
        showToast('Proposta enviada com sucesso!', 'success');
    },

    aceitarProposta(propostaId) {
        DB.updateProposta(propostaId, { status: 'aceita' });
        DB.updateNegociacao(this.negociacaoId, { etapa: 'contrato' });
        this.renderChat();
        this.renderPropostas();
        showToast('Proposta aceita! Vamos para o contrato.', 'success');
        
        setTimeout(() => {
            window.location.href = `contrato.html?negociacao=${this.negociacaoId}`;
        }, 2000);
    },

    recusarProposta(propostaId) {
        DB.updateProposta(propostaId, { status: 'recusada' });
        this.renderChat();
        showToast('Proposta recusada. Envie uma contraproposta.', 'info');
    },

    iniciarPolling() {
        // Verificar novas mensagens a cada 3 segundos
        setInterval(() => {
            this.renderChat();
        }, 3000);
    },

    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value || 0);
    },

    formatPrazo(prazo) {
        const map = {
            'imediato': 'Imediato',
            '7dias': '7 dias úteis',
            '15dias': '15 dias úteis',
            '30dias': '30 dias úteis',
            '60dias': '60 dias úteis',
            '90dias': '90 dias',
            'flexivel': 'Flexível'
        };
        return map[prazo] || prazo;
    }
};

// Handlers globais
function enviarMensagem() {
    NegociacaoEngine.enviarMensagem();
}

function handleChatKey(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        enviarMensagem();
    }
}

function abrirProposta() {
    showModal('proposta');
}

function aceitarProposta(id) {
    NegociacaoEngine.aceitarProposta(id);
}

function recusarProposta(id) {
    NegociacaoEngine.recusarProposta(id);
}

function gerarContrato() {
    window.location.href = `contrato.html?negociacao=${NegociacaoEngine.negociacaoId}`;
}

function voltarDashboard() {
    window.location.href = 'dashboard.html';
}

function iniciarVideo() {
    document.getElementById('modalVideo').classList.add('active');
    document.getElementById('modalOverlay').classList.add('active');
}

function encerrarVideo() {
    document.getElementById('modalVideo').classList.remove('active');
    document.getElementById('modalOverlay').classList.remove('active');
}

function toggleMute() {
    // Implementar controle de áudio
}

function toggleVideo() {
    // Implementar controle de vídeo
}

function anexarArquivo() {
    showToast('Funcionalidade de anexo em desenvolvimento', 'info');
}

function inserirTemplate() {
    const templates = [
        'Gostaria de receber uma proposta formal.',
        'Podemos agendar uma call para discutir detalhes?',
        'Qual a sua melhor condição de pagamento?',
        'Preciso de um prazo maior para análise interna.'
    ];
    
    const textarea = document.getElementById('chatInput');
    textarea.value = templates[Math.floor(Math.random() * templates.length)];
}

function cancelarNegociacao() {
    if (confirm('Tem certeza que deseja cancelar esta negociação?')) {
        DB.updateNegociacao(NegociacaoEngine.negociacaoId, { 
            status: 'cancelada',
            etapa: 'cancelada'
        });
        showToast('Negociação cancelada', 'info');
        setTimeout(() => window.location.href = 'dashboard.html', 1500);
    }
}
// ==========================================
// TRADEFLOW - DASHBOARD & ANALYTICS
// ==========================================

const Dashboard = {
    currentUser: null,
    chartInstance: null,

    init() {
        this.currentUser = Auth.checkSession();
        if (!this.currentUser) return;

        this.renderUserInfo();
        this.renderStats();
        this.renderMatches();
        this.renderNegociacoes();
        this.initChart();
        this.checkNotifications();
    },

    renderUserInfo() {
        document.getElementById('userAvatar').textContent = this.currentUser.avatar;
        document.getElementById('userName').textContent = this.currentUser.nome;
        document.getElementById('userPlan').textContent = this.currentUser.plano;
        document.getElementById('welcomeName').textContent = this.currentUser.nome.split(' ')[0];
    },

    renderStats() {
        const negociacoes = DB.getNegociacoesByUser(this.currentUser.id);
        const ativas = negociacoes.filter(n => n.status === 'ativo' || n.etapa !== 'concluido');
        const fechadas = negociacoes.filter(n => n.etapa === 'concluido');
        const volume = fechadas.reduce((acc, n) => acc + (n.valorFinal || n.valorAtual || 0), 0);

        document.getElementById('statNegociacoesAtivas').textContent = ativas.length;
        document.getElementById('statFechadas').textContent = fechadas.length;
        document.getElementById('statVolume').textContent = this.formatCurrency(volume);
        document.getElementById('statScore').textContent = this.currentUser.score.toFixed(1);
    },

    renderMatches() {
        const matches = MatchingEngine.encontrarMatches(this.currentUser.id, { matchMin: 70 });
        const container = document.getElementById('matchList');
        
        // Limitar a 3 matches no dashboard
        const topMatches = matches.slice(0, 3);
        
        container.innerHTML = topMatches.map(m => `
            <div class="match-item" onclick="iniciarNegociacao('${m.id}')">
                <div class="match-avatar">${m.anunciante.avatar}</div>
                <div class="match-info">
                    <span class="match-name">${m.titulo}</span>
                    <span class="match-score" style="color: ${m.match.score >= 90 ? '#10b981' : m.match.score >= 75 ? '#3b82f6' : '#f59e0b'}">
                        ${m.match.score}% match
                    </span>
                </div>
                <div style="margin-left: auto; font-size: 0.75rem; color: var(--text-muted);">
                    ${this.formatCurrency(m.valorMin)}
                </div>
            </div>
        `).join('');

        document.getElementById('badgeOportunidades').textContent = matches.length;
    },

    renderNegociacoes() {
        const negociacoes = DB.getNegociacoesByUser(this.currentUser.id)
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
            .slice(0, 5);
        
        const container = document.getElementById('negotiationList');
        
        container.innerHTML = negociacoes.map(n => {
            const parceiroId = n.compradorId === this.currentUser.id ? n.vendedorId : n.compradorId;
            const parceiro = DB.getUserById(parceiroId);
            
            return `
                <div class="match-item" onclick="abrirNegociacao('${n.id}')">
                    <div class="match-avatar">${parceiro?.avatar || '??'}</div>
                    <div class="match-info">
                        <span class="match-name">${n.titulo}</span>
                        <span class="match-score" style="text-transform: capitalize;">
                            ${n.etapa}
                        </span>
                    </div>
                    <div style="margin-left: auto; font-size: 0.75rem; color: var(--text-muted);">
                        ${new Date(n.updatedAt).toLocaleDateString('pt-BR')}
                    </div>
                </div>
            `;
        }).join('') || '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">Nenhuma negociação ativa</p>';

        document.getElementById('badgeNegociacoes').textContent = negociacoes.length;
    },

    initChart() {
        const ctx = document.getElementById('performanceChart');
        if (!ctx) return;

        const dados = this.gerarDadosChart(7);

        this.chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dados.labels,
                datasets: [{
                    label: 'Negociações',
                    data: dados.negociacoes,
                    borderColor: '#06b6d4',
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Fechamentos',
                    data: dados.fechamentos,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#94a3b8' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#64748b' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#64748b' }
                    }
                }
            }
        });
    },

    gerarDadosChart(dias) {
        const labels = [];
        const negociacoes = [];
        const fechamentos = [];
        
        for (let i = dias - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString('pt-BR', { weekday: 'short' }));
            
            // Dados simulados baseados no histórico
            negociacoes.push(Math.floor(Math.random() * 5) + 1);
            fechamentos.push(Math.floor(Math.random() * 3));
        }
        
        return { labels, negociacoes, fechamentos };
    },

    checkNotifications() {
        const notificacoes = DB.getNotificacoesByUser(this.currentUser.id);
        const naoLidas = notificacoes.filter(n => !n.lida);
        
        if (naoLidas.length > 0) {
            document.getElementById('notifDot').classList.add('active');
        }

        // Renderizar lista
        const list = document.getElementById('notifList');
        list.innerHTML = notificacoes.slice(0, 5).map(n => `
            <div class="notif-item ${n.lida ? '' : 'unread'}" onclick="marcarLida('${n.id}')">
                <div class="notif-icon">
                    <i class="fas ${n.icone || 'fa-bell'}"></i>
                </div>
                <div class="notif-content">
                    <p>${n.mensagem}</p>
                    <span>${new Date(n.createdAt).toLocaleDateString('pt-BR')}</span>
                </div>
            </div>
        `).join('') || '<p style="padding: 1rem; text-align: center; color: var(--text-muted);">Sem notificações</p>';
    },

    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    }
};

// Handlers
function showSection(section) {
    document.querySelectorAll('.dashboard-section').forEach(s => s.classList.remove('active'));
    document.getElementById(`section-${section}`).classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`[data-section="${section}"]`)?.classList.add('active');

    if (section === 'oportunidades') {
        renderOportunidades();
    } else if (section === 'negociacoes') {
        renderTodasNegociacoes();
    }
}

function renderOportunidades() {
    const container = document.getElementById('opportunitiesGrid');
    const matches = MatchingEngine.encontrarMatches(Dashboard.currentUser.id);
    
    container.innerHTML = matches.map(m => `
        <div class="opportunity-card glass-card" onclick="iniciarNegociacao('${m.id}')">
            <div class="opp-header">
                <div class="opp-avatar">${m.anunciante.avatar}</div>
                <div class="opp-match">
                    <span class="match-percentage">${m.match.score}%</span>
                    <span class="match-label">match</span>
                </div>
            </div>
            <h4>${m.titulo}</h4>
            <p>${m.descricao.substring(0, 100)}...</p>
            <div class="opp-footer">
                <span class="opp-value">${Dashboard.formatCurrency(m.valorMin)} - ${Dashboard.formatCurrency(m.valorMax)}</span>
                <span class="opp-location"><i class="fas fa-map-marker-alt"></i> ${m.localizacao}</span>
            </div>
            <div class="opp-factors">
                ${m.match.fatores.slice(0, 3).map(f => `<span>${f.nome}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function filtrarOportunidades() {
    const setor = document.getElementById('filterSetor').value;
    const valor = document.getElementById('filterValor').value;
    const matchMin = parseInt(document.getElementById('filterMatch').value);
    
    document.getElementById('filterMatchValue').textContent = matchMin + '%';
    
    const filtros = {};
    if (setor) filtros.setor = setor;
    if (matchMin) filtros.matchMin = matchMin;
    
    // Re-renderizar com filtros
    renderOportunidades();
}

function iniciarNegociacao(demandaId) {
    window.location.href = `negociacao.html?demanda=${demandaId}`;
}

function abrirNegociacao(negId) {
    window.location.href = `negociacao.html?id=${negId}`;
}

function novaDemanda() {
    showModal('demanda');
}

function criarDemanda(event) {
    event.preventDefault();
    const form = event.target;
    
    const demanda = DB.createDemanda({
        userId: Dashboard.currentUser.id,
        tipo: form.tipo.value,
        categoria: form.categoria.value,
        titulo: form.titulo.value,
        descricao: form.descricao.value,
        valorMin: parseFloat(form.valorMin.value) || 0,
        valorMax: parseFloat(form.valorMax.value) || 0,
        prazo: form.prazo.value,
        localizacao: form.localizacao.value
    });
    
    closeModal();
    showToast('Demanda publicada com sucesso!', 'success');
    form.reset();
}

function toggleNotifications() {
    document.getElementById('notifDropdown').classList.toggle('active');
}

function marcarTodasLidas() {
    DB.marcarNotificacoesLidas(Dashboard.currentUser.id);
    document.getElementById('notifDot').classList.remove('active');
    Dashboard.checkNotifications();
}

function updateChart() {
    const periodo = document.getElementById('chartPeriod').value;
    const dados = Dashboard.gerarDadosChart(parseInt(periodo));
    
    Dashboard.chartInstance.data.labels = dados.labels;
    Dashboard.chartInstance.data.datasets[0].data = dados.negociacoes;
    Dashboard.chartInstance.data.datasets[1].data = dados.fechamentos;
    Dashboard.chartInstance.update();
}
// ==========================================
// TRADEFLOW - SISTEMA DE CONTRATOS
// ==========================================

const ContratoSystem = {
    negociacao: null,
    currentUser: null,
    signaturePad: null,
    isSigned: false,

    init() {
        this.currentUser = Auth.checkSession();
        if (!this.currentUser) return;

        const urlParams = new URLSearchParams(window.location.search);
        const negId = urlParams.get('negociacao');
        
        if (!negId) {
            showToast('Negociação não encontrada', 'error');
            return;
        }

        this.negociacao = DB.getNegociacaoById(negId);
        this.renderContrato();
        this.initSignaturePad();
    },

    renderContrato() {
        const neg = this.negociacao;
        const comprador = DB.getUserById(neg.compradorId);
        const vendedor = DB.getUserById(neg.vendedorId);
        const isComprador = this.currentUser.id === neg.compradorId;

        // Preencher dados
        document.getElementById('nomeComprador').textContent = comprador.nome;
        document.getElementById('docComprador').textContent = comprador.cnpj || 'CPF: XXX.XXX.XXX-XX';
        document.getElementById('endComprador').textContent = comprador.endereco;

        document.getElementById('nomeVendedor').textContent = vendedor.nome;
        document.getElementById('docVendedor').textContent = vendedor.cnpj || 'CPF: XXX.XXX.XXX-XX';
        document.getElementById('endVendedor').textContent = vendedor.endereco;

        document.getElementById('objetoContrato').textContent = neg.descricao || 'Conforme especificações técnicas acordadas entre as partes.';
        document.getElementById('valorContrato').textContent = this.formatCurrency(neg.valorAtual);
        document.getElementById('condicoesPagamento').textContent = 'Conforme proposta aceita';
        document.getElementById('prazoContrato').textContent = this.formatPrazo(neg.prazo);

        // Verificar assinaturas existentes
        const contratoExistente = DB.getContratos()?.find(c => c.negociacaoId === neg.id);
        if (contratoExistente) {
            if (contratoExistente.assinaturas[comprador.id]) {
                document.getElementById('assinaturaComprador').innerHTML = 
                    `<img src="${contratoExistente.assinaturas[comprador.id]}" style="max-height: 60px;">`;
                document.getElementById('dataAssinaturaComprador').textContent = 
                    new Date(contratoExistente.dataAssinatura[comprador.id]).toLocaleDateString('pt-BR');
            }
            if (contratoExistente.assinaturas[vendedor.id]) {
                document.getElementById('assinaturaVendedor').innerHTML = 
                    `<img src="${contratoExistente.assinaturas[vendedor.id]}" style="max-height: 60px;">`;
                document.getElementById('dataAssinaturaVendedor').textContent = 
                    new Date(contratoExistente.dataAssinatura[vendedor.id]).toLocaleDateString('pt-BR');
            }
            
            if (contratoExistente.status === 'assinado') {
                document.getElementById('watermark').style.display = 'none';
                document.getElementById('btnFinalizar').textContent = 'Contrato Assinado';
                document.getElementById('btnFinalizar').disabled = true;
            }
        }
    },

    initSignaturePad() {
        const canvas = document.getElementById('signaturePad');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';

        let isDrawing = false;
        let lastX = 0;
        let lastY = 0;

        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return {
                x: clientX - rect.left,
                y: clientY - rect.top
            };
        };

        const startDrawing = (e) => {
            isDrawing = true;
            const pos = getPos(e);
            lastX = pos.x;
            lastY = pos.y;
        };

        const draw = (e) => {
            if (!isDrawing) return;
            e.preventDefault();
            
            const pos = getPos(e);
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            
            lastX = pos.x;
            lastY = pos.y;
            this.isSigned = true;
        };

        const stopDrawing = () => {
            isDrawing = false;
        };

        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);

        canvas.addEventListener('touchstart', startDrawing);
        canvas.addEventListener('touchmove', draw);
        canvas.addEventListener('touchend', stopDrawing);
    },

    limparAssinatura() {
        const canvas = document.getElementById('signaturePad');
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.isSigned = false;
    },

    salvarAssinatura() {
        if (!this.isSigned) {
            showToast('Por favor, faça sua assinatura', 'error');
            return;
        }

        const canvas = document.getElementById('signaturePad');
        const assinaturaData = canvas.toDataURL('image/png');

        // Salvar contrato
        const contratos = DB.getContratos() || [];
        let contrato = contratos.find(c => c.negociacaoId === this.negociacao.id);

        if (!contrato) {
            contrato = {
                id: 'cont_' + Date.now(),
                negociacaoId: this.negociacao.id,
                compradorId: this.negociacao.compradorId,
                vendedorId: this.negociacao.vendedorId,
                valor: this.negociacao.valorAtual,
                assinaturas: {},
                dataAssinatura: {},
                status: 'pendente',
                createdAt: new Date().toISOString()
            };
            contratos.push(contrato);
        }

        contrato.assinaturas[this.currentUser.id] = assinaturaData;
        contrato.dataAssinatura[this.currentUser.id] = new Date().toISOString();

        // Verificar se ambos assinaram
        if (contrato.assinaturas[this.negociacao.compradorId] && 
            contrato.assinaturas[this.negociacao.vendedorId]) {
            contrato.status = 'assinado';
            contrato.dataFinalizacao = new Date().toISOString();
            
            // Atualizar negociação
            DB.updateNegociacao(this.negociacao.id, {
                etapa: 'pagamento',
                status: 'fechado'
            });

            showToast('Contrato assinado por ambas as partes!', 'success');
        } else {
            showToast('Assinatura registrada! Aguardando outra parte.', 'success');
            
            // Notificar outra parte
            const outroId = this.currentUser.id === this.negociacao.compradorId 
                ? this.negociacao.vendedorId 
                : this.negociacao.compradorId;
            
            DB.createNotificacao({
                userId: outroId,
                tipo: 'assinatura',
                mensagem: `${this.currentUser.nome} assinou o contrato. Sua assinatura é necessária.`,
                icone: 'fa-file-signature',
                link: `contrato.html?negociacao=${this.negociacao.id}`
            });
        }

        localStorage.setItem(DB.KEYS.CONTRATOS, JSON.stringify(contratos));
        this.renderContrato();
    },

    usarAssinaturaSalva() {
        // Em produção, recuperaria do banco
        showToast('Funcionalidade disponível apenas no plano Pro', 'info');
    },

    downloadPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Conteúdo simplificado
        doc.setFontSize(16);
        doc.text('CONTRATO DE COMPRA E VENDA', 105, 20, { align: 'center' });
        
        doc.setFontSize(12);
        doc.text(`Contrato #: ${this.negociacao.id}`, 20, 40);
        doc.text(`Valor: ${this.formatCurrency(this.negociacao.valorAtual)}`, 20, 50);
        doc.text(`Data: ${new Date().toLocaleDateString('pt-BR')}`, 20, 60);
        
        doc.save(`contrato_${this.negociacao.id}.pdf`);
        showToast('PDF gerado com sucesso!', 'success');
    },

    finalizarAssinatura() {
        document.getElementById('signaturePanel').scrollIntoView({ behavior: 'smooth' });
    },

    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },

    formatPrazo(prazo) {
        const map = {
            'imediato': 'Imediato',
            '7dias': '7 dias úteis',
            '15dias': '15 dias úteis',
            '30dias': '30 dias úteis',
            '60dias': '60 dias úteis',
            '90dias': '90 dias',
            'flexivel': 'Flexível'
        };
        return map[prazo] || prazo;
    }
};
// ==========================================
// TRADEFLOW - CORE APPLICATION
// ==========================================

// Utilidades globais
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function showModal(type) {
    const overlay = document.getElementById('modalOverlay');
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(m => m.classList.remove('active'));
    overlay.classList.add('active');
    
    const modalMap = {
        'login': 'modalLogin',
        'cadastro': 'modalCadastro',
        'demanda': 'modalDemanda',
        'proposta': 'modalProposta'
    };
    
    const modalId = modalMap[type];
    if (modalId) {
        document.getElementById(modalId).classList.add('active');
    }
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    const modals = document.querySelectorAll('.modal');
    
    overlay.classList.remove('active');
    modals.forEach(m => m.classList.remove('active'));
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Animações de entrada
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Contadores animados
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        if (!target) return;
        
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target.toLocaleString('pt-BR');
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString('pt-BR');
            }
        }, 30);
    });
}

// Inicialização por página
document.addEventListener('DOMContentLoaded', () => {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    
    // Inicializar DB
    DB.init();
    
    switch(page) {
        case 'index.html':
        case '':
            initAnimations();
            animateCounters();
            break;
            
        case 'dashboard.html':
            Dashboard.init();
            break;
            
        case 'negociacao.html':
            NegociacaoEngine.init();
            break;
            
        case 'contrato.html':
            ContratoSystem.init();
            break;
    }
    
    // Fechar modais com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
});