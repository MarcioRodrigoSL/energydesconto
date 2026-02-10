/**
 * SISTEMA DE RESPOSTAS ROBUSTO PARA GreeMEBot CHATBOT
 * Arquivo: chatbot-responses.js
 * Versão: 3.0 (Ajustei para Licenciado Autorizado)
 * Desenvolvi para: Licenciado Autorizado iGreen Energy ID 109715
 * AVISO: Este sistema é de nossa responsabilidade como licenciado Autorizado e não da iGreen Energy
 */

class IGreenChatbotKnowledge {
    constructor() {
        this.nomeChatbot = "GreeMEBot";
        this.contextoConversa = {
            ultimoTopico: null,
            perguntasFeitas: [],
            nivelInteresse: 'inicial'
        };
        
        // Base de conhecimento completa sobre iGreen Energy
        this.baseConhecimento = this.inicializarBaseConhecimento();
        
        // Sistema de intenções avançado
        this.sistemaIntencoes = this.inicializarSistemaIntencoes();
        
        // Respostas contextuais e personalizadas
        this.respostasContextuais = this.inicializarRespostasContextuais();
    }

    inicializarBaseConhecimento() {
        return {
            // EMPRESA E HISTÓRIA
            empresa: {
                nome: "iGreen Energy",
                fundacao: "Empresa brasileira fundada para democratizar o acesso à energia solar",
                missao: "Tornar a energia limpa acessível a todos os brasileiros através do modelo de geração compartilhada",
                visao: "Ser a maior plataforma de energia solar por assinatura da América Latina",
                valores: ["Sustentabilidade", "Inovação", "Acessibilidade", "Transparência", "Qualidade"],
                sede: "Brasil",
                cobertura: "Atuação em mais de 20 estados brasileiros + Distrito Federal",
                clientes: "Mais de 120 mil clientes atendidos pela plataforma",
                anoFundacao: "Operação comercial iniciada em 2020"
            },

            // MODELO DE NEGÓCIO
            modeloNegocio: {
                tipo: "Energia solar por assinatura (geração compartilhada)",
                funcionamento: [
                    "1. A iGreen constrói e opera grandes fazendas solares",
                    "2. A energia gerada é injetada na rede da distribuidora local",
                    "3. Os clientes recebem créditos de energia em suas contas",
                    "4. Os créditos podem gerar desconto de até 15% na fatura",
                    "5. Cliente paga apenas pela energia consumida com desconto aplicado"
                ],
                vantagens: [
                    "Sem investimento inicial",
                    "Sem instalação de equipamentos",
                    "Sem obras ou reformas",
                    "Potencial de economia de até 15%",
                    "Energia 100% limpa e renovável",
                    "Contrato flexível",
                    "Suporte técnico completo"
                ],
                diferencial: "Primeira e maior plataforma de energia solar por assinatura do Brasil"
            },

            // PROCESSO DE ADESÃO
            adesao: {
                passos: [
                    {
                        passo: 1,
                        titulo: "Simulação e Cadastro",
                        descricao: "Preencha o formulário online com seus dados e da conta de luz",
                        tempo: "5-10 minutos",
                        documentos: ["Dados pessoais", "Informações da conta de luz"]
                    },
                    {
                        passo: 2,
                        titulo: "Análise e Aprovação",
                        descricao: "Nossa equipe analisa seus documentos e aprova seu cadastro",
                        tempo: "Até 10 dias úteis",
                        documentos: ["RG/CNH", "CPF/CNPJ", "Conta de luz recente"]
                    },
                    {
                        passo: 3,
                        titulo: "Homologação na Distribuidora",
                        descricao: "Processamos sua adesão junto à concessionária de energia",
                        tempo: "Até 90 dias corridos",
                        observacao: "Prazo regulatório da ANEEL"
                    },
                    {
                        passo: 4,
                        titulo: "Ativação do Desconto",
                        descricao: "Seu desconto começa a ser aplicado na conta de luz",
                        tempo: "90-180 dias total",
                        observacao: "Depende do ciclo de faturamento da distribuidora"
                    }
                ],
                documentosObrigatorios: [
                    {
                        documento: "RG ou CNH",
                        detalhes: "Frente e verso, válido e legível",
                        quem: "Titular da conta de energia"
                    },
                    {
                        documento: "CPF ou CNPJ",
                        detalhes: "Número completo e válido",
                        quem: "Titular da conta de energia"
                    },
                    {
                        documento: "Conta de Luz",
                        detalhes: "Fatura completa dos últimos 60 dias",
                        quem: "Endereço onde será o desconto",
                        formato: "PDF preferencialmente"
                    }
                ],
                restricoes: [
                    "Titular da conta deve ser maior de 18 anos",
                    "Conta não pode estar em negativação",
                    "Endereço deve ter cobertura da distribuidora atendida",
                    "Consumo mínimo recomendado: 150kWh/mês"
                ]
            },

            // BENEFÍCIOS E ECONOMIA
            beneficios: {
                economia: {
                    percentual: "Potencial de desconto de até 15%",
                    calculo: "Aplicado sobre o consumo em kWh/mês",
                    exemplo: "Conta de R$200 pode ficar por aproximadamente R$170",
                    garantia: "Potencial de economia conforme contrato",
                    variacao: "Pode variar conforme distribuidora e consumo"
                },
                iGreenClub: {
                    nome: "iGreen Club (ou iGreen Connect)",
                    descricao: "Clube de benefícios para clientes da plataforma",
                    acesso: "Gratuito para clientes ativos da iGreen",
                    beneficios: [
                        "Mais de 60.000 estabelecimentos parceiros",
                        "Descontos em produtos e serviços",
                        "Cashback por indicações",
                        "App exclusivo com ofertas personalizadas",
                        "Parcerias com diversas marcas"
                    ],
                    categorias: [
                        "Farmácias e Saúde",
                        "Supermercados",
                        "Varejo e Moda",
                        "Restaurantes e Delivery",
                        "Serviços e Educação",
                        "Entretenimento"
                    ]
                },
                ambientais: [
                    "Redução de emissão de CO₂",
                    "Energia 100% renovável",
                    "Contribuição para a matriz limpa do Brasil",
                    "Preservação de recursos naturais",
                    "Suporte ao desenvolvimento sustentável"
                ]
            },

            // COBERTURA E ATUAÇÃO
            cobertura: {
                estados: [
                    "AC - Acre", "AL - Alagoas", "AP - Amapá", "AM - Amazonas", 
                    "BA - Bahia", "CE - Ceará", "DF - Distrito Federal", 
                    "ES - Espírito Santo", "GO - Goiás", "MA - Maranhão", 
                    "MT - Mato Grosso", "MS - Mato Grosso do Sul", "MG - Minas Gerais", 
                    "PA - Pará", "PB - Paraíba", "PR - Paraná", "PE - Pernambuco", 
                    "PI - Piauí", "RJ - Rio de Janeiro", "RN - Rio Grande do Norte", 
                    "RS - Rio Grande do Sul", "RO - Rondônia", "RR - Roraima", 
                    "SC - Santa Catarina", "SP - São Paulo", "SE - Sergipe", "TO - Tocantins"
                ],
                distribuidoras: [
                    "CEMIG", "Eletropaulo", "Light", "Ampla", "Coelba", "Celpe",
                    "CPFL", "Equatorial", "Neoenergia", "Eletrobras", "Outras distribuidoras"
                ],
                expansao: "Em constante expansão para novos Estados",
                verificacao: "Simulação online confirma cobertura instantaneamente"
            },

            // TECNOLOGIA E INFRAESTRUTURA
            tecnologia: {
                fazendasSolares: {
                    localizacao: "Estrategicamente localizadas em regiões de alta incidência solar",
                    capacidade: "Centenas de MWp instalados",
                    tecnologia: "Painéis fotovoltaicos de última geração",
                    monitoramento: "Monitoramento 24/7 em tempo real",
                    manutencao: "Manutenção preventiva e corretiva contínua"
                },
                rede: {
                    integracao: "Totalmente integrada à rede das distribuidoras",
                    regulamentacao: "Segue todas as normas da ANEEL",
                    seguranca: "Sistemas de proteção e backup",
                    eficiencia: "Alta eficiência na transmissão"
                }
            },

            // PLANOS E VALORES
            planos: {
                tipos: [
                    {
                        nome: "Residencial",
                        ideal: "Casas e apartamentos",
                        consumo: "150 a 1000 kWh/mês",
                        economia: "Potencial de até 15% na conta"
                    },
                    {
                        nome: "Pequeno Porte",
                        ideal: "Comércios e pequenos negócios",
                        consumo: "500 a 2000 kWh/mês",
                        economia: "Potencial de até 15% na conta"
                    },
                    {
                        nome: "Médio Porte",
                        ideal: "Indústrias e empresas médias",
                        consumo: "2000 a 10000 kWh/mês",
                        economia: "Personalizado conforme análise"
                    }
                ],
                custos: {
                    adesao: "Taxa de adesão R$0,00 (gratuita)",
                    instalacao: "R$0,00 (sem instalação)",
                    mensalidade: "Pago apenas pela energia consumida com desconto aplicado",
                    rescisao: "Condições contratuais específicas"
                }
            },

            // SUPORTE E CANAIS - VERSÃO CORRIGIDA E COMPLETA
            suporte: {
                canais: [
                    {
                        canal: "WhatsApp",
                        numero: "(86) 9 99492-6034",
                        horario: "Seg-Sex 8h-18h",
                        tipo: "Suporte alternativo 1",
                        link: "https://wa.me/5586994779989?text=Olá!%20Tenho%20dúvida%20sobre%20iGreen"
                    },
                    {
                        canal: "WhatsApp",
                        numero: "(86) 9 9504-8772",
                        horario: "Seg-Sex 8h-18h",
                        tipo: "Suporte alternativo 2",
                        link: "https://wa.me/5586995048772?text=Olá!%20Tenho%20dúvida%20sobre%20iGreen"
                    },
                    {
                        canal: "Email",
                        contato: "ericojunio2019@outlook.com",
                        tempo: "Resposta em até 24h",
                        tipo: "Suporte formal",
                        link: "mailto:ericojunio2019@outlook.com"
                    },
                    {
                        canal: "Email",
                        contato: "marciolimadaniel@gmail.com",
                        tempo: "Resposta em até 24h",
                        tipo: "Suporte formal",
                        link: "mailto:marciolimadaniel@gmail.com"
                    }
                ],
                tipos: [
                    "Dúvidas sobre cadastro",
                    "Suporte técnico",
                    "Alterações contratuais",
                    "Informações sobre faturas",
                    "Cancelamento"
                ]
            },

            // PRAZOS E PROCESSOS
            prazos: {
                detalhado: {
                    analiseInterna: {
                        fase: "Análise Interna",
                        tempo: "Até 10 dias úteis",
                        oque: "Verificação de documentos e dados",
                        responsavel: "Equipe do licenciado"
                    },
                    homologacao: {
                        fase: "Homologação Distribuidora",
                        tempo: "Até 90 dias corridos",
                        oque: "Processo na concessionária",
                        responsavel: "Distribuidora local"
                    },
                    ativacao: {
                        fase: "Ativação do Benefício",
                        tempo: "90-180 dias total",
                        oque: "Aplicação do desconto na conta",
                        responsavel: "Distribuidora"
                    }
                },
                fatoresInfluenciam: [
                    "Agilidade da distribuidora local",
                    "Qualidade e completeza dos documentos",
                    "Demanda regional",
                    "Ciclo de faturamento"
                ]
            },

            // APP E TECNOLOGIA DIGITAL
            app: {
                nome: "iGreen Connect",
                plataformas: ["Android (Google Play)", "iOS (App Store)"],
                funcionalidades: [
                    "Acompanhamento de economia",
                    "Extrato de créditos",
                    "Notificações importantes",
                    "Suporte direto",
                    "Indicações e cashback",
                    "Ofertas exclusivas do iGreen Club"
                ],
                download: "Gratuito na loja de aplicativos",
                requisitos: "Android 5.0+ / iOS 10.0+"
            },

            // REGULAMENTAÇÃO E SEGURANÇA
            regulamentacao: {
                orgaos: ["ANEEL - Agência Nacional de Energia Elétrica"],
                normas: ["Resolução Normativa 482/2012", "Resolução Normativa 687/2015"],
                seguranca: [
                    "Contrato registrado",
                    "Proteção de dados (LGPD)",
                    "Garantia contratual",
                    "Fiscalização dos órgãos reguladores"
                ]
            }
        };
    }

