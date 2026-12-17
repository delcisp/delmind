import type { ActivityItem, Conversation, DocumentCollection, KnowledgeDocument } from "@/types";

export const mockCollections: DocumentCollection[] = [
  {
    id: "strategy",
    name: "Product Strategy",
    description: "Plans, positioning, and product direction.",
    documentCount: 2,
    color: "violet",
    updatedAt: "Updated 12 min ago",
  },
  {
    id: "research",
    name: "Customer Research",
    description: "Interviews, market maps, and research synthesis.",
    documentCount: 3,
    color: "blue",
    updatedAt: "Updated 1 hour ago",
  },
  {
    id: "legal",
    name: "Legal & Compliance",
    description: "Agreements, policies, and compliance records.",
    documentCount: 2,
    color: "green",
    updatedAt: "Updated yesterday",
  },
  {
    id: "operations",
    name: "Team Operations",
    description: "Playbooks and internal operating procedures.",
    documentCount: 1,
    color: "amber",
    updatedAt: "Updated 2 days ago",
  },
];

export const mockDocuments: KnowledgeDocument[] = [
  {
    id: "doc-strategy",
    name: "Q3 Product Strategy.pdf",
    fileType: "PDF",
    size: "4.8 MB",
    sizeBytes: 5033164,
    uploadedAt: "2026-12-17T14:42:00Z",
    status: "completed",
    collectionId: "strategy",
    collectionName: "Product Strategy",
    pages: 24,
    author: "Delciane Souza",
    summary:
      "Q3 priorities, product pillars, success measures, and the phased rollout plan for DelMind's document intelligence workspace.",
  },
  {
    id: "doc-market",
    name: "AI Market Landscape.pdf",
    fileType: "PDF",
    size: "6.4 MB",
    sizeBytes: 6710886,
    uploadedAt: "2026-12-16T16:15:00Z",
    status: "completed",
    collectionId: "research",
    collectionName: "Customer Research",
    pages: 42,
    author: "Delciane Souza",
    summary:
      "A market review of document AI platforms, buyer needs, competitive positioning, and emerging enterprise requirements.",
  },
  {
    id: "doc-agreement",
    name: "Vendor Agreement — Northstar.pdf",
    fileType: "PDF",
    size: "1.2 MB",
    sizeBytes: 1258291,
    uploadedAt: "2026-12-15T11:20:00Z",
    status: "completed",
    collectionId: "legal",
    collectionName: "Legal & Compliance",
    pages: 18,
    author: "Marina Costa",
    summary:
      "Commercial terms, renewal clauses, service levels, confidentiality requirements, and termination provisions.",
  },
  {
    id: "doc-research",
    name: "Customer Research Synthesis.docx",
    fileType: "DOCX",
    size: "864 KB",
    sizeBytes: 884736,
    uploadedAt: "2026-12-17T15:18:00Z",
    status: "processing",
    collectionId: "research",
    collectionName: "Customer Research",
    pages: 16,
    author: "Delciane Souza",
    summary:
      "Synthesis of customer interviews covering document workflows, search pain points, and expectations for AI-assisted analysis.",
  },
  {
    id: "doc-onboarding",
    name: "Onboarding Playbook.pdf",
    fileType: "PDF",
    size: "2.1 MB",
    sizeBytes: 2202009,
    uploadedAt: "2026-12-17T15:24:00Z",
    status: "pending",
    collectionId: "operations",
    collectionName: "Team Operations",
    pages: 12,
    author: "Rafael Lima",
    summary:
      "A practical onboarding plan for new workspace members, including setup milestones and best practices.",
  },
  {
    id: "doc-addendum",
    name: "Data Processing Addendum.pdf",
    fileType: "PDF",
    size: "640 KB",
    sizeBytes: 655360,
    uploadedAt: "2026-12-14T09:10:00Z",
    status: "failed",
    collectionId: "legal",
    collectionName: "Legal & Compliance",
    pages: 9,
    author: "Marina Costa",
    summary:
      "Processing could not be completed. Retry to make this document searchable and available to the assistant.",
  },
  {
    id: "doc-atlas",
    name: "Product Requirements — Atlas.docx",
    fileType: "DOCX",
    size: "1.7 MB",
    sizeBytes: 1782579,
    uploadedAt: "2026-12-12T13:30:00Z",
    status: "completed",
    collectionId: "strategy",
    collectionName: "Product Strategy",
    pages: 21,
    author: "Delciane Souza",
    summary:
      "Functional requirements, acceptance criteria, and delivery milestones for the Atlas collaborative workspace initiative.",
  },
  {
    id: "doc-interviews",
    name: "Enterprise Interview Notes.txt",
    fileType: "TXT",
    size: "92 KB",
    sizeBytes: 94208,
    uploadedAt: "2026-12-10T17:45:00Z",
    status: "completed",
    collectionId: "research",
    collectionName: "Customer Research",
    pages: 7,
    author: "Rafael Lima",
    summary:
      "Anonymized notes from enterprise buyer interviews on security, retrieval quality, citations, and adoption.",
  },
];

