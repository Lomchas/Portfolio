/**
 * Dicionário português (BR).
 */
export default {
  nav: {
    home: "Início",
    about: "Sobre mim",
    cv: "CV",
    portfolio: "Portfólio",
    ai: "Serviços",
    contact: "Contato",
  },
  home: {
    hi: "👋 Olá, eu sou",
    viewWork: "Ver meu trabalho 🚀",
    getInTouch: "Entre em contato",
    skillsArea: "Skills de {area}",
    abilities: {
      eyebrow: "— Habilidades fullstack",
      title: "Não só conheço ferramentas: as domino em contexto real",
      lead: "As tecnologias acima são minha caixa de ferramentas, mas isto é o que realmente faço com elas: habilidades comprovadas resolvendo problemas em um ambiente industrial exigente.",
      items: {
        problems: { t: "Resolução de problemas", x: "Diagnostico processos reais, identifico o gargalo e construo a solução técnica que o elimina, com mentalidade analítica e prática." },
        industrial: { t: "Experiência industrial", x: "Desenvolvimento em manufatura automotiva (Renault Sofasa): processos com padrões rigorosos de qualidade, rastreabilidade e tempo real de produção." },
        apis: { t: "Integração de sistemas", x: "Conecto apps, APIs, bancos de dados e ferramentas existentes (Excel, Gmail, ERP) para que a informação flua sem trabalho manual entre sistemas." },
        ai: { t: "IA aplicada", x: "LLMs em produção: engenharia de prompts, automações inteligentes e assistentes que economizam horas de trabalho toda semana, não demos vazios." },
        architecture: { t: "Desenho de soluções", x: "Penso de frontend a backend: arquiteturas simples e mantíveis que crescem com o negócio em vez de complicá-lo." },
        delivery: { t: "Entrega ponta a ponta", x: "Da análise ao deploy e treinamento: não só escrevo código, entrego soluções funcionando nas mãos de quem vai usá-las." },
      },
    },
  },
  levels: {
    expert: "Especialista",
    advanced: "Avançado",
    proficient: "Proficiente",
    intermediate: "Intermediário",
    familiar: "Básico",
  },
  about: {
    eyebrow: "— Sobre mim",
    whoAmI: "Quem sou eu? 🙋‍♂️",
    description:
      "Desenvolvedor fullstack com experiência real em manufatura automotiva (Renault Sofasa): automatizo processos industriais e administrativos com IA e integrações que hoje economizam horas de trabalho toda semana. Frontend, backend e IA em produção. Se a sua empresa precisa otimizar processos, eu sei como construir.",
    hireMe: "Me contrate! 🚀",
    checkCv: "Confira meu CV 📄",
    skillsCount: "{n} skills",
    areas: {
      frontend: "Frontend",
      backend: "Backend",
      plus: "Plus",
    },
  },
  projects: {
    connectedGuideTitle: "Casos conectados",
    connectedGuideVersion: "Guia V6 · disponível com a publicação da suíte",
    connectedGuideDescription: "Três percursos com dados fictícios: recebimento e reposição, revisão de cobranças e planejamento de despacho. Guia em espanhol.",
    connectedGuideAction: "Abrir guia V6",
    all: "Todos",
    filterLabel: "Filtrar por área",
    search: "Buscar por tecnologia ou nome",
    searchHint: "Ex. Vue, REST, Campo",
    clear: "Limpar filtros",
    results: "{count} projetos encontrados",
    empty: "Nenhum projeto corresponde aos filtros.",
    screenshot: "captura do aplicativo",
    workflow: "Fluxo de teste",
    evidence: "Resultado verificável",
    limits: "Limites do piloto",
    caseGuide: "Guia do caso",
    detailsLink: "Ficha individual",
    catalogNote: "Oito ferramentas demonstráveis com exemplos fictícios e importação de arquivos próprios. Não são implantações empresariais nem exigem contas pagas.",
    norteEvidence: "O plano mostra unidades cobertas, faltas e margem recuperável estimada; confirma e exporta transferências.",
    norteLimit: "Demanda de um dia e custo unitário; estoque local, não ERP.",
    orbitaEvidence: "O cronograma recalcula datas, caminho crítico, folgas e conflitos; exporta CSV e JSON.",
    orbitaLimit: "Calendário sem feriados; o responsável resolve os conflitos.",
    reconixEvidence: "O relatório distingue conciliações automáticas, ambiguidades e pendências, com justificativas nas decisões manuais.",
    reconixLimit: "Não contabiliza pagamentos nem escreve no Siigo; casos ambíguos exigem revisão humana.",
    rutaEvidence: "A folha de despacho mostra sequência, distância e horários estimados. A matriz pode ser direcional.",
    rutaLimit: "Sem matriz usa distância em linha reta; não calcula trânsito nem navegação GPS.",
    campoEvidence: "Salva evidências locais, exporta pendências identificadas para Guardia e verifica correções.",
    campoLimit: "PWA local por navegador/dispositivo; o CSV de Guardia exclui fotos e informações pessoais.",
    conteoEvidence: "Fecha a sessão e exporta diferenças e recontagens; aceita entrada por teclado.",
    conteoLimit: "PWA local; câmera depende de permissões e BarcodeDetector.",
    guardiaEvidence: "O relatório agrupa atrasos por equipe e exporta a fila com responsáveis.",
    guardiaLimit: "Sem sincronização ou mensagens automáticas; exige revisão e decisões humanas.",
    abastoEvidence: "Gera propostas por fornecedor e cobertura; bloqueia exportação acima do orçamento.",
    abastoLimit: "Previsão ponderada simples; pressupõe chegada do estoque em trânsito e exclui fretes e impostos extras.",
    gallery: "Projetos selecionados",
    automation: "Automação",
    launch: "Abrir aplicativo",
    quickTest: "Teste com o exemplo",
    guide: "Guia dos oito casos (espanhol)",
    norte: "Uma cafeteria tem estoque sobrando em uma loja e faltas nas outras duas. Norte avalia margem, custo de transporte e capacidade.",
    norteTry: "Reduza a capacidade de 65 para 40 unidades. Compare a margem e as faltas antes de confirmar.",
    orbita: "A abertura de uma loja depende de duas instalações atribuídas à mesma pessoa. Órbita sinaliza conflitos e tarefas críticas.",
    orbitaTry: "Atribua a instalação da rede a outra pessoa disponível. Os dois avisos de conflito devem desaparecer.",
    reconix: "Um pagamento de 450.000 COP aparece duas vezes no livro. Reconix cruza os CSV e exige justificativa para a escolha do lançamento.",
    reconixTry: "Revise B02, selecione L02 e registre o comprovante. L03 fica pendente.",
    ruta: "Um motorista precisa visitar clientes e voltar ao depósito. Ruta organiza as paradas com distâncias rodoviárias informadas ou em linha reta.",
    rutaTry: "Desmarque o retorno à base, recalcule e compare a distância e o horário final.",
    campo: "Três pacotes chegam com o lacre rompido. O inspetor pode salvar fotos offline, atribuir a correção e verificar a troca.",
    campoTry: "Registre o problema no lacre, atribua a ação e exporte as pendências para Guardia.",
    conteo: "O auditor conta mercadorias sem ver o saldo previsto. Conteo revela diferenças para recontagem e salva o fechamento offline.",
    conteoTry: "Registre 15, 12 e 24 unidades na ordem do exemplo. Faltará uma unidade na primeira referência.",
    guardia: "Na troca de turno, a equipe precisa saber quais chamados venceram e quem vai atendê-los. Guardia remove duplicatas e organiza filas por equipe.",
    guardiaTry: "Filtre os vencidos, atribua um responsável e exporte a fila. Também é possível importar o arquivo do Campo.",
    abasto: "Uma reposição excede o orçamento. Abasto usa as vendas da semana e o estoque em trânsito para sugerir pacotes por fornecedor.",
    abastoTry: "O exemplo supera o limite em 147.000 COP. Priorize pela cobertura e confira os itens abaixo da meta.",
    title: "Portfólio",
    frontend: "Frontend",
    backend: "Backend",
    mobile: "Mobile",
    openRepo: "Abrir repositório! 💻",
    tryApp: "Testar o app! 📲",
    openDeploy: "Abrir demo! 🚀",
title: "Isto é automatizar: veja o robô trabalhar",
    lead: "À esquerda, o caos do trabalho manual. À direita, sua operação em ordem. O braço pega cada processo e o coloca no lugar, sem cansar e sem erros. É assim que a automação trabalha por você.",
    manual: "Manual (hoje)",
    auto: "Automatizado",
    counter: "{done} de {total} processos no lugar",
    restart: "Reiniciar demo",
    caption: "Um único pagamento, e o fluxo trabalha por você 24/7.",
    items: {
      c1: "Relatórios",
      c2: "Notas fiscais",
      c3: "E-mails",
      c4: "Solicitações",
      c5: "Pedidos",
      c6: "Contratos"
    },
  },
  ai: {
    eyebrow: "— Automação & IA para empresas",
    title: "Sua empresa, no piloto automático",
    subtitle: "Ajudo micro e pequenas empresas a automatizar fluxos de trabalho e integrar ferramentas de IA: menos tarefas repetitivas, menos erros e mais tempo para o que realmente faz seu negócio crescer.",
    badges: {
      workflows: "⚙️ Automação de fluxos",
      ai: "🤖 Integração de IA",
      apis: "🔌 Conexão de ferramentas",
      data: "📊 Relatórios automáticos"
    },
    pillarsTitle: "Todo processo da sua empresa pode ser melhor",
    pillars: {
      automate: {
        t: "Automatizar",
        x: "Transforme tarefas manuais e repetitivas em fluxos automáticos que trabalham por você 24/7, sem erros."
      },
      speed: {
        t: "Agilizar",
        x: "Reduza horas de trabalho a minutos: cotações, relatórios, e-mails e documentos gerados na hora."
      },
      optimize: {
        t: "Otimizar",
        x: "Detecte gargalos e elimine etapas desnecessárias com dados reais dos seus próprios processos."
      },
      maximize: {
        t: "Maximizar",
        x: "Aumente a produção e a capacidade do seu time sem contratar mais gente: faça mais com o que já tem."
      }
    },
    servicesTitle: "O que eu posso automatizar para você",
    services: {
      s1: {
        t: "Fluxos de trabalho",
        x: "Aprovações, solicitações internas, pedidos e tarefas recorrentes transformados em processos automáticos de ponta a ponta."
      },
      s2: {
        t: "Atendimento com IA",
        x: "Chatbots e assistentes que respondem seus clientes, agendam reuniões e encaminham casos complexos ao seu time."
      },
      s3: {
        t: "Relatórios automáticos",
        x: "Relatórios e dashboards gerados sozinhos a partir das suas planilhas ou sistemas, prontos toda manhã."
      },
      s4: {
        t: "Integração de ferramentas",
        x: "Conecto WhatsApp, Gmail, Excel, seu ERP ou CRM via APIs e webhooks para que seus sistemas conversem entre si."
      },
      s5: {
        t: "Documentos e conteúdo",
        x: "Geração assistida por IA de cotações, propostas, e-mails e material comercial com a identidade da sua marca."
      },
      s6: {
        t: "Extração de dados",
        x: "Leitura automática de notas fiscais, pedidos e formulários: os dados chegam ao seu sistema sem digitação manual."
      }
    },
    casesTitle: "Casos de sucesso",
    casesNote: "Casos de amostra — métricas reais de clientes em breve.",
    cases: {
      c1: {
        tag: "🏭 Manufatura",
        title: "Automação documental",
        text: "Digitalização e gestão documental de solicitações internas combinando IA com scripts e integrações.",
        result: "⏱️ -12 h/semana de trabalho manual"
      },
      c2: {
        tag: "🛠️ Operações",
        title: "Relatórios de produção",
        text: "Planejamento e monitoramento assistidos por IA para identificar gargalos na fábrica.",
        result: "📈 +18% de rendimento na linha"
      },
      c3: {
        tag: "💼 Administrativo",
        title: "Solicitações com IA",
        text: "Fluxo automático de solicitações e e-mails internos com classificação e resposta assistida por IA.",
        result: "✉️ Resposta 5× mais rápida"
      }
    },
    processTitle: "Como trabalhamos?",
    process: {
      step1: {
        t: "1. Diagnóstico",
        x: "Conversamos sobre seus processos e detectamos juntos onde está o maior desperdício de tempo."
      },
      step2: {
        t: "2. Proposta",
        x: "Você recebe uma proposta clara: o que será automatizado, com quais ferramentas, quanto custa e quanto economiza."
      },
      step3: {
        t: "3. Implementação",
        x: "Desenvolvo e integro a solução nas suas ferramentas atuais, com treinamento para o seu time."
      },
      step4: {
        t: "4. Suporte",
        x: "Acompanhamento e ajustes após a entrega: a solução evolui com o seu negócio."
      }
    },
    plansTitle: "Planos para cada tamanho de empresa",
    plansNote: "Preços de referência — a cotação final depende do escopo.",
    plans: {
      p1: {
        name: "Starter",
        price: "A partir de $300 USD",
        desc: "Para dar o primeiro passo.",
        f1: "✓ 1 fluxo automatizado",
        f2: "✓ Integração de 2 ferramentas",
        f3: "✓ Treinamento básico",
        f4: "✓ 2 semanas de suporte",
        cta: "Cotar"
      },
      p2: {
        name: "Growth",
        price: "A partir de $800 USD",
        desc: "O favorito das PMEs.",
        f1: "✓ Até 3 fluxos automatizados",
        f2: "✓ Assistente ou chatbot com IA",
        f3: "✓ Relatórios automáticos",
        f4: "✓ 1 mês de suporte",
        cta: "Cotar",
        featured: "⭐ Mais popular"
      },
      p3: {
        name: "Sob medida",
        price: "Cotação",
        desc: "Para necessidades específicas.",
        f1: "✓ Escopo ilimitado",
        f2: "✓ Integrações complexas (ERP/CRM)",
        f3: "✓ Agentes de IA personalizados",
        f4: "✓ Suporte e evolução contínuos",
        cta: "Conversar"
      }
    },
    ctaTitle: "Peça sua cotação grátis",
    ctaText: "Conte qual processo está roubando mais tempo e eu envio uma proposta com economia estimada em menos de 24 horas.",
    ctaButton: "✉️ Enviar minha cotação",
    ctaMailSubject: "Cotação de automação / IA",
    ctaMailBody: "Olá Daniel, quero cotar um projeto de automação. Minha empresa é: [nome]. O processo que quero automatizar é: [descrever].",
    expBadge: "✅ Experiência comprovada · Renault Sofasa Colômbia",
  examples: {
    title: "Sabia que isto pode ser automático?",
    lead: "Estes são processos que quase toda empresa ainda faz à mão hoje. Clique no seu e veja como ficaria automatizado.",
    beforeLabel: "Hoje (manual)",
    afterLabel: "Automatizado",
    saveLabel: "Economia estimada",
    quoteBtn: "🚀 Automatizar este processo",
    mailSubject: "Cotação: {name}",
    mailBody: "Olá Daniel, vi no seu portfólio o exemplo de \"{name}\" e esse processo é exatamente o que minha empresa faz hoje. Quero receber uma proposta para automatizá-lo.",
    items: {
      reports: {
        t: "Relatórios e consolidações",
        manual: "Toda semana alguém copia, cola e cruza dados de várias planilhas para montar o relatório gerencial. Horas de trabalho, erros típicos e entregas atrasadas.",
        auto: "O relatório se monta sozinho a partir das suas fontes e chega toda manhã no e-mail do time: pronto, sem erros e sem depender de alguém.",
        save: "6-10 h/semana"
      },
      invoices: {
        t: "Notas fiscais e pedidos",
        manual: "Os dados de notas e pedidos são digitados à mão no sistema. É lento, e os erros de digitação custam caro depois.",
        auto: "Leitura automática de notas e pedidos com IA: dados validados direto no sistema, sem digitação manual.",
        save: "-90% erros de digitação"
      },
      emails: {
        t: "E-mails e solicitações internas",
        manual: "As solicitações chegam por e-mail, se perdem, se esquecem ou ficam dias na caixa errada. Ninguém sabe quem responde.",
        auto: "Fluxo automático: a IA classifica cada solicitação, envia ao responsável certo e gera resposta imediata, com rastreabilidade completa.",
        save: "Resposta em minutos, não dias"
      },
      support: {
        t: "Atendimento ao cliente",
        manual: "WhatsApp e redes sobrecarregados: os clientes esperam horas, vendas se perdem e seu time não dá conta.",
        auto: "Assistente com IA que responde 24/7, agenda reuniões e encaminha sozinho os casos complexos ao seu time.",
        save: "Atendimento 24/7 sem contratar"
      }
    }
  },
  simulator: {
    title: "Calculadora: quanto custa o trabalho manual?",
    lead: "Ajuste os controles com os dados da SUA empresa e veja em tempo real quanto dinheiro e horas esse processo manual está consumindo.",
    currencyLabel: "Moeda",
    currencies: {
      cop: "COP · pesos",
      usd: "USD · dólares"
    },
    step1: "1. Qual processo você quer automatizar?",
    step2: "2. Quantas horas por semana seu time dedica a esse processo?",
    step3: "3. Quanto custa uma hora desse time?",
    peopleLabel: "4. Quantas pessoas participam do processo?",
    costHint: "Dica: salário mensal ÷ 160 ≈ custo por hora.",
    processes: {
      reports: "Relatórios",
      invoices: "Faturamento",
      emails: "E-mails e solicitações",
      support: "Atendimento ao cliente",
      other: "Outro processo"
    },
    resultsTitle: "O que esse processo custa hoje",
    hoursMonth: "Horas/mês",
    costMonth: "Custo mensal",
    costYear: "Custo anual",
    autoTitle: "Automatizado, seria:",
    autoOnce: "Pagamento único estimado",
    savingsYear: "Economia no primeiro ano",
    paybackLabel: "Retorno",
    payback: "Se paga sozinho em ~{n} meses",
    paybackFast: "Se paga sozinho em menos de 1 mês",
    disclaimer: "Estimativas orientativas com médias do setor; a proposta final se ajusta ao detalhe do seu processo.",
    cta: "✉️ Receber minha proposta com esses números",
    mailSubject: "Proposta: automatizar meu processo",
    mailBody: "Olá Daniel, usei a calculadora do seu portfólio. Meu time dedica {hours} horas/semana ao processo \"{process}\" com {people} pessoas, a um custo de {cost}/hora. Segundo sua calculadora estamos gastando {month}/mês ({year}/ano). Quero receber a proposta para automatizá-lo."
  },
  demo: {
    title: "Isto é automatizar: veja o robô trabalhar",
    lead: "À esquerda, o caos do trabalho manual. À direita, sua operação em ordem. O braço pega cada processo com precisão e o coloca no lugar, sem cansar e sem erros. É assim que a automação trabalha por você.",
    manual: "Manual (hoje)",
    auto: "Automatizado",
    counter: "{done} de {total} processos no lugar",
    restart: "Reiniciar demo",
    caption: "Um único pagamento, e o fluxo trabalha por você 24/7.",
    items: {
      c1: "Relatórios",
      c2: "Notas fiscais",
      c3: "E-mails",
      c4: "Solicitações",
      c5: "Pedidos",
      c6: "Contratos"
    }
  },
  },
  contact: {
    sendSuccess: "Mensagem enviada.",
    sendFailure: "Não foi possível confirmar o envio. Tente novamente mais tarde.",
    eyebrow: "— Contato",
    title: "Vamos construir algo juntos",
    lead: "Tem um projeto, uma ideia ou uma automação em mente? Conte comigo e respondo rápido.",
    availability: "Disponível para novos projetos",
    email: "E-mail",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    location: "Localização",
    copyEmail: "Copiar e-mail",
    copied: "Copiado!",
    nameLabel: "Seu nome",
    emailLabel: "Seu e-mail",
    messageLabel: "Fale sobre seu projeto…",
    nameError: "Por favor, diga seu nome",
    emailError: "Digite um e-mail válido",
    send: "Enviar mensagem 🚀",
    sendMessage: "Enviar mensagem 🚀",
    sending: "Enviando…",
    sendingButton: "Enviando…",
    sendingText: "Enviando sua mensagem…",
    validation: "Por favor, verifique os campos destacados",
    validationError: "Por favor, verifique os campos destacados",
    messagePlaceholder: "Conte-me sobre seu projeto…",
  },
  cv: {
    title: "Meu Currículo",
    fullscreen: "⛶ Tela cheia",
    exitFullscreen: "⤡ Sair da tela cheia",
    downloadPdf: "Baixar PDF ⬇",
    download: "Baixar",
    downloadBottom: "Baixar PDF ⬇",
    openPdf: "Abrir PDF ↗",
    downloadHere: "Baixe aqui! ⬇",
  },
  footer: {
    position: "Cargo",
    location: "Localização",
    email: "E-mail",
  },
  loading: {
    title: "Carregando...",
    text: "Por favor, aguarde alguns segundos, estou usando um hosting gratuito então devo esperar 50 segundos para a primeira requisição. Agradeço desde já!",
  },
};