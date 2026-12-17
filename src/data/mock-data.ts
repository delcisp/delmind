import type { ActivityItem, Conversation, DocumentCollection, KnowledgeDocument } from "@/types";

export const mockCollections: DocumentCollection[] = [
  {
    id: "strategy",
    name: "Estratégia de Produto",
    description: "Planos, posicionamento e direção de produto.",
    documentCount: 2,
    color: "violet",
    updatedAt: "Atualizada há 12 min",
  },
  {
    id: "research",
    name: "Pesquisa com Clientes",
    description: "Entrevistas, mapas de mercado e sínteses de pesquisas.",
    documentCount: 3,
    color: "blue",
    updatedAt: "Atualizada há 1 hora",
  },
  {
    id: "legal",
    name: "Jurídico e Conformidade",
    description: "Contratos, políticas e registros de conformidade.",
    documentCount: 2,
    color: "green",
    updatedAt: "Atualizada ontem",
  },
  {
    id: "operations",
    name: "Operações da Equipe",
    description: "Guias e procedimentos operacionais internos.",
    documentCount: 1,
    color: "amber",
    updatedAt: "Atualizada há 2 dias",
  },
];

export const mockDocuments: KnowledgeDocument[] = [
  {
    id: "doc-strategy",
    name: "Estratégia de Produto Q3.pdf",
    fileType: "PDF",
    size: "4,8 MB",
    sizeBytes: 5033164,
    uploadedAt: "2026-12-17T14:42:00Z",
    status: "completed",
    collectionId: "strategy",
    collectionName: "Estratégia de Produto",
    pages: 24,
    author: "Delciane Souza",
    summary:
      "Prioridades do Q3, pilares de produto, métricas de sucesso e plano de implantação em fases do espaço de inteligência documental DelMind.",
  },
  {
    id: "doc-market",
    name: "Panorama do Mercado de IA.pdf",
    fileType: "PDF",
    size: "6,4 MB",
    sizeBytes: 6710886,
    uploadedAt: "2026-12-16T16:15:00Z",
    status: "completed",
    collectionId: "research",
    collectionName: "Pesquisa com Clientes",
    pages: 42,
    author: "Delciane Souza",
    summary:
      "Uma análise do mercado de plataformas de IA para documentos, necessidades dos compradores, posicionamento competitivo e novas exigências corporativas.",
  },
  {
    id: "doc-agreement",
    name: "Contrato de Fornecedor — Northstar.pdf",
    fileType: "PDF",
    size: "1,2 MB",
    sizeBytes: 1258291,
    uploadedAt: "2026-12-15T11:20:00Z",
    status: "completed",
    collectionId: "legal",
    collectionName: "Jurídico e Conformidade",
    pages: 18,
    author: "Marina Costa",
    summary:
      "Condições comerciais, cláusulas de renovação, níveis de serviço, requisitos de confidencialidade e disposições de rescisão.",
  },
  {
    id: "doc-research",
    name: "Síntese de Pesquisa com Clientes.docx",
    fileType: "DOCX",
    size: "864 KB",
    sizeBytes: 884736,
    uploadedAt: "2026-12-17T15:18:00Z",
    status: "processing",
    collectionId: "research",
    collectionName: "Pesquisa com Clientes",
    pages: 16,
    author: "Delciane Souza",
    summary:
      "Síntese de entrevistas com clientes sobre fluxos de documentos, dificuldades de pesquisa e expectativas para análises com IA.",
  },
  {
    id: "doc-onboarding",
    name: "Guia de Integração.pdf",
    fileType: "PDF",
    size: "2,1 MB",
    sizeBytes: 2202009,
    uploadedAt: "2026-12-17T15:24:00Z",
    status: "pending",
    collectionId: "operations",
    collectionName: "Operações da Equipe",
    pages: 12,
    author: "Rafael Lima",
    summary:
      "Um plano prático de integração para novos membros do espaço, incluindo etapas de configuração e boas práticas.",
  },
  {
    id: "doc-addendum",
    name: "Aditivo de Tratamento de Dados.pdf",
    fileType: "PDF",
    size: "640 KB",
    sizeBytes: 655360,
    uploadedAt: "2026-12-14T09:10:00Z",
    status: "failed",
    collectionId: "legal",
    collectionName: "Jurídico e Conformidade",
    pages: 9,
    author: "Marina Costa",
    summary:
      "Não foi possível concluir o processamento. Tente novamente para tornar este documento pesquisável e disponível ao assistente.",
  },
  {
    id: "doc-atlas",
    name: "Requisitos de Produto — Atlas.docx",
    fileType: "DOCX",
    size: "1,7 MB",
    sizeBytes: 1782579,
    uploadedAt: "2026-12-12T13:30:00Z",
    status: "completed",
    collectionId: "strategy",
    collectionName: "Estratégia de Produto",
    pages: 21,
    author: "Delciane Souza",
    summary:
      "Requisitos funcionais, critérios de aceite e marcos de entrega da iniciativa Atlas de espaço colaborativo.",
  },
  {
    id: "doc-interviews",
    name: "Notas de Entrevistas Corporativas.txt",
    fileType: "TXT",
    size: "92 KB",
    sizeBytes: 94208,
    uploadedAt: "2026-12-10T17:45:00Z",
    status: "completed",
    collectionId: "research",
    collectionName: "Pesquisa com Clientes",
    pages: 7,
    author: "Rafael Lima",
    summary:
      "Notas anonimizadas de entrevistas com compradores corporativos sobre segurança, qualidade da recuperação, citações e adoção.",
  },
];

