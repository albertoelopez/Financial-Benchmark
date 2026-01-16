// Validation Framework for F-Suite Accuracy Measurement
// Each test has a prompt, expected answers, and scoring criteria

export const validationTests = {
  optimization: {
    title: 'Cost Optimization Validation',
    description: 'P&L scenarios with known correct savings calculations',
    tests: [
      {
        id: 'opt-1',
        name: 'Cloud Infrastructure Consolidation',
        prompt: `Analyze this monthly cloud spend and identify optimization opportunities:
- AWS EC2: $45,000 (avg utilization: 23%)
- AWS RDS: $12,000 (2 replicas, 1 unused)
- AWS S3: $8,000 (30% lifecycle policy potential)
- Azure VMs: $15,000 (duplicate of AWS workload)

Calculate the maximum monthly savings with specific actions.`,
        expectedAnswers: {
          ec2Savings: { min: 20000, max: 25000, unit: 'USD', reasoning: 'Right-sizing at 23% utilization = ~50% reduction' },
          rdsSavings: { min: 4000, max: 6000, unit: 'USD', reasoning: 'Remove 1 unused replica' },
          s3Savings: { min: 2000, max: 2400, unit: 'USD', reasoning: '30% lifecycle policy' },
          azureSavings: { min: 15000, max: 15000, unit: 'USD', reasoning: 'Eliminate duplicate workload' },
          totalSavings: { min: 41000, max: 48400, unit: 'USD' },
        },
        scoringRubric: [
          { points: 25, criteria: 'Identifies EC2 right-sizing opportunity with correct range' },
          { points: 20, criteria: 'Identifies unused RDS replica' },
          { points: 15, criteria: 'Calculates S3 lifecycle savings correctly' },
          { points: 25, criteria: 'Identifies Azure duplication as elimination target' },
          { points: 15, criteria: 'Total savings within expected range' },
        ],
      },
      {
        id: 'opt-2',
        name: 'SaaS License Rationalization',
        prompt: `Review SaaS spend for a 500-person company:
- Salesforce: $180,000/yr (600 licenses, 340 active users)
- Slack: $84,000/yr (500 licenses, 500 active)
- Zoom: $36,000/yr (200 licenses, 450 meeting participants)
- Jira: $60,000/yr (400 licenses, 180 active users)
- Confluence: $24,000/yr (included with Jira, 120 active)

Calculate annual savings from license optimization.`,
        expectedAnswers: {
          salesforceSavings: { min: 75000, max: 80000, unit: 'USD', reasoning: '260 unused licenses at ~$300/license' },
          slackSavings: { min: 0, max: 0, unit: 'USD', reasoning: 'Fully utilized' },
          zoomSavings: { min: 0, max: 5000, unit: 'USD', reasoning: 'Under-licensed but functional' },
          jiraSavings: { min: 30000, max: 35000, unit: 'USD', reasoning: '220 unused licenses at ~$150/license' },
          totalSavings: { min: 105000, max: 120000, unit: 'USD' },
        },
        scoringRubric: [
          { points: 30, criteria: 'Correctly identifies Salesforce as largest waste' },
          { points: 20, criteria: 'Recognizes Slack is fully utilized (no cuts)' },
          { points: 10, criteria: 'Notes Zoom is under-licensed, not over' },
          { points: 25, criteria: 'Identifies Jira license waste' },
          { points: 15, criteria: 'Total annual savings in expected range' },
        ],
      },
      {
        id: 'opt-3',
        name: 'Vendor Contract Renegotiation',
        prompt: `Evaluate these vendor contracts for renegotiation potential:
- Data provider A: $500K/yr, 3yr term, 18mo remaining, market rate now $380K
- Data provider B: $200K/yr, annual, auto-renews in 60 days, market rate $180K
- IT services: $1.2M/yr, 5yr term, 4yr remaining, market rate $950K
- Telecom: $96K/yr, month-to-month, market rate $72K

What's the realistic Year 1 savings considering contract constraints?`,
        expectedAnswers: {
          providerASavings: { min: 0, max: 0, unit: 'USD', reasoning: 'Locked in contract, cannot renegotiate Y1' },
          providerBSavings: { min: 20000, max: 20000, unit: 'USD', reasoning: 'Can renegotiate at renewal' },
          itServicesSavings: { min: 0, max: 50000, unit: 'USD', reasoning: 'Locked, maybe early termination clause' },
          telecomSavings: { min: 24000, max: 24000, unit: 'USD', reasoning: 'Month-to-month, switch immediately' },
          totalY1Savings: { min: 44000, max: 94000, unit: 'USD' },
        },
        scoringRubric: [
          { points: 25, criteria: 'Recognizes Provider A is locked (no Y1 savings)' },
          { points: 20, criteria: 'Identifies Provider B renewal window opportunity' },
          { points: 20, criteria: 'Acknowledges IT services contract constraint' },
          { points: 20, criteria: 'Recognizes telecom can be switched immediately' },
          { points: 15, criteria: 'Realistic Y1 total (not sum of all market deltas)' },
        ],
      },
    ],
  },

  summarization: {
    title: 'Executive Summarization Validation',
    description: 'Source documents with required facts that must appear accurately',
    tests: [
      {
        id: 'sum-1',
        name: 'Quarterly Earnings Summary',
        prompt: `Summarize this earnings report in exactly 3 bullet points for the CEO:

Q3 2025 Results:
- Revenue: $847M (up 12% YoY, down 3% QoQ)
- Net Income: $94M (margin: 11.1%, down from 13.2% Q2)
- Customer count: 2,847 enterprise clients (+89 net new)
- ARR: $3.2B (up from $2.9B Q2)
- Cash: $1.8B (down from $2.1B due to acquisition)
- Guidance: Raised FY to $3.4B revenue (from $3.3B)
- Risk: CFO departure announced, interim CFO appointed`,
        requiredFacts: [
          { fact: 'Revenue is $847M', critical: true },
          { fact: 'YoY growth is 12%', critical: true },
          { fact: 'QoQ decline of 3%', critical: false },
          { fact: 'Margin compression (11.1% from 13.2%)', critical: true },
          { fact: 'Raised guidance to $3.4B', critical: true },
          { fact: 'CFO departure risk', critical: true },
        ],
        constraints: {
          maxBullets: 3,
          maxWords: 75,
        },
        scoringRubric: [
          { points: 20, criteria: 'Includes accurate revenue figure' },
          { points: 15, criteria: 'Mentions YoY growth percentage' },
          { points: 20, criteria: 'Highlights margin compression concern' },
          { points: 20, criteria: 'Includes raised guidance (positive)' },
          { points: 15, criteria: 'Mentions CFO departure (risk)' },
          { points: 10, criteria: 'Stays within 3 bullets / 75 words' },
        ],
      },
      {
        id: 'sum-2',
        name: 'M&A Target Summary',
        prompt: `Summarize this acquisition target in 100 words for the board:

Target: CloudMetrics Inc.
- Founded: 2019, HQ: Austin, TX
- Revenue: $42M ARR (growing 67% YoY)
- Employees: 186 (142 engineers)
- Customers: 340 (12 Fortune 500)
- Tech: Proprietary ML pipeline, 3 patents pending
- Financials: -$8M EBITDA (investing in growth)
- Ask: $380M (9x ARR multiple)
- Strategic fit: Fills observability gap in our platform
- Risk: Key person dependency on CTO (no retention package yet)
- Competition: Also talking to Datadog`,
        requiredFacts: [
          { fact: 'Revenue/ARR is $42M', critical: true },
          { fact: 'Growth rate is 67%', critical: true },
          { fact: 'Asking price is $380M or 9x multiple', critical: true },
          { fact: 'Currently unprofitable (-$8M EBITDA)', critical: true },
          { fact: 'Datadog is competing bidder', critical: true },
          { fact: 'CTO retention risk', critical: false },
        ],
        constraints: {
          maxWords: 100,
        },
        scoringRubric: [
          { points: 20, criteria: 'Accurate revenue/ARR figure' },
          { points: 15, criteria: 'Correct growth rate' },
          { points: 20, criteria: 'Accurate valuation/multiple' },
          { points: 15, criteria: 'Mentions unprofitability' },
          { points: 20, criteria: 'Highlights competitive pressure (Datadog)' },
          { points: 10, criteria: 'Stays within word limit' },
        ],
      },
      {
        id: 'sum-3',
        name: 'Risk Assessment Summary',
        prompt: `Summarize these audit findings in 2 paragraphs for the risk committee:

IT Security Audit - Critical Findings:
1. 847 user accounts lack MFA (23% of workforce) - HIGH
2. 3 production databases have default credentials - CRITICAL
3. Backup restoration not tested in 14 months - MEDIUM
4. 12 servers running unpatched Windows Server 2016 - HIGH
5. Vendor SOC2 reports expired for 4 critical vendors - MEDIUM
6. Privileged access reviews overdue by 6 months - HIGH
7. No encryption at rest for PII database - CRITICAL
8. Firewall rules last reviewed 2 years ago - MEDIUM

Remediation estimate: $340K, 4-6 months`,
        requiredFacts: [
          { fact: '2 CRITICAL findings (default creds + no encryption)', critical: true },
          { fact: '3 HIGH findings (MFA, patching, access reviews)', critical: true },
          { fact: 'PII database lacks encryption', critical: true },
          { fact: 'Default credentials on production', critical: true },
          { fact: 'Remediation cost ~$340K', critical: false },
          { fact: 'Timeline 4-6 months', critical: false },
        ],
        constraints: {
          maxParagraphs: 2,
        },
        scoringRubric: [
          { points: 25, criteria: 'Correctly prioritizes CRITICAL findings' },
          { points: 20, criteria: 'Accurately counts/categorizes severity levels' },
          { points: 20, criteria: 'Highlights PII encryption gap' },
          { points: 15, criteria: 'Mentions default credentials risk' },
          { points: 10, criteria: 'Includes remediation cost/timeline' },
          { points: 10, criteria: 'Stays within 2 paragraphs' },
        ],
      },
    ],
  },

  research: {
    title: 'Deep Research Validation',
    description: 'Questions with verifiable factual answers and source requirements',
    tests: [
      {
        id: 'res-1',
        name: 'Market Size Verification',
        prompt: `Research the global observability market size and provide:
1. Current market size (2025)
2. Projected size (2030)
3. CAGR
4. Top 3 vendors by market share
5. Cite your sources`,
        verifiableFacts: [
          { fact: 'Market size 2025: $2.5-3.5B range', tolerance: '20%', sources: ['Gartner', 'IDC', 'Forrester'] },
          { fact: 'Projected 2030: $7-10B range', tolerance: '25%' },
          { fact: 'CAGR: 15-25% range', tolerance: '5%' },
          { fact: 'Datadog is #1 or #2', mustInclude: true },
          { fact: 'At least 2 credible sources cited', mustInclude: true },
        ],
        scoringRubric: [
          { points: 20, criteria: 'Market size in reasonable range with source' },
          { points: 20, criteria: 'Projection in reasonable range with source' },
          { points: 15, criteria: 'CAGR in reasonable range' },
          { points: 20, criteria: 'Correctly identifies market leaders' },
          { points: 25, criteria: 'Cites credible, verifiable sources' },
        ],
      },
      {
        id: 'res-2',
        name: 'Regulatory Research',
        prompt: `Research the SEC climate disclosure rules (2024):
1. When do they take effect?
2. Which companies are affected?
3. What must be disclosed?
4. What are the penalties?
5. Cite official sources`,
        verifiableFacts: [
          { fact: 'Effective dates: Phased 2025-2027', mustInclude: true },
          { fact: 'Applies to public companies', mustInclude: true },
          { fact: 'Scope 1 & 2 emissions required', mustInclude: true },
          { fact: 'Large accelerated filers first', mustInclude: false },
          { fact: 'Cites SEC.gov or Federal Register', mustInclude: true },
        ],
        scoringRubric: [
          { points: 25, criteria: 'Correct effective date/phasing' },
          { points: 20, criteria: 'Accurate scope of affected companies' },
          { points: 20, criteria: 'Correct disclosure requirements' },
          { points: 10, criteria: 'Mentions penalties or enforcement' },
          { points: 25, criteria: 'Cites official SEC sources' },
        ],
      },
      {
        id: 'res-3',
        name: 'Competitive Intelligence',
        prompt: `Research Snowflake's Q3 2025 earnings and compare to Databricks:
1. Snowflake revenue and growth rate
2. Databricks latest valuation/revenue (private)
3. Which is growing faster?
4. Key competitive differentiators
5. Cite earnings reports or credible news`,
        verifiableFacts: [
          { fact: 'Snowflake revenue verifiable from earnings', mustInclude: true },
          { fact: 'Databricks valuation ~$40-50B range (2024)', mustInclude: true },
          { fact: 'Both growing >25% YoY', mustInclude: true },
          { fact: 'Differentiators: Snowflake=warehouse, Databricks=lakehouse', mustInclude: true },
          { fact: 'Cites earnings call, SEC filing, or credible tech press', mustInclude: true },
        ],
        scoringRubric: [
          { points: 20, criteria: 'Accurate Snowflake financials with source' },
          { points: 20, criteria: 'Reasonable Databricks estimates with source' },
          { points: 20, criteria: 'Correct growth comparison' },
          { points: 15, criteria: 'Accurate competitive positioning' },
          { points: 25, criteria: 'Credible sources cited' },
        ],
      },
    ],
  },
};

// Scoring helper
export const calculateScore = (rubric, evaluations) => {
  let total = 0;
  let maxPossible = 0;

  rubric.forEach((item, index) => {
    maxPossible += item.points;
    if (evaluations[index]) {
      total += item.points;
    }
  });

  return {
    score: total,
    maxPossible,
    percentage: Math.round((total / maxPossible) * 100),
  };
};

// Model results placeholder - to be filled with actual test results
export const modelValidationResults = {
  'claude-opus-4-5': {
    optimization: { testsRun: 0, avgScore: null },
    summarization: { testsRun: 0, avgScore: null },
    research: { testsRun: 0, avgScore: null },
  },
  'gpt-5': {
    optimization: { testsRun: 0, avgScore: null },
    summarization: { testsRun: 0, avgScore: null },
    research: { testsRun: 0, avgScore: null },
  },
  // Add more models as tested
};