    inicializarSistemaIntencoes() {
        return {
            // SAUDAÇÕES
            saudacoes: {
                palavras: ['oi', 'olá', 'ola', 'e aí', 'eae', 'bom dia', 'boa tarde', 'boa noite', 'opa', 'salve', 'hello', 'hi'],
                respostas: [
                    `Olá! 😊 Sou o ${this.nomeChatbot}, assistente virtual do Licenciado Autorizado iGreen Energy ID 109715! Como posso ajudar você a conhecer mais sobre energia solar por assinatura?`,
                    `Oi! 👋 Que bom conversar com você! Eu sou ${this.nomeChatbot} e estou aqui para tirar suas dúvidas sobre a plataforma iGreen Energy. O que gostaria de saber?`,
                    `Seja bem-vindo(a)! 🌟 Eu sou o ${this.nomeChatbot} e posso ajudar com informações sobre a iGreen Energy. Por onde vamos começar?`
                ]
            },

            // EMPRESA E SOBRE
            empresa: {
                palavras: ['empresa', 'sobre', 'quem é', 'o que é', 'igreen', 'green energy', 'história', 'fundação', 'missão', 'visão'],
                handler: (contexto) => this.responderSobreEmpresa(contexto)
            },

            // COMO FUNCIONA
            funcionamento: {
                palavras: ['como funciona', 'funciona', 'funcionamento', 'modelo', 'negócio', 'energia solar', 'geração compartilhada'],
                handler: (contexto) => this.responderComoFunciona(contexto)
            },

            // ADESÃO E CADASTRO
            adesao: {
                palavras: ['cadastro', 'cadastrar', 'adesão', 'contratar', 'começar', 'iniciar', 'assinar', 'quero aderir'],
                handler: (contexto) => this.responderAdesao(contexto)
            },

            // DOCUMENTOS
            documentos: {
                palavras: ['documento', 'documentos', 'documentação', 'rg', 'cnh', 'cpf', 'cnpj', 'conta de luz', 'fatura'],
                handler: (contexto) => this.responderDocumentos(contexto)
            },

            // ECONOMIA E BENEFÍCIOS
            economia: {
                palavras: ['economia', 'economizar', 'desconto', 'valor', 'preço', 'quanto economizo', 'benefícios', 'vantagens'],
                handler: (contexto) => this.responderEconomia(contexto)
            },

            // IGREEN CLUB
            igreenClub: {
                palavras: ['igreen club', 'club', 'benefícios', 'clube de vantagens', 'descontos', 'cashback', 'parcerias'],
                handler: (contexto) => this.responderIGreenClub(contexto)
            },

            // COBERTURA E ATUAÇÃO
            cobertura: {
                palavras: ['cobertura', 'atuação', 'onde atende', 'estados', 'região', 'minha cidade', 'atende aqui'],
                handler: (contexto) => this.responderCobertura(contexto)
            },

            // PRAZOS
            prazos: {
                palavras: ['prazo', 'prazos', 'tempo', 'quanto tempo', 'demora', 'quando começa', 'ativação', 'homologação'],
                handler: (contexto) => this.responderPrazos(contexto)
            },

            // PAGAMENTOS E BOLETOS
            pagamentos: {
                palavras: ['pagamento', 'boleto', 'boletos', 'pagar', 'fatura', 'conta', 'pix', 'forma de pagamento'],
                handler: (contexto) => this.responderPagamentos(contexto)
            },

            // APP
            app: {
                palavras: ['app', 'aplicativo', 'aplicação', 'download', 'baixar', 'igreen connect', 'mobile'],
                handler: (contexto) => this.responderApp(contexto)
            },

            // SUPORTE E CONTATO
            suporte: {
                palavras: ['suporte', 'contato', 'ajuda', 'whatsapp', 'telefone', 'falar', 'duvida', 'atendimento', 'licenciado', 'autorizado'],
                handler: (contexto) => this.responderSuporte(contexto)
            },

            // REGRAS E RESTRICÕES
            regras: {
                palavras: ['regra', 'regras', 'restricao', 'restricoes', 'pode', 'não pode', 'requisitos', 'condições'],
                handler: (contexto) => this.responderRegras(contexto)
            },

            // TECNOLOGIA
            tecnologia: {
                palavras: ['tecnologia', 'fazenda solar', 'painel', 'placa', 'infraestrutura', 'equipamentos'],
                handler: (contexto) => this.responderTecnologia(contexto)
            },

            // CANCELAMENTO
            cancelamento: {
                palavras: ['cancelar', 'cancelamento', 'rescindir', 'sair', 'encerrar'],
                handler: (contexto) => this.responderCancelamento(contexto)
            },

            // AGRADECIMENTOS
            agradecimento: {
                palavras: ['obrigado', 'obrigada', 'muito obrigado', 'obg', 'valeu', 'vlw', 'agradecido', 'grato', 'ok', 'não'],
                respostas: [
                    `😊 Fico feliz em ajudar! Se tiver mais alguma dúvida sobre a iGreen Energy, pode perguntar! Quer saber sobre algum outro benefício?`,
                    `🙏 Obrigado a você! Estou aqui para ajudar com informações sobre energia solar por assinatura. Mais alguma pergunta?`,
                    `💚 Sua satisfação é importante! Tem mais algum tópico que gostaria de conhecer sobre a iGreen?`
                ]
            },

            // DESPEDIDA
            despedida: {
                palavras: ['tchau', 'adeus', 'até logo', 'até mais', 'falou'],
                respostas: [
                    `👋 Foi um prazer ajudar! Se precisar, estou sempre por aqui. Lembre-se: com a iGreen, você potencializa economia e ajuda o planeta!`,
                    `Até logo! 🌞 Espero que aproveite os benefícios da energia solar por assinatura. Volte sempre!`,
                    `Falou! 💚 Qualquer dúvida sobre a iGreen Energy, sabe onde me encontrar. Tenha um ótimo dia!`
                ]
            }
        };
    }

