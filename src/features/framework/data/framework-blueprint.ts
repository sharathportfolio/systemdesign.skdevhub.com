export interface FrameworkPhase {
  id: number;
  routeId: string;
  title: string;
  description: string;
  topics: string[];
}

export const frameworkBlueprint: FrameworkPhase[] = [
  {
    id: 1,
    routeId: 'step-0',
    title: 'Requirement Gathering',
    description: 'Understand the problem and define the system requirements.',
    topics: [
      'Functional Requirements',
      'Non-Functional Requirements',
      'User Types',
      'Scope',
    ],
  },
  {
    id: 2,
    routeId: 'step-1',
    title: 'Capacity Estimation',
    description: 'Estimate workload and infrastructure requirements.',
    topics: [
      'DAU / MAU',
      'Throughput (RPS / QPS)',
      'Read / Write Ratio',
      'Storage',
      'Cache Memory',
      'Network Bandwidth',
      'Server Capacity',
    ],
  },
  {
    id: 3,
    routeId: 'step-2',
    title: 'API Design',
    description: 'Define communication contracts between clients and services.',
    topics: [
      'Methods',
      'Endpoints',
      'Request / Response',
      'Authentication',
      'Error Handling',
    ],
  },
  {
    id: 4,
    routeId: 'step-3',
    title: 'High-Level Design',
    description: 'Identify major architecture components and responsibilities.',
    topics: [
      'Load Balancer',
      'Application Servers',
      'Database',
      'Redis Cache',
      'Message Queue',
      'Object Storage',
      'CDN',
    ],
  },
  {
    id: 5,
    routeId: 'step-4',
    title: 'Deep Dive',
    description: 'Design component internals and distributed mechanisms.',
    topics: [
      'Database Design',
      'Indexing',
      'Replication',
      'Sharding',
      'Cache Strategies',
      'Consistency',
      'Fault Tolerance',
    ],
  },
  {
    id: 6,
    routeId: 'step-5',
    title: 'Bottleneck Analysis',
    description: 'Identify system limitations and potential failure scenarios.',
    topics: [
      'Peak Traffic',
      'Database Failures',
      'Cache Failures',
      'Network Failures',
      'Scaling Challenges',
    ],
  },
  {
    id: 7,
    routeId: 'step-5',
    title: 'Trade-offs & Optimization',
    description: 'Evaluate architecture decisions and optimize system behavior.',
    topics: [
      'Performance',
      'Availability',
      'Consistency',
      'Reliability',
      'Security',
      'Cost',
    ],
  },
];