const strategyCitations = [
  {
    id: "cite-1",
    documentId: "doc-strategy",
    documentName: "Estratégia de Produto Q3.pdf",
    page: 6,
    excerpt:
      "Nossa estratégia do Q3 concentra-se em três prioridades conectadas: respostas confiáveis, captura de conhecimento sem atrito e colaboração pronta para equipes.",
  },
  {
    id: "cite-2",
    documentId: "doc-strategy",
    documentName: "Estratégia de Produto Q3.pdf",
    page: 12,
    excerpt:
      "Toda resposta gerada deve fornecer evidências diretas, página por página. A cobertura de citações e a utilidade das respostas são nossas principais medidas de qualidade.",
  },
  {
    id: "cite-3",
    documentId: "doc-atlas",
    documentName: "Requisitos de Produto — Atlas.docx",
    page: 4,
    excerpt:
      "O Atlas deve permitir que as equipes passem de uma resposta citada ao trecho de origem sem perder o contexto da conversa.",
  },
];

export const mockConversations: Conversation[] = [
  {
    id: "conv-strategy",
    title: "Prioridades de produto do Q3",
    updatedAt: "2026-12-17T15:02:00Z",
    documentIds: ["doc-strategy", "doc-atlas"],
    messages: [
      {
        id: "msg-1",
        role: "user",
        content: "Quais são as principais prioridades da minha estratégia de produto?",
        createdAt: "2026-12-17T15:01:00Z",
      },
      {
        id: "msg-2",
        role: "assistant",
        content:
          "A estratégia do Q3 concentra-se em **três prioridades conectadas**:\n\n1. **Respostas confiáveis** — tornar cada resposta verificável com citações diretas, página por página.\n2. **Captura sem atrito** — reduzir o esforço para enviar, processar e organizar documentos.\n3. **Colaboração pronta para equipes** — ajudar colegas a transformar respostas em ações compartilhadas sem perder o contexto das fontes.\n\nA estratégia recomenda medir **cobertura de citações** e **utilidade das respostas** como principais indicadores de qualidade. O Atlas também reforça a necessidade de uma transição fluida da conversa para o trecho exato da fonte.",
        createdAt: "2026-12-17T15:02:00Z",
        citations: strategyCitations,
      },
    ],
  },
  {
    id: "conv-vendor",
    title: "Condições de renovação da Northstar",
    updatedAt: "2026-12-16T18:20:00Z",
    documentIds: ["doc-agreement"],
    messages: [
      {
        id: "msg-v1",
        role: "user",
        content: "Quando o contrato da Northstar é renovado?",
        createdAt: "2026-12-16T18:20:00Z",
      },
    ],
  },
  {
    id: "conv-research",
    title: "Temas de pesquisa corporativa",
    updatedAt: "2026-12-15T14:10:00Z",
    documentIds: ["doc-interviews", "doc-market"],
    messages: [
      {
        id: "msg-r1",
        role: "user",
        content: "O que é mais importante para compradores corporativos?",
        createdAt: "2026-12-15T14:10:00Z",
      },
    ],
  },
  {
    id: "conv-atlas",
    title: "Requisitos de lançamento do Atlas",
    updatedAt: "2026-12-13T10:30:00Z",
    documentIds: ["doc-atlas"],
    messages: [
      {
        id: "msg-a1",
        role: "user",
        content: "Resuma os requisitos de lançamento do Atlas.",
        createdAt: "2026-12-13T10:30:00Z",
      },
    ],
  },
];

export const mockActivity: ActivityItem[] = [
  {
    id: "activity-1",
    type: "chat",
    title: "Pergunta sobre as prioridades de produto do Q3",
    description: "2 fontes · 3 citações",
    time: "há 29 min",
  },
  {
    id: "activity-2",
    type: "processing",
    title: "Síntese de Pesquisa com Clientes está sendo processada",
    description: "Pesquisa com Clientes",
    time: "há 13 min",
  },
  {
    id: "activity-3",
    type: "upload",
    title: "Estratégia de Produto Q3 enviada",
    description: "24 páginas · Pronta para pesquisa",
    time: "há 49 min",
  },
  {
    id: "activity-4",
    type: "collection",
    title: "Pesquisa com Clientes atualizada",
    description: "3 documentos nesta coleção",
    time: "Ontem",
  },
];