    // MÉTODOS DE RESPOSTA ESPECÍFICOS
    responderSobreEmpresa(contexto) {
        const { empresa } = this.baseConhecimento;
        return `
🏢 **SOBRE A IGREEN ENERGY**

 ${empresa.missao}

**Informações Principais:**
• 📅 Fundação: ${empresa.anoFundacao}
• 🌍 Cobertura: ${empresa.cobertura}
• 👥 Clientes: ${empresa.clientes}
• 🎯 Missão: ${empresa.missao}

**Nossos Valores:**
 ${empresa.valores.map(v => `• ${v}`).join('\n')}

**O que nos torna únicos:**
 ${empresa.diferencial}

*Este é um site de Licenciado Autorizado iGreen Energy ID 109715. As informações aqui apresentadas são de responsabilidade do licenciado.*

Quer saber como nosso modelo pode beneficiar você? Posso explicar detalhadamente como funciona!`;
    }

    responderComoFunciona(contexto) {
        const { modeloNegocio } = this.baseConhecimento;
        return `
⚡ **COMO FUNCIONA A ENERGIA SOLAR POR ASSINATURA**

 ${modeloNegocio.descricao}

**Nosso Processo:**
 ${modeloNegocio.funcionamento.map(p => ` ${p}`).join('\n')}

**Vantagens Exclusivas:**
 ${modeloNegocio.vantagens.map(v => `✅ ${v}`).join('\n')}

**Diferencial iGreen:**
🌟 ${modeloNegocio.diferencial}

*Este é um site de Licenciado Autorizado iGreen Energy ID 109715. Os benefícios e condições estão sujeitos à análise e aprovação da iGreen Energy.*

Quer simular sua economia potencial?`;
    }