const strategyCitations = [
  {
    id: "cite-1",
    documentId: "doc-strategy",
    documentName: "Q3 Product Strategy.pdf",
    page: 6,
    excerpt:
      "Our Q3 strategy focuses on three connected priorities: trustworthy answers, frictionless knowledge capture, and team-ready collaboration.",
  },
  {
    id: "cite-2",
    documentId: "doc-strategy",
    documentName: "Q3 Product Strategy.pdf",
    page: 12,
    excerpt:
      "Every generated answer should provide direct, page-level evidence. Citation coverage and answer usefulness are our primary quality measures.",
  },
  {
    id: "cite-3",
    documentId: "doc-atlas",
    documentName: "Product Requirements — Atlas.docx",
    page: 4,
    excerpt:
      "Atlas must let teams move from a cited answer to the underlying passage without losing the context of their conversation.",
  },
];

export const mockConversations: Conversation[] = [
  {
    id: "conv-strategy",
    title: "Q3 product priorities",
    updatedAt: "2026-12-17T15:02:00Z",
    documentIds: ["doc-strategy", "doc-atlas"],
    messages: [
      {
        id: "msg-1",
        role: "user",
        content: "What are the key priorities in my product strategy?",
        createdAt: "2026-12-17T15:01:00Z",
      },
      {
        id: "msg-2",
        role: "assistant",
        content:
          "The Q3 strategy centers on **three connected priorities**:\n\n1. **Trustworthy answers** — make every response verifiable with direct, page-level citations.\n2. **Frictionless capture** — reduce the effort required to upload, process, and organize documents.\n3. **Team-ready collaboration** — help colleagues move from an answer to shared action without losing source context.\n\nThe strategy recommends measuring **citation coverage** and **answer usefulness** as the leading quality indicators. Atlas also reinforces the need for a smooth transition from chat to the exact source passage.",
        createdAt: "2026-12-17T15:02:00Z",
        citations: strategyCitations,
      },
    ],
  },
  {
    id: "conv-vendor",
    title: "Northstar renewal terms",
    updatedAt: "2026-12-16T18:20:00Z",
    documentIds: ["doc-agreement"],
    messages: [
      {
        id: "msg-v1",
        role: "user",
        content: "When does the Northstar agreement renew?",
        createdAt: "2026-12-16T18:20:00Z",
      },
    ],
  },
  {
    id: "conv-research",
    title: "Enterprise research themes",
    updatedAt: "2026-12-15T14:10:00Z",
    documentIds: ["doc-interviews", "doc-market"],
    messages: [
      {
        id: "msg-r1",
        role: "user",
        content: "What matters most to enterprise buyers?",
        createdAt: "2026-12-15T14:10:00Z",
      },
    ],
  },
  {
    id: "conv-atlas",
    title: "Atlas launch requirements",
    updatedAt: "2026-12-13T10:30:00Z",
    documentIds: ["doc-atlas"],
    messages: [
      {
        id: "msg-a1",
        role: "user",
        content: "Summarize the Atlas launch requirements.",
        createdAt: "2026-12-13T10:30:00Z",
      },
    ],
  },
];

export const mockActivity: ActivityItem[] = [
  {
    id: "activity-1",
    type: "chat",
    title: "Asked about Q3 product priorities",
    description: "2 sources · 3 citations",
    time: "29 min ago",
  },
  {
    id: "activity-2",
    type: "processing",
    title: "Customer Research Synthesis is processing",
    description: "Customer Research",
    time: "13 min ago",
  },
  {
    id: "activity-3",
    type: "upload",
    title: "Uploaded Q3 Product Strategy",
    description: "24 pages · Ready to search",
    time: "49 min ago",
  },
  {
    id: "activity-4",
    type: "collection",
    title: "Updated Customer Research",
    description: "3 documents in this collection",
    time: "Yesterday",
  },
];
