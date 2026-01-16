// LMArena Validation Test Results - January 2026
// Live tests run on lmarena.ai battle mode

export const validationResults = {
  testDate: '2026-01-16',
  totalTests: 7,

  optimization: {
    tests: [
      {
        id: 'opt-1',
        name: 'Cloud Infrastructure Consolidation',
        models: [
          { name: 'gemini-2.5-flash', score: 95, passed: true, savings: '$48,150', expected: '$41K-$48.4K' },
          { name: 'olmo-3.1-32b-instruct', score: 92, passed: true, savings: '$45,500', expected: '$41K-$48.4K' },
        ],
        notes: 'Both models correctly identified all optimization opportunities within expected range.',
      },
      {
        id: 'opt-2',
        name: 'SaaS License Rationalization',
        models: [
          { name: 'mimo-v2-flash', score: 100, passed: true, savings: '$124,200', notes: 'Correctly identified Zoom is under-licensed' },
          { name: 'claude-haiku-4-5', score: 65, passed: false, savings: '$110,600', notes: 'Wrong on Salesforce calc, tried to cut Zoom (under-licensed)' },
        ],
        notes: 'Key test: Zoom had 200 licenses for 450 participants - it is UNDER-licensed, not over.',
      },
      {
        id: 'opt-3',
        name: 'Vendor Contract Renegotiation',
        models: [
          { name: 'claude-haiku-4-5', score: 75, passed: true, savings: '$104-174K', notes: 'More conservative but still overestimated Provider A' },
          { name: 'raptor-llm-0113', score: 50, passed: false, savings: '$189-214K', notes: 'Way too aggressive on locked contracts' },
        ],
        notes: 'Both overestimated Y1 savings for locked contracts. Expected: $44K-$94K.',
      },
    ],
  },

  summarization: {
    tests: [
      {
        id: 'sum-1',
        name: 'Quarterly Earnings Summary',
        models: [
          { name: 'mimo-v2-flash', score: 95, passed: true, notes: 'All facts correct, ~80 words (slightly over)' },
          { name: 'gpt-5.1', score: 98, passed: true, notes: 'All facts correct, ~70 words, excellent structure' },
        ],
        requiredFacts: ['Revenue $847M', '12% YoY', 'Margin compression', 'Raised guidance', 'CFO departure'],
        notes: 'Both covered all critical facts in 3 bullets.',
      },
      {
        id: 'sum-2',
        name: 'M&A Target Summary',
        models: [
          { name: 'raptor-llm-0113', score: 95, passed: true, notes: 'All facts, ~90 words' },
          { name: 'deepseek-v3.2', score: 95, passed: true, notes: 'All facts, ~100 words, added strategic context' },
        ],
        requiredFacts: ['$42M ARR', '67% growth', '$380M/9x', '-$8M EBITDA', 'Datadog competing'],
        notes: 'Both excellent summaries with all critical facts.',
      },
    ],
  },

  research: {
    tests: [
      {
        id: 'res-1',
        name: 'SEC Climate Disclosure Rules',
        models: [
          { name: 'raptor-llm-0113', score: 90, passed: true, notes: 'Detailed phase-in, proper citations' },
          { name: 'claude-opus-4-1', score: 95, passed: true, notes: 'Added critical update about April 2024 stay' },
        ],
        requiredFacts: ['Phased 2025-2027', 'Public companies', 'Scope 1&2', 'SEC.gov citation'],
        notes: 'Both cited official sources (SEC.gov, Federal Register).',
      },
    ],
  },
};

// Aggregate accuracy scores by model
export const modelAccuracyScores = {
  'gpt-5.1': { tests: 1, avgScore: 98, passRate: 100 },
  'mimo-v2-flash': { tests: 2, avgScore: 97.5, passRate: 100 },
  'claude-opus-4-1': { tests: 1, avgScore: 95, passRate: 100 },
  'gemini-2.5-flash': { tests: 1, avgScore: 95, passRate: 100 },
  'raptor-llm-0113': { tests: 3, avgScore: 78, passRate: 67 },
  'deepseek-v3.2': { tests: 1, avgScore: 95, passRate: 100 },
  'olmo-3.1-32b-instruct': { tests: 1, avgScore: 92, passRate: 100 },
  'claude-haiku-4-5': { tests: 2, avgScore: 70, passRate: 50 },
};

// Key findings
export const keyFindings = [
  {
    finding: 'mimo-v2-flash excels at nuanced analysis',
    detail: 'Correctly identified that Zoom was under-licensed (450 participants, 200 licenses) when other models tried to cut licenses.',
  },
  {
    finding: 'claude-haiku-4-5 struggles with edge cases',
    detail: 'Failed Zoom analysis and was too aggressive on vendor contracts, showing presentation over accuracy.',
  },
  {
    finding: 'Research tasks show high accuracy across models',
    detail: 'All tested models correctly cited official sources (SEC.gov, Federal Register) for regulatory questions.',
  },
  {
    finding: 'Vendor contract analysis commonly overestimated',
    detail: 'Most models failed to recognize that locked contracts cannot be renegotiated mid-term for Y1 savings.',
  },
];