    responderAdesao(contexto) {
        const { adesao } = this.baseConhecimento;
        return `
📋 **PROCESSO DE ADESÃO - PASSO A PASSO**

 ${adesao.passos.map(p => `
**${p.passo}. ${p.titulo}** (${p.tempo})
 ${p.descricao}
 ${p.observacao ? `⚠️ ${p.observacao}` : ''}
`).join('\n')}

**Link para começar agora:**
👉 [CADASTRO ONLINE](https://digital.igreenenergy.com.br/?id=109715&sendcontract=true)

**Dica GreeMEBot:** Tenha seus documentos em mãos para acelerar o processo!

*A adesão está sujeita à análise e aprovação da iGreen Energy. Este site é operado por Licenciado Autorizado ID 109715.*

Precisa de ajuda com alguma etapa específica?`;
    }

    responderDocumentos(contexto) {
        const { adesao } = this.baseConhecimento;
        return `
📄 **DOCUMENTOS NECESSÁRIOS PARA ADESÃO**

**Documentos Obrigatórios:**
 ${adesao.documentosObrigatorios.map(d => `
• **${d.documento}**
  - Detalhes: ${d.detalhes}
  - Quem: ${d.quem}
  ${d.formato ? `- Formato: ${d.formato}` : ''}
`).join('\n')}

**Requisitos Importantes:**
 ${adesao.restricoes.map(r => `⚠️ ${r}`).join('\n')}

**Dicas Práticas:**
• Tire fotos claras e bem iluminadas
• Prefira PDF para a conta de luz
• Verifique se todos os dados estão legíveis
• O titular deve ser maior de 18 anos

*A aprovação do cadastro depende da análise da iGreen Energy e está sujeita às condições contratuais. Este site é operado por Licenciado Autorizado ID 109715.*

Tem alguma dúvida sobre algum documento específico?`;
    }

