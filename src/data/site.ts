export type Locale = 'en' | 'zh';
export const contactEmail = 'hi@tokendance.ai';
export const copy = {
  en: {
    lang: 'en',
    title: 'TokenDance | AI Models into Working Business Systems',
    description:
      'TokenDance turns AI models into working business systems. Our AI FDE services span private LLM deployment, AI agents, integration, evaluation, and adoption.',
    nav: ['Services', 'How we deliver', 'About'],
    contact: 'Let’s talk',
    skip: 'Skip to content',
    headline: ['Making AI work', 'inside real organizations.'],
    intro:
      'TokenDance is an AI FDE company. We turn AI models into working business systems by connecting data, tools, permissions, workflows, evaluation, and adoption.',
    primary: 'Discuss your AI project',
    secondary: 'Explore our services',
    architecture: {
      title: 'From models to business systems',
      data: 'Your data, tools & workflows',
      model: ['AI', 'Models'],
      agent: ['Business', 'Context'],
      output: 'Working business systems',
      controls: ['Permissions', 'Evaluation', 'Adoption'],
    },
    // Shared architecture copy also supports the About page.
    boundary: 'Your business environment',
    layers: ['Data & knowledge', 'Models & agents', 'Tools & workflows'],
    nodes: [
      ['Documents', 'Business data', 'Knowledge'],
      ['AI models', 'Agent runtime'],
      ['Your tools', 'Human approval', 'Business action'],
    ],
    foundation: ['Permissions', 'Evaluation', 'Monitoring'],
    diagramCaption:
      'System overview connecting AI models with organizational data, tools, and workflows.',
    capabilities: 'The engineering behind working AI.',
    capabilitiesIntro:
      'Private LLM deployment and optimization, AI agent development, system integration, and ongoing operations: services shaped around what your organization needs.',
    services: [
      {
        title: 'Private LLM deployment & optimization',
        text: 'Run language models on your infrastructure or private cloud. Choose and optimize the model around your data requirements, available compute, and actual workload.',
        points: [
          'Model selection & private deployment',
          'Inference performance & resource efficiency',
          'Evaluation with business tasks',
        ],
      },
      {
        title: 'AI agent development & integration',
        text: 'Build agents for knowledge retrieval, document work, and business operations. Connect enterprise knowledge and tools, with clear permissions and human approval for consequential actions.',
        points: [
          'Enterprise knowledge & RAG',
          'Tool calling & system integration',
          'Access controls & human review',
        ],
      },
      {
        title: 'AI deployment, evaluation & operations',
        text: 'Take a validated pilot into production. Set up monitoring, document the system, and help your team use, maintain, and improve it with evidence from real tasks.',
        points: [
          'Pilot evaluation & production rollout',
          'Monitoring & issue tracking',
          'Documentation & team handover',
        ],
      },
    ],
    approachTitle: 'AI FDE, from pilot to production.',
    approachText:
      'Forward-deployed engineering is how we deliver: working alongside your team, close to its users and systems. We define the task, build and evaluate a pilot, then support rollout and everyday use.',
    approachLink: 'How AI FDE works in practice',
    steps: [
      [
        'Define the task',
        'Agree on the users, available data, constraints, and acceptance criteria for one useful workflow.',
      ],
      [
        'Build a working pilot',
        'Deploy the model, connect data and tools, and test an integrated workflow within a clear scope.',
      ],
      [
        'Evaluate with real work',
        'Review task quality, access boundaries, response times, and operating cost. Improve the design using that evidence.',
      ],
      [
        'Launch and hand over',
        'Complete deployment, monitoring, and documentation so your team can operate and improve the system.',
      ],
    ],
    useTitle: 'Where could AI help first?',
    useIntro:
      'Start with one specific task. These reference workflows show possible starting points; the design depends on your data and systems.',
    useCases: [
      {
        label: 'Enterprise knowledge',
        title: 'Find answers your team can verify.',
        text: 'Connect internal policies, project documents, and specialist knowledge. Retrieve information within the user’s permissions and return answers with source references.',
        flow: ['Internal documents', 'Permissions & retrieval', 'An answer with sources'],
        link: 'case-studies/private-knowledge-workflow/',
        linkLabel: 'Explore the knowledge assistant design',
      },
      {
        label: 'Workflow automation',
        title: 'Connect an agent to business operations.',
        text: 'Prepare materials, look up records, and coordinate tasks through existing tools. Define what the agent may do and where a person must approve the next action.',
        flow: ['A business task', 'Agent & human approval', 'Action in your systems'],
        link: 'contact/',
        linkLabel: 'Discuss your workflow',
      },
      {
        label: 'Private model services',
        title: 'Make private inference a usable service.',
        text: 'Deploy model serving around your hardware and data boundaries. Evaluate quality, latency, and resource use before connecting the service to business applications.',
        flow: ['Your compute & data', 'Deployment & optimization', 'A callable model API'],
        link: 'blog/before-private-llm-deployment/',
        linkLabel: 'Read the private deployment guide',
      },
    ],
    faqTitle: 'Questions about your AI project.',
    faqs: [
      [
        'When should we consider private LLM deployment?',
        'Consider a private setup when you want inference within your own environment, specific access controls, or control over model operations. We assess the business task, hardware, and operating requirements before choosing an architecture.',
      ],
      [
        'Can AI agents connect to our existing systems?',
        'We work with available APIs, database interfaces, and authorized data sources. The systems an agent can access, and the actions it may take, are agreed before the pilot.',
      ],
      [
        'How do you evaluate models and agents?',
        'Use representative business tasks to check evidence, permissions, and task completion alongside response time, resource use, and cost. Repeat the evaluation when a model or workflow changes.',
      ],
      [
        'How do we get started?',
        'Bring one task: who does it, what data is available, and where the process gets stuck. Together we define a pilot and acceptance criteria, then plan development, deployment, and handover.',
      ],
    ],
    closing: 'Build AI your organization can use.',
    closingText:
      'Tell us what you want to improve and the data, systems, and deployment requirements you’re working with. We’ll work out a practical next step together.',
    footerLine: 'Turning AI models into working business systems.',
    privacy: 'Privacy',
    rights: 'All rights reserved.',
  },
  zh: {
    lang: 'zh-Hans',
    title: 'TokenDance｜让 AI 真正用起来，把模型变成业务系统',
    description:
      'TokenDance 是一家 AI FDE 公司，帮助企业把 AI 模型变成可用的业务系统。我们连接数据、工具、权限与工作流程，提供大模型私有化部署、模型优化和 AI 智能体开发服务，让 AI 融入日常业务。',
    nav: ['专业服务', '交付方式', '关于我们'],
    contact: '聊聊你的需求',
    skip: '跳转到正文',
    headline: ['让 AI 真正用起来', '把模型变成业务系统'],
    intro:
      'TokenDance 是一家 AI FDE 公司，帮助企业把 AI 模型变成真正可用的业务系统。我们连接数据、工具、权限、工作流程和效果评估，让 AI 融入团队的日常工作。',
    primary: '聊聊你的 AI 项目',
    secondary: '了解我们的服务',
    architecture: {
      title: '从模型到业务系统',
      data: '企业数据、工具与流程',
      model: ['AI', '模型'],
      agent: ['业务', '场景'],
      output: '可用的业务系统',
      controls: ['权限控制', '效果评估', '团队使用'],
    },
    boundary: '企业的业务环境',
    layers: ['数据与知识', '模型与智能体', '工具与业务流程'],
    nodes: [
      ['业务文档', '业务数据', '知识库'],
      ['AI 模型', '智能体运行服务'],
      ['现有工具', '人工审批', '业务操作'],
    ],
    foundation: ['权限控制', '效果评估', '运行监控'],
    diagramCaption: '系统示意：连接 AI 模型、企业数据、工具与业务流程。',
    capabilities: '让 AI 落地的工程服务',
    capabilitiesIntro:
      '从私有化部署与模型优化，到智能体开发、系统集成和上线运维，我们围绕你的业务需求提供具体服务。',
    services: [
      {
        title: '大模型私有化部署与优化',
        text: '在本地机房或私有云中部署大语言模型，结合数据安全要求、算力条件和业务任务选型。围绕吞吐、响应速度和运行成本，优化模型推理服务。',
        points: ['模型选型与私有化部署', '推理性能与资源优化', '贴近业务的模型评估'],
      },
      {
        title: 'AI 智能体开发与集成',
        text: '围绕知识检索、资料处理和业务协作开发智能体，接入企业知识库与现有工具。让智能体能查资料、调用工具，并由人确认关键操作。',
        points: ['企业知识库与 RAG', '工具调用与系统集成', '访问权限与人工审核'],
      },
      {
        title: 'AI 应用部署与持续迭代',
        text: '把验证过的原型接入实际业务，完成上线、监控和文档交接。用业务任务持续检查效果，帮助团队在日常工作中使用并维护系统。',
        points: ['试点评估与上线部署', '运行监控与问题追踪', '文档交接与团队使用'],
      },
    ],
    approachTitle: '从试点到上线，和你的团队一起交付',
    approachText:
      'FDE（Forward-Deployed Engineering）是我们的交付方式：工程师和你的团队一起参与实际业务，从需求和试点做起，完成集成、评估与上线交接，并支持日常使用。',
    approachLink: '了解 AI FDE 的工作方式',
    steps: [
      ['先把需求讲清楚', '确认谁在使用、哪些数据可用、流程卡在哪里，以及试点怎样才算成功。'],
      ['做出可验证的试点', '完成模型部署、数据接入和工具集成，在可控范围内跑通工作流程。'],
      ['用业务任务验收', '检查结果质量、权限、响应速度和运行成本，根据反馈调整方案。'],
      ['上线并交接给团队', '完成部署、监控和文档，让业务与技术团队能够使用、维护和持续改进系统。'],
    ],
    useTitle: 'AI 可以先用在哪些业务？',
    useIntro: '先选择一项具体业务做试点。下面是三个参考方向，具体方案根据数据和系统条件确定。',
    useCases: [
      {
        label: '企业知识库',
        title: '查询内部资料，答案有据可查',
        text: '把制度、项目文档和专业资料接入检索流程，按员工权限提供带来源的回答。适合内部问答、研究检索和报告准备。',
        flow: ['内部文档', '权限过滤与检索', '带来源的回答'],
        link: 'case-studies/private-knowledge-workflow/',
        linkLabel: '查看知识助手参考方案',
      },
      {
        label: '业务流程自动化',
        title: '把重复操作交给智能体',
        text: '接入现有工具，协助团队准备资料、查询记录和跟进任务。事先明确智能体能做什么、哪些操作需要审批，让执行过程可控、可检查。',
        flow: ['业务任务', '智能体与人工审批', '系统中的执行结果'],
        link: 'contact/',
        linkLabel: '聊聊你想改进的流程',
      },
      {
        label: '大模型推理服务',
        title: '把大模型接入企业应用',
        text: '围绕硬件条件和数据要求部署推理服务。先验证模型效果、响应速度和资源消耗，再通过 API 接入企业应用。',
        flow: ['自有算力与数据', '模型部署与推理优化', '可调用的模型 API'],
        link: 'blog/before-private-llm-deployment/',
        linkLabel: '阅读私有化部署指南',
      },
    ],
    faqTitle: '关于 AI 项目，你可能关心',
    faqs: [
      [
        '什么情况下适合私有化部署大模型？',
        '如果你希望模型在自有环境中运行，对数据访问、模型配置或运维方式有明确要求，可以评估私有化部署。我们会先了解业务任务、硬件和运维条件，再确定合适的架构。',
      ],
      [
        'AI 智能体能接入现有业务系统吗？',
        '我们优先利用现有系统的 API、数据库接口和已获授权的数据源进行集成。能连接哪些工具、可以执行哪些操作，会在试点前一起确认。',
      ],
      [
        '怎样判断大模型和智能体的效果？',
        '用业务中的代表性任务验收，检查回答依据、权限边界和任务完成情况，同时记录响应时间、资源消耗和运行成本。模型或流程更新后，再用同一组任务复查。',
      ],
      [
        '从哪里开始合作？',
        '带一个具体任务来：谁在使用、哪些数据可用、现在卡在哪里。我们一起确定试点范围和验收标准，再推进开发、部署和上线交接。',
      ],
    ],
    closing: '一起把 AI 做成可用的业务系统',
    closingText:
      '告诉我们你想改进的流程，以及现有的数据、系统和部署要求。我们一起确定可行的下一步。',
    footerLine: '把 AI 模型变成可用的业务系统。',
    privacy: '隐私说明',
    rights: '保留所有权利。',
  },
} as const;
