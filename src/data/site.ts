export type Locale = 'en' | 'zh';
export const contactEmail = 'agioracle@gmail.com';
export const copy = {
  en: {
    lang: 'en',
    title: 'TokenDance — Making AI work inside real organizations',
    description:
      'An AI FDE company. Private LLM deployment, model optimization, and AI agents connected to your data, tools, permissions, and workflows.',
    nav: ['Capabilities', 'Our approach', 'About'],
    contact: 'Let’s talk',
    skip: 'Skip to content',
    headline: ['Making AI work.', 'Inside your organization.'],
    intro:
      'We turn AI models into working business systems. Private deployment, purposeful agents, and the engineering that connects them to your organization.',
    primary: 'Discuss your use case',
    secondary: 'Explore our approach',
    heroNote: 'Forward-deployed engineering. From the first workflow to everyday use.',
    diagramTitle: 'A model is a starting point.',
    diagramSub: 'The system makes it useful.',
    boundary: 'Your organization',
    layers: ['Data & knowledge', 'Models & agents', 'Tools & workflows'],
    nodes: [
      ['Documents', 'Business data', 'Knowledge'],
      ['Private LLM', 'Agent runtime'],
      ['Your tools', 'Human approval', 'Business action'],
    ],
    foundation: ['Permissions', 'Evaluation', 'Observability'],
    diagramCaption: 'An illustrative architecture. Designed around your environment.',
    bridge: 'The work is in the connections.',
    connections: ['Data', 'Tools', 'Permissions', 'Workflows', 'Evaluation', 'Adoption'],
    capabilities: 'Built for your reality.',
    capabilitiesIntro:
      'Models, infrastructure, and business context belong in the same conversation. We work across all three.',
    services: [
      {
        title: 'Your models. Your environment.',
        name: 'Private deployment & optimization',
        text: 'Deploy large language models within your infrastructure and data boundaries. Align inference, model selection, and optimization with your actual workload.',
        tags: ['Private infrastructure', 'Inference optimization', 'Model evaluation'],
        visual: 'deployment',
      },
      {
        title: 'Agents that get work done.',
        name: 'Agent development & integration',
        text: 'Connect reasoning to action. Build agents around business knowledge, existing tools, scoped permissions, and human review where it matters.',
        tags: ['Knowledge & retrieval', 'Tool integration', 'Human oversight'],
        visual: 'agents',
      },
      {
        title: 'A system your team can own.',
        name: 'Deployment, evaluation & adoption',
        text: 'Move from a working prototype to a system people can use, maintain, and improve. Bring evaluation, monitoring, documentation, and team adoption into delivery.',
        tags: ['Workflow evaluation', 'Operational handover', 'Team enablement'],
        visual: 'operations',
      },
    ],
    approachTitle: 'Embedded in the work.',
    approachText:
      'FDE means forward-deployed engineering. We work alongside your team, close to the data, the users, and the constraints that determine whether a system succeeds.',
    steps: [
      [
        'Find the right problem',
        'Start with one real workflow. Understand its users, data access, constraints, and the outcome that would make the work worthwhile.',
        'A scoped use case & success criteria',
      ],
      [
        'Build in your context',
        'Select and deploy models, connect data and tools, and design permissions and review into the workflow.',
        'An integrated pilot in your environment',
      ],
      [
        'Evaluate, then improve',
        'Test with representative tasks. Review quality, latency, cost, and failure modes before expanding use.',
        'Evidence to guide rollout',
      ],
      [
        'Make it everyday work',
        'Support deployment and adoption, document the system, and equip your team to operate and improve it.',
        'A handover your team can use',
      ],
    ],
    useTitle: 'Start with a real workflow.',
    useIntro:
      'A few places to begin. These are example applications, shaped to each organization’s needs.',
    useCases: [
      {
        label: 'Knowledge & research',
        title: 'Answers grounded in your information.',
        text: 'Find and synthesize internal knowledge, with source references and access shaped around the user.',
        input: 'Internal documents',
        output: 'A sourced answer',
      },
      {
        label: 'Operations & delivery',
        title: 'From a request to a reviewed action.',
        text: 'Bring together business tools, structured tasks, and approval steps in an agent-assisted workflow.',
        input: 'A business request',
        output: 'An approved action',
      },
      {
        label: 'Private AI infrastructure',
        title: 'AI on infrastructure you control.',
        text: 'Match model serving and optimization to data boundaries, hardware, and operational requirements.',
        input: 'Your infrastructure',
        output: 'A deployable model service',
      },
    ],
    faqTitle: 'A few useful answers.',
    faqs: [
      [
        'What does an AI FDE company do?',
        'We bring engineering into the organization’s context: understanding a workflow, deploying models, integrating data and tools, and helping teams put the resulting system to use.',
      ],
      [
        'Can models run in our own environment?',
        'Private deployment is a core part of our focus. The architecture depends on your hardware, network, model requirements, and data policies; we define those boundaries together before implementation.',
      ],
      [
        'Do we need to replace our existing tools?',
        'The starting point is your existing environment. We identify the integrations needed for a specific workflow and evaluate what can be connected through available interfaces.',
      ],
      [
        'How does an engagement start?',
        'Bring a workflow, a bottleneck, or an idea. We begin by discussing users, data, constraints, and success criteria, then define a practical scope together.',
      ],
    ],
    closing: ['Bring a real problem.', 'Let’s build what works.'],
    closingText:
      'Tell us what your team is trying to do, where the process gets stuck, and what a useful outcome would look like.',
    footerLine: 'AI models. Working business systems.',
    privacy: 'Privacy',
    rights: 'All rights reserved.',
    illustration: 'Illustrative workflow',
  },
  zh: {
    lang: 'zh-Hans',
    title: 'TokenDance — 让 AI 在真实组织中工作',
    description:
      'TokenDance 是一家 AI FDE 公司，专注于大语言模型私有化部署与优化，以及 AI Agent 的开发、部署和应用，让模型成为可用的业务系统。',
    nav: ['核心能力', '交付方式', '关于我们'],
    contact: '聊聊你的需求',
    skip: '跳转到正文',
    headline: ['让 AI 真正工作。', '就在你的组织里。'],
    intro:
      '把 AI 模型变成可用的业务系统。通过私有化部署、面向实际任务的 Agent，以及连接组织与模型的工程，让 AI 融入日常工作。',
    primary: '交流业务场景',
    secondary: '了解交付方式',
    heroNote: '前沿部署工程。从第一个工作流，到团队的日常使用。',
    diagramTitle: '模型是起点。',
    diagramSub: '系统让它发挥价值。',
    boundary: '你的组织环境',
    layers: ['数据与知识', '模型与 Agent', '工具与工作流'],
    nodes: [
      ['业务文档', '业务数据', '知识库'],
      ['私有化模型', 'Agent 运行时'],
      ['现有工具', '人工审批', '业务执行'],
    ],
    foundation: ['权限控制', '效果评估', '运行观测'],
    diagramCaption: '架构示意。围绕你的实际环境设计。',
    bridge: '价值，来自连接。',
    connections: ['数据', '工具', '权限', '工作流', '评估', '采用'],
    capabilities: '从你的现实出发。',
    capabilitiesIntro: '模型、基础设施与业务背景，需要放在一起考虑。我们的工作贯穿这三个层面。',
    services: [
      {
        title: '你的模型，你的环境。',
        name: '私有化部署与模型优化',
        text: '在你的基础设施和数据边界内部署大语言模型。根据实际负载，选择模型、优化推理，让部署方案适配业务需求。',
        tags: ['私有化基础设施', '推理优化', '模型评估'],
        visual: 'deployment',
      },
      {
        title: '让 Agent 完成实际任务。',
        name: 'Agent 开发与系统集成',
        text: '把推理连接到行动。围绕业务知识、现有工具、明确的权限范围，以及关键环节的人工审核，构建 Agent。',
        tags: ['知识与检索', '工具集成', '人工监督'],
        visual: 'agents',
      },
      {
        title: '让团队真正用起来。',
        name: '部署、评估与落地应用',
        text: '从可运行的原型走向团队能够使用、维护和持续改进的系统。把效果评估、运行监控、文档与团队采用纳入交付过程。',
        tags: ['工作流评估', '运维交接', '团队赋能'],
        visual: 'operations',
      },
    ],
    approachTitle: '深入业务，一起交付。',
    approachText:
      'FDE，即 Forward-Deployed Engineering（前沿部署工程）。我们与团队并肩工作，贴近数据、用户和实际约束，解决决定系统能否落地的问题。',
    steps: [
      [
        '找到值得解决的问题',
        '从一个真实工作流开始，理解使用者、数据访问、业务约束，以及什么样的结果值得投入。',
        '明确的场景范围与成功标准',
      ],
      [
        '在业务环境中构建',
        '选择和部署模型，连接数据与工具，把权限控制和人工审核融入工作流。',
        '融入实际环境的试点系统',
      ],
      [
        '用评估推动改进',
        '使用具有代表性的任务，检验质量、延迟、成本和失败情况，再决定如何扩大应用。',
        '支持上线决策的评估依据',
      ],
      [
        '成为日常工作的组成部分',
        '支持上线与团队采用，整理系统文档，帮助团队掌握运行与持续改进的方法。',
        '团队能够接手的系统与文档',
      ],
    ],
    useTitle: '从一个真实工作流开始。',
    useIntro: '以下是可以切入的应用方向。它们是场景示例，具体方案围绕每个组织的需求设计。',
    useCases: [
      {
        label: '知识与研究',
        title: '让答案有据可循。',
        text: '检索和整合内部知识，提供来源引用，并根据使用者的权限定义访问范围。',
        input: '内部文档',
        output: '有来源的答案',
      },
      {
        label: '业务运营与交付',
        title: '从请求到经过审核的执行。',
        text: '把业务工具、结构化任务和审批步骤，连接成 Agent 辅助的工作流。',
        input: '业务请求',
        output: '经审批的行动',
      },
      {
        label: '私有化 AI 基础设施',
        title: '在可控的基础设施上运行 AI。',
        text: '围绕数据边界、硬件条件和运行要求，选择模型服务方案并优化推理。',
        input: '现有基础设施',
        output: '可部署的模型服务',
      },
    ],
    faqTitle: '你可能想了解。',
    faqs: [
      [
        'AI FDE 公司具体做什么？',
        '我们深入组织的实际环境开展工程工作：理解工作流、部署模型、集成数据与工具，并帮助团队把最终系统用起来。',
      ],
      [
        '模型可以在我们自己的环境里运行吗？',
        '私有化部署是我们的核心方向。具体架构取决于硬件、网络、模型需求和数据政策，我们会在实施前共同明确这些边界。',
      ],
      [
        '需要替换现有业务工具吗？',
        '我们从现有环境出发，识别特定工作流需要的集成，并根据可用接口评估如何连接。',
      ],
      [
        '如何开始合作？',
        '可以从一个工作流、一个瓶颈或一个想法开始。我们先讨论用户、数据、约束与成功标准，再共同界定可执行的范围。',
      ],
    ],
    closing: ['带着真实问题来。', '一起把 AI 做成可用的系统。'],
    closingText: '告诉我们团队想完成什么，流程卡在哪里，以及怎样的结果才有价值。',
    footerLine: '把 AI 模型变成可用的业务系统。',
    privacy: '隐私说明',
    rights: '保留所有权利。',
    illustration: '工作流示意',
  },
} as const;