    responderEconomia(contexto) {
        const { beneficios } = this.baseConhecimento;
        return `
💰 **ECONOMIA E BENEFÍCIOS IGREEN**

**Potencial de Economia Financeira:**
• Potencial de desconto de **até 15%** na conta de luz
• Cálculo: ${beneficios.economia.calculo}
• Exemplo prático: ${beneficios.economia.exemplo}
• ${beneficios.economia.garantia}

**Benefícios Ambientais:**
 ${beneficios.ambientais.map(b => `🌱 ${b}`).join('\n')}

**Vantagens Adicionais:**
 ${beneficios.iGreenClub.beneficios.slice(0, 3).map(b => `💎 ${b}`).join('\n')}
• E muito mais com o iGreen Club!

*Os valores de economia são estimativas e podem variar conforme consumo, distribuidora e condições contratuais. A aprovação final está sujeita à análise da iGreen Energy. Este site é operado por Licenciado Autorizado ID 109715.*

Quer simular sua economia?`;
    }

    responderIGreenClub(contexto) {
        const { beneficios } = this.baseConhecimento;
        return `
💎 **IGREEN CLUB - MAIS ECONOMIA NO DIA A DIA**

 ${beneficios.iGreenClub.descricao}

**Benefícios Exclusivos:**
 ${beneficios.iGreenClub.beneficios.map(b => `✨ ${b}`).join('\n')}

**Categorias de Parcerias:**
 ${beneficios.iGreenClub.categorias.map(c => `🛍️ ${c}`).join('\n')}

**Como Funciona:**
1. Acesso para clientes ativos da iGreen
2. Baixe o app iGreen Connect
3. Apresente o cupom nos parceiros
4. Economize em compras do dia a dia

**Exemplos de Economia:**
• Descontos em farmácias
• Economia em supermercados
• Vantagens em restaurantes
• Cashback em indicações!

*O acesso ao iGreen Club está sujeito às condições da iGreen Energy e à aprovação do cadastro. Este site é operado por Licenciado Autorizado ID 109715.*

Quer saber quais estabelecimentos parceiros estão na sua cidade?`;
    }

