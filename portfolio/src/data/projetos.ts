import type { Projeto } from "../types";

const projetos: Projeto[] = [
    {
        id: 1750539140267,
        titulo: "API 2º semestre/2024",
        subtitulo: "Acompanhamento dos Vereadores em SJC",
        semestre: "1º Semestre FATEC",
        status: "Concluído",
        cliente: "Professor Fernando Masanori",
        descricao: "Muitas vezes os eleitores não possuem acesso às informações detalhadas e claras sobre os candidatos a vereadores de sua cidade, ficando assim no \"escuro\" sobre aqueles que deveriam representar a vontade da população. Com isso o projeto teve como objetivo desenvolver uma plataforma web para acompanhar o desempenho dos vereadores em exercício na cidade de São José dos Campos, aumentando a transparência e permitindo que os cidadãos avaliem de forma clara e objetiva as atividades realizadas por seus representantes.",
        imagem: "API-1.png",
        link: "https://github.com/matheuskarnas/API-1?tab=readme-ov-file",
        tecnologias: ["HTML", "CSS", "Tailwind", "Python", "Flask", "MySQL"],
        contribuicoes: [
            "Desenvolvimento da Página de informações do candidato utilizando HTML, CSS e Tailwind, com informações como projetos, métricas de suas ações e uma seção de comentários.",
            "Desenvolvimento da Seção de comentários, sendo também responsável por sua integração backend e conexão com o banco de dados, utilizando MySQL e JavaScript.",
            "Ajuste de responsividade na página do candidato e na página de comparação entre candidatos, permitindo melhor navegação em dispositivos móveis."
        ],
        hardSkills: "Figma / HTML5 / CSS3 / MySQL / Python (Flask): Realizo com autonomia.",
        softSkills: [
            "Aprendizado: Dediquei meu tempo para aprender as novas tecnologias utilizadas no projeto, principalmente front-end e comunicação com banco de dados.",
            "Trabalho em equipe: Pela primeira vez participei de um time nessas condições, aprimorando habilidades de comunicação e entendendo o básico sobre divisão de tarefas e o método Scrum."
        ]
    },
    {
        id: 1750539258446,
        titulo: "API 1º semestre/2025",
        subtitulo: "Dashboard web com dados de impacto",
        semestre: "2º Semestre FATEC",
        status: "Concluído",
        cliente: "Helpnei",
        descricao: "A Helpnei é uma plataforma voltada para vendas diretas com ferramentas de gestão de links. Eles tinham dificuldade em oferecer de forma clara e transparente indicadores de resultados para os usuários. Para solucionar isso foi criado um dashboard interativo para monitorar indicadores de desempenho e impacto, com visão clara e em tempo real dos resultados alcançados, facilitando a tomada de decisões estratégicas por parte de patrocinadores, stakeholders e a equipe de produto.",
        imagem: "API-2.png",
        link: "https://github.com/matheuskarnas/API-2",
        tecnologias: ["HTML", "Tailwind", "TypeScript", "JavaScript", "React", "Node.js", "MySQL", "Supabase"],
        contribuicoes: [
            "Modelagem conjunta do Banco de Dados utilizando MySQL.",
            "Desenvolvimento de um Modal para cada indicador da plataforma, contendo um Gráfico que mostra o crescimento ao longo do tempo da métrica selecionada, com filtros de período (ano, mês, semana, dia ou personalizado) usando a tecnologia Recharts.",
            "Estabelecimento da comunicação entre as Métricas apresentadas nos gráficos e o banco de dados."
        ],
        hardSkills: "JavaScript: Realizo com auxílio. Git / Figma / HTML5 / CSS3 / React / TypeScript / MySQL: Realizo com autonomia.",
        softSkills: [
            "Comunicação: Me senti mais à vontade para expressar opiniões e auxiliar no desenvolvimento, aumentando a comunicação com a equipe de forma detalhada e frequente.",
            "Gerenciamento de tempo: Desenvolvi comprometimento com a entrega de tarefas dentro do prazo pré-determinado, entendendo a importância de seguir um cronograma."
        ]
    },
    {
        id: 1750539258447,
        titulo: "API 2º semestre/2025",
        subtitulo: "Sistema de gerenciamento de tarefas — SideQuest",
        semestre: "3º Semestre FATEC",
        status: "Concluído",
        cliente: "GSW",
        descricao: "Em muitas equipes, o gerenciamento de tarefas ainda é feito de forma descentralizada, utilizando planilhas e ferramentas pouco integradas. O projeto SideQuest é uma plataforma moderna e intuitiva para centralizar o gerenciamento de tarefas, com criação de projetos, sistema de membros, tarefas divididas em 3 status (Pendente, Desenvolvimento e Concluída), métricas de andamento, dashboard pessoal e sistema de avisos.",
        imagem: "API-3.png",
        link: "https://github.com/Syntax-Fatec-SJC/SideQuest",
        tecnologias: ["HTML", "Tailwind", "TypeScript", "React", "Java", "Spring Boot", "MongoDB"],
        contribuicoes: [
            "Atuação como Scrum Master, sendo responsável por acompanhar o processo da equipe e garantir um ritmo bom e adequado.",
            "Desenvolvimento da Página de Tarefas seguindo o padrão estabelecido pela equipe no Figma, utilizando React.",
            "Auxílio na Refatoração do Back-end da aplicação em Java e Spring Boot nos requisitos da segunda e terceira sprint."
        ],
        hardSkills: "Java / Spring Boot: Realizo com auxílio. Git / Jira / Figma / HTML5 / CSS3 / TypeScript / React / MongoDB: Realizo com autonomia.",
        softSkills: [
            "Adaptabilidade: O projeto exigiu diversas mudanças, ajustando funcionalidades já existentes principalmente no back-end em Java.",
            "Organização e planejamento: Como Scrum Master percebi como a organização e o planejamento são até mais importantes que o desenvolvimento em si.",
            "Comunicação: Desenvolvi habilidades de comunicação indo além da barreira da vergonha, realizando reuniões mais frequentes e auxiliando na distribuição de tarefas."
        ]
    },
    {
        id: 1750539258448,
        titulo: "API 1º semestre/2026",
        subtitulo: "Monitoramento de estações IoT — Sky Emperor",
        semestre: "4º Semestre FATEC",
        status: "Concluído",
        cliente: "Tecsus",
        descricao: "Perante as constantes mudanças climáticas, é de extrema importância monitorar cada detalhe do nosso ambiente. A Tecsus propôs um método eficiente de monitoramento com estações meteorológicas integradas a um sistema IoT. O Sky Emperor é uma plataforma que torna visuais as informações coletadas pelas estações cadastradas, estruturando todo o fluxo desde a coleta dos dados até a entrega ao usuário final, com controle de acesso rigoroso para organizações parceiras.",
        imagem: "API-4.png",
        link: "https://github.com/Inception-Fatec/api-4",
        tecnologias: ["Next.js", "React", "TypeScript", "Tailwind", "Node.js", "C++", "EMQX", "Docker", "AWS"],
        contribuicoes: [
            "Desenvolvimento da Página de Login: interface de autenticação em Next.js, seguindo fielmente o padrão visual e arquitetural da equipe.",
            "Desenvolvimento do Subscriber: serviço de escuta no broker EMQX para capturar dados trafegados e garantir o armazenamento correto no banco de dados não relacional.",
            "Desenvolvimento do Publisher: programação do fluxo de envio de dados a partir de um sensor de temperatura e umidade conectado a uma placa ESP-32."
        ],
        hardSkills: "C++ / Docker / AWS: Realizo com auxílio. Next.js / EMQX: Realizo com autonomia.",
        softSkills: [
            "Pensamento Analítico e Resolução de Problemas: A responsabilidade de interligar o hardware ao banco de dados via EMQX exigiu uma postura extremamente analítica e uma visão lógica focada na raiz dos problemas técnicos.",
            "Trabalho em Equipe e Sincronia Multidisciplinar: Atuando nas duas pontas do projeto (front-end e back-end/IoT) aprendi a alinhar contratos de dados de forma clara para integração sem ruídos.",
            "Resiliência Técnica: Lidar com instabilidades de conexão e falhas em IoT solidificou minha capacidade de manter foco e produtividade sob pressão."
        ]
    },
    {
        id: 1750539258449,
        titulo: "API 2º semestre/2026",
        subtitulo: "Planejamento de Cobertura de RF para Redes de Sensores - Tecsys",
        semestre: "5º Semestre FATEC",
        status: "Concluído",
        cliente: "Tecsys",
        descricao: "A Tecsys, empresa de telecomunicações e eletrônica com forte atuação no mercado B2B de utilities, precisa planejar a infraestrutura de comunicação por radiofrequência para o monitoramento de ativos de redes de distribuição de energia elétrica. O projeto propõe uma solução que utiliza dados geográficos da Base de Dados Geográfica da Distribuidora (BDGD/ANEEL), além de coordenadas importadas via CSV, em conjunto com parâmetros de cobertura de RF (frequência, potência, sensibilidade, altura dos equipamentos, distância e relevo do terreno) para propor a melhor combinação de gateways/ERBs, atendendo aos pontos de interesse com o mínimo de equipamentos. O sistema conta com motor de decisão com limite de gateways e priorização por criticidade, mapa interativo com manchas de cobertura, indicadores de resultado, comparação de cenários e persistência de projetos, tudo parametrizável e preparado para grandes volumes de dados e múltiplas distribuidoras.",
        imagem: "API-5.png",
        link: "https://github.com/Inception-Fatec/api-5",
        tecnologias: ["Flutter", "Dart", "Java", "Spring Boot", "Python", "PostgreSQL/PostGIS", "Docker", "AWS"],
        contribuicoes: [
            "Desenvolvimento do ETL de geodados: pipeline em Python que lê a Base de Dados Geográfica da Distribuidora (BDGD/ANEEL) direto do .zip enviado pelo usuário, recorta a rede elétrica pelos municípios escolhidos e grava no PostGIS de forma idempotente, tratando chaves órfãs, geometrias inválidas e campos vazios.",
            "Integração do ETL com o backend em Java (Spring Boot): endpoints de upload restritos ao perfil ADM, execução assíncrona do processo Python, acompanhamento do status e das etapas da carga e recuperação de jobs interrompidos por reinício do servidor.",
            "Desenvolvimento do upload de pontos externos por CSV: endpoint multipart com validação de cabeçalho, coordenadas, papel do ponto (candidato, ponto a cobrir ou interesse) e duplicidades, retornando um resumo de linhas importadas e rejeitadas com o motivo de cada uma.",
            "Robustez e infraestrutura do ETL: download de arquivos da ANEEL com retomada e novas tentativas, controle de concorrência entre cargas, configuração do banco herdada do backend.",
        ],
        hardSkills: "Java / Dart / Flutter / Docker / AWS: Realizo com auxílio. Next.js / Python / PostgreSQL / PostGIS: Realizo com autonomia.",
        softSkills: [
            "Pensamento Analítico e Resolução de Problemas: Trabalhar com arquivos de geodados de vários gigabytes, dados inconsistentes da BDGD e falhas de integração entre Java, Python e banco exigiu investigar a causa raiz de cada problema antes de corrigir.",
            "Responsabilidade e Atenção à Qualidade: Como autor do ETL, validei cada correção com testes de ponta a ponta, cuidando para não quebrar o que a equipe já usava, e passei a escrever PRs com descrição e passo a passo de testes para o revisor.",
            "Trabalho em Equipe e Alinhamento de Contratos: Ao ligar o ETL ao backend, ao front em Flutter e ao motor de decisão, alinhei formatos de dados e regras de negócio com os colegas de cada frente, além de revisar e testar PRs da equipe.",
            "Resiliência Técnica: Cargas interrompidas, downloads que caíam no meio e retrabalho em tarefas reprovadas na revisão me ensinaram a manter o foco, aceitar feedback e entregar uma solução mais sólida a cada iteração.",
       ]
    }
];

export default projetos;