    responderCobertura(contexto) {
        const { cobertura } = this.baseConhecimento;
        return `
🗺️ **COBERTURA IGREEN ENERGY**

**Estados Atendidos:**
 ${cobertura.estados.slice(0, 13).join(' • ')}
 ${cobertura.estados.slice(13).join(' • ')}

**Total: 26 estados + Distrito Federal!**

**Principais Distribuidoras Parceiras:**
 ${cobertura.distribuidoras.slice(0, 5).map(d => `⚡ ${d}`).join('\n')}

**Como Verificar:**
 ${cobertura.verificacao}

**Expansão Contínua:**
 ${cobertura.expansao}

**Para confirmar cobertura na sua cidade:**
👉 [VERIFICAR AGORA](https://digital.igreenenergy.com.br/?id=109715&sendcontract=true)

*A disponibilidade do serviço está sujeita à verificação e aprovação da iGreen Energy. Este site é operado por Licenciado Autorizado ID 109715.*

Quer verificar sua região agora mesmo?`;
    }

    responderPrazos(contexto) {
        const { prazos } = this.baseConhecimento;
        return `
⏱️ **PRAZOS DO PROCESSO DE ADESÃO**

**Cronograma Detalhado:**

**📋 Fase 1: Análise Interna**
• Tempo: ${prazos.detalhado.analiseInterna.tempo}
• O que acontece: ${prazos.detalhado.analiseInterna.oque}
• Responsável: ${prazos.detalhado.analiseInterna.responsavel}

**⚡ Fase 2: Homologação Distribuidora**
• Tempo: ${prazos.detalhado.homologacao.tempo}
• O que acontece: ${prazos.detalhado.homologacao.oque}
• Responsável: ${prazos.detalhado.homologacao.responsavel}

**💰 Fase 3: Ativação do Benefício**
• Tempo: ${prazos.detalhado.ativacao.tempo}
• O que acontece: ${prazos.detalhado.ativacao.oque}
• Responsável: ${prazos.detalhado.ativacao.responsavel}

**Fatores que Influenciam:**
 ${prazos.fatoresInfluenciam.map(f => `• ${f}`).join('\n')}

**Dica GreeMEBot:**
🔥 Documentos completos e corretos podem acelerar o processo!

*Os prazos são estimativas e podem variar conforme a distribuidora local e outras condições. Este site é operado por Licenciado Autorizado ID 109715.*

Quer acompanhar seu processo? Posso explicar como!`;
    }

    responderPagamentos(contexto) {
        return `
💳 **PAGAMENTOS E FATURAS**

**Como Funciona o Pagamento:**

1️⃣ **Conta de Luz Distribuidora**
• Continua recebendo normalmente
• Pode vir com o desconto aplicado
• Pague como sempre pagava

2️⃣ **Boleto iGreen Energy**
• Recebe via WhatsApp
• Valor já com desconto aplicado
• Pode pagar por PIX ou boleto

**Formas de Pagamento:**
• 💳 PIX (imediato)
• 📄 Boleto bancário
• 🏦 Débito automático (opcional)

**Vencimento:**
• Mesma data da sua conta de luz
• Aviso antecipado por WhatsApp
• Flexibilidade de pagamento

**Dúvidas Comuns:**
• Não altera vencimento original
• Desconto conforme contrato
• Suporte para questões de pagamento

*As condições de pagamento estão sujeitas ao contrato com a iGreen Energy. Este site é operado por Licenciado Autorizado ID 109715.*

Tem alguma dúvida sobre o pagamento?`;
    }

    responderApp(contexto) {
        const { app } = this.baseConhecimento;
        return `
📱 **APP IGREEN CONNECT**

**Disponível para:**
 ${app.plataformas.map(p => `• ${p}`).join('\n')}

**Funcionalidades Principais:**
 ${app.funcionalidades.map(f => `✨ ${f}`).join('\n')}

**Como Baixar:**
1. Acesse sua loja de aplicativos
2. Busque por "iGreen Connect"
3. Baixe gratuitamente
4. Faça login com seus dados

**Requisitos Mínimos:**
 ${app.requisitos}

**Benefícios do App:**
• 📊 Acompanhamento em tempo real
• 💰 Visualização da economia
• 🔔 Notificações importantes
• 🎁 Ofertas exclusivas do Club
• 📞 Suporte direto

**Dica GreeMEBot:**
Com o app, você controla tudo na palma da mão!

*O aplicativo iGreen Connect é fornecido pela iGreen Energy e está sujeito a termos e condições de uso. Este site é operado por Licenciado Autorizado ID 109715.*

Quer saber como fazer o download?`;
    }

    responderSuporte(contexto) {
        const { suporte } = this.baseConhecimento;
        return `
🤝 **SUPORTE - FALE CONOSCO AGORA!**

**Licenciado Autorizado iGreen Energy ID 109715:**

 ${suporte.canais.map(c => {
    if (c.canal === "WhatsApp") {
        return `
**${c.canal} - ${c.tipo}**
• 📞 [${c.numero}](${c.link}) (clique para conversar)
• 🕒 ${c.horario}
• 💬 Atendimento durante horário comercial`;
    } else if (c.canal === "Email") {
        return `
**${c.canal} - ${c.tipo}**
• 📧 [${c.contato}](${c.link}) (clique para enviar email)
• 🕒 ${c.tempo}
• 📋 Para assuntos formais e documentação`;
    }
    return '';
}).join('\n\n')}

**Tipos de Suporte Oferecidos:**
 ${suporte.tipos.map(t => `• ${t}`).join('\n')}

**⚡ ATENDIMENTO:**
• 📱 WhatsApp: Resposta durante horário comercial
• 📧 Email: Resposta em até 24 horas
• 🆘 Emergências: Prioridade máxima

**🎯 DICAS PARA ATENDIMENTO ÁGIL:**
• Tenha seu CPF/CNPJ em mãos
• Informe que é cliente do Licenciado ID 109715
• Descreva sua dúvida detalhadamente
• Anexe documentos se necessário

**📅 HORÁRIO DE ATENDIMENTO:**
🌟 Segunda a Sexta: 8h às 18h
🌟 Sábados: 9h às 12h (apenas emergências)

**🚀 PRECISA FALAR AGORA?**
Clique nos números de WhatsApp acima para conversar com nosso licenciado autorizado!

*Este é um site de Licenciado Autorizado iGreen Energy ID 109715. As informações e suporte aqui prestados são de responsabilidade do licenciado.*

Como posso ajudar você com mais alguma informação?`;
    }

    responderRegras(contexto) {
        const { adesao } = this.baseConhecimento;
        return `
📋 **REGRAS E REQUISITOS**

**Para se Cadastrar:**
 ${adesao.restricoes.map(r => `⚠️ ${r}`).join('\n')}

**Regras Contratuais:**
• Contrato digital e seguro
• Condições específicas de cancelamento
• Processo de cancelamento simplificado
• Proteção de dados (LGPD)

**Não Pode:**
• Conta em nome de menor de 18 anos
• Endereço sem cobertura da distribuidora
• Conta com débitos pendentes
• Consumo inferior a 150kWh/mês

**Pode (e Recomendado):**
• Imóveis alugados (com autorização)
• Vários imóveis mesmo titular
• Pessoa física ou jurídica
• Mudar de endereço (aviso prévio)

**Documentação Essencial:**
• Titular maior e capaz
• Documentos válidos e legíveis
• Conta de luz em dia
• Dados atualizados

*As condições contratuais estão sujeitas à aprovação da iGreen Energy. Este site é operado por Licenciado Autorizado ID 109715.*

Tem alguma situação específica que quer verificar?`;
    }

    responderTecnologia(contexto) {
        const { tecnologia } = this.baseConhecimento;
        return `
🔬 **TECNOLOGIA E INFRAESTRUTURA**

**Nossas Fazendas Solares:**
 ${tecnologia.fazendasSolares.localizacao}
• Capacidade instalada: ${tecnologia.fazendasSolares.capacidade}
• Tecnologia: ${tecnologia.fazendasSolares.tecnologia}
• Monitoramento: ${tecnologia.fazendasSolares.monitoramento}

**Sistema de Rede:**
 ${tecnologia.rede.integracao}
• Regulamentação: ${tecnologia.rede.regulamentacao}
• Segurança: ${tecnologia.rede.seguranca}
• Eficiência: ${tecnologia.rede.eficiencia}

**Inovações Tecnológicas:**
• IA para otimização da geração
• IoT para monitoramento em tempo real
• Blockchain para rastreabilidade
• Machine Learning para previsão

**Sustentabilidade:**
• Zero emissões operacionais
• Mínimo impacto ambiental
• Reciclagem de componentes
• Compensação de carbono

**Curiosidade:**
Uma única fazenda iGreen pode abastecer mais de 10.000 residências!

*As informações técnicas são fornecidas pela iGreen Energy. Este site é operado por Licenciado Autorizado ID 109715.*

Quer saber mais sobre nossa tecnologia?`;
    }

    responderCancelamento(contexto) {
        return `
❌ **CANCELAMENTO DE CONTRATO**

**Regras de Cancelamento:**
• **Condições específicas** conforme contrato
• **Processo:** Simplificado e rápido
• **Procedimento:** Através de contato com suporte

**Como Proceder:**
1️⃣ Entre em contato pelo WhatsApp
2️⃣ Informe motivo do cancelamento
3️⃣ Aguarde confirmação (até 48h)
4️⃣ Receba confirmação por email

**O que Acontece Após:**
• Desconto removido próxima fatura
• Retorna para tarifa normal da distribuidora
• Perde acesso ao iGreen Club
• Conforme condições contratuais

**Antes de Cancelar:**
• Conversamos sobre seu problema?
• Temos soluções para sua situação?
• Quer experimentar outro plano?

**Alternativas:**
• Suspensão temporária
• Mudança de plano
• Transferência para outro endereço

*As condições de cancelamento estão definidas no contrato com a iGreen Energy. Este site é operado por Licenciado Autorizado ID 109715.*

Tem certeza que deseja cancelar? Podemos ajudar!`;
    }

    inicializarRespostasContextuais() {
        return {
            // Respostas baseadas no contexto da conversa
            contextualizar: (topico, contexto) => {
                // Lógica para personalizar respostas baseada no histórico
                return this.gerarRespostaPersonalizada(topico, contexto);
            }
        };
    }

    // PROCESSADOR PRINCIPAL DE MENSAGENS
    processarMensagem(mensagemUsuario) {
        const texto = mensagemUsuario.toLowerCase().trim();
        
        // Atualizar contexto
        this.contextoConversa.perguntasFeitas.push(mensagemUsuario);
        
        // Detectar intenção
        const intencao = this.detectarIntencao(texto);
        
        // Gerar resposta baseada na intenção
        if (intencao && intencao.handler) {
            const resposta = intencao.handler(this.contextoConversa);
            this.contextoConversa.ultimoTopico = intencao;
            return resposta;
        } else if (intencao && intencao.respostas) {
            return intencao.respostas[Math.floor(Math.random() * intencao.respostas.length)];
        }
        
        // Fallback inteligente
        return this.gerarFallback(texto);
    }

    detectarIntencao(texto) {
        for (const [chave, intencao] of Object.entries(this.sistemaIntencoes)) {
            if (intencao.palavras.some(palavra => texto.includes(palavra))) {
                return intencao;
            }
        }
        return null;
    }

    gerarFallback(texto) {
        const sugestoes = [
            "cadastro", "documentos", "economia", "cobertura", 
            "prazos", "iGreen Club", "funcionamento", "suporte"
        ];
        
        return `
🤔 **NÃO ENTENDI PERFEITAMENTE**

Mas posso ajudar com estes tópicos:

 ${sugestoes.map(s => `• "${s}"`).join('\n')}

**Exemplos do que pode perguntar:**
• "Como funciona a iGreen?"
• "Quais documentos preciso?"
• "Quanto posso economizar?"
• "Atende na minha cidade?"
• "Quanto tempo demora?"

**Ou descreva sua dúvida com outras palavras!** 😊

*Este é um site de Licenciado Autorizado iGreen Energy ID 109715.*

Estou aqui para ajudar com informações sobre energia solar por assinatura!`;
    }
}

// Exportar para uso no HTML
window.IGreenChatbotKnowledge = IGreenChatbotKnowledge;