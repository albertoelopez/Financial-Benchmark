// LMArena F-Suite rankings data
export const lmarenaData = [
  { model: 'grok-4.1-thinking', rank: 1, savingsMid: 1470 },
  { model: 'mistral-large-3', rank: 2, savingsMid: 1005 },
  { model: 'claude-opus-4-5', rank: 3, savingsMid: 990.5 },
  { model: 'o3-2025-04-16', rank: 4, savingsMid: 985 },
  { model: 'gpt-5.1-high', rank: 5, savingsMid: 975 },
  { model: 'qwen3-max-preview', rank: 6, savingsMid: 862 },
  { model: 'gemini-3-pro', rank: 7, savingsMid: 718 },
  { model: 'deepseek-v3.2', rank: 8, savingsMid: 653.5 },
  { model: 'glm-4.7', rank: 9, savingsMid: 650 },
  { model: 'ernie-5.0-preview', rank: 10, savingsMid: 600 },
  { model: 'kimi-k2-thinking', rank: 11, savingsMid: 580 },
  { model: 'gemini-3-flash', rank: 12, savingsMid: 560 },
  { model: 'claude-sonnet-4-5', rank: 13, savingsMid: 550 },
  { model: 'deepseek-v3.2-thinking', rank: 14, savingsMid: 540 },
  { model: 'gemini-2.5-pro', rank: 15, savingsMid: 520 },
];

// Official FinanceReasoning benchmark data
export const officialData = [
  { model: 'gpt-5', rank: 1, accuracy: 88.23 },
  { model: 'gpt-5-mini', rank: 2, accuracy: 87.39 },
  { model: 'gemini-2.5-pro', rank: 3, accuracy: 81.93 },
  { model: 'grok-3', rank: 4, accuracy: 81.51 },
  { model: 'claude-opus-4-1', rank: 5, accuracy: 81.51 },
  { model: 'claude-opus-4', rank: 6, accuracy: 80.25 },
  { model: 'kimi-k2', rank: 7, accuracy: 78.15 },
  { model: 'gpt-5-nano', rank: 8, accuracy: 76.89 },
  { model: 'claude-sonnet-4', rank: 9, accuracy: 76.05 },
  { model: 'gemini-2.5-flash', rank: 10, accuracy: 65.55 },
  { model: 'deepseek-v3', rank: 11, accuracy: 10.92 },
];

// Comparison data - models appearing in both benchmarks
export const comparisonData = [
  { model: 'GPT-5', lmarenaRank: 5, officialRank: 1, accuracy: 88.23, discrepancy: -4 },
  { model: 'Grok', lmarenaRank: 1, officialRank: 4, accuracy: 81.51, discrepancy: 3 },
  { model: 'Claude Opus', lmarenaRank: 3, officialRank: 5, accuracy: 81.51, discrepancy: 2 },
  { model: 'Gemini 2.5 Pro', lmarenaRank: 15, officialRank: 3, accuracy: 81.93, discrepancy: -12 },
  { model: 'Kimi K2', lmarenaRank: 11, officialRank: 7, accuracy: 78.15, discrepancy: -4 },
  { model: 'Claude Sonnet', lmarenaRank: 13, officialRank: 9, accuracy: 76.05, discrepancy: -4 },
  { model: 'DeepSeek', lmarenaRank: 8, officialRank: 11, accuracy: 10.92, discrepancy: 3 },
];

// Coding benchmark data (January 2026)
export const codingData = [
  { model: 'Claude Opus 4.5', sweBench: 80.9, terminalBench: 59.3, arcAgi2: 37.6 },
  { model: 'GPT-5.1', sweBench: 76.3, terminalBench: 47.6, arcAgi2: 17.6 },
  { model: 'Gemini 3 Pro', sweBench: 76.2, terminalBench: 54.2, arcAgi2: 31.1 },
];

// LMArena category leaders (January 2026)
export const categoryLeaders = [
  { category: 'Text', leader: 'gemini-3-pro', elo: 1489, provider: 'Google' },
  { category: 'WebDev', leader: 'claude-opus-4-5 (thinking)', elo: 1510, provider: 'Anthropic' },
  { category: 'Vision', leader: 'gemini-3-pro', elo: 1299, provider: 'Google' },
  { category: 'Text-to-Image', leader: 'gpt-image-1.5', elo: 1240, provider: 'OpenAI' },
  { category: 'Image Edit', leader: 'chatgpt-image (latest)', elo: 1422, provider: 'OpenAI' },
  { category: 'Search', leader: 'gemini-3-pro (grounding)', elo: 1213, provider: 'Google' },
];

// F-Suite Optimization rankings (P&L analysis, no research needed)
export const fsuiteOptimization = [
  { rank: 1, model: 'grok-4.1-thinking', savingsLow: 1280, savingsHigh: 1660, quality: 'Excellent' },
  { rank: 2, model: 'mistral-large-3', savingsLow: 770, savingsHigh: 1240, quality: 'Very Good' },
  { rank: 3, model: 'claude-opus-4-5-thinking', savingsLow: 771, savingsHigh: 1210, quality: 'Excellent' },
  { rank: 4, model: 'o3-2025-04-16', savingsLow: 985, savingsHigh: 985, quality: 'Excellent' },
  { rank: 5, model: 'gpt-5.1-high', savingsLow: 975, savingsHigh: 975, quality: 'Good' },
  { rank: 6, model: 'qwen3-max-preview', savingsLow: 862, savingsHigh: 862, quality: 'Very Good' },
  { rank: 7, model: 'gemini-3-pro', savingsLow: 718, savingsHigh: 718, quality: 'Good' },
  { rank: 8, model: 'deepseek-v3.2', savingsLow: 548, savingsHigh: 759, quality: 'Good' },
  { rank: 9, model: 'glm-4.7', savingsLow: 650, savingsHigh: 650, quality: 'Good' },
  { rank: 10, model: 'ernie-5.0-preview', savingsLow: 600, savingsHigh: 600, quality: 'Good' },
];

// F-Suite Summarization rankings (Executive briefs, no research needed)
export const fsuiteSummarization = [
  { rank: 1, model: 'claude-opus-4-5-thinking', wordCompliance: 'Excellent', quality: 'Excellent' },
  { rank: 2, model: 'grok-4.1-thinking', wordCompliance: 'Excellent', quality: 'Excellent' },
  { rank: 3, model: 'gemini-3-pro', wordCompliance: 'Good', quality: 'Very Good' },
  { rank: 4, model: 'o3-2025-04-16', wordCompliance: 'Good', quality: 'Very Good' },
  { rank: 5, model: 'qwen3-max-preview', wordCompliance: 'Good', quality: 'Good' },
  { rank: 6, model: 'mistral-large-3', wordCompliance: 'Poor', quality: 'Good' },
  { rank: 7, model: 'deepseek-v3.2', wordCompliance: 'Good', quality: 'Good' },
  { rank: 8, model: 'glm-4.7', wordCompliance: 'Good', quality: 'Good' },
  { rank: 9, model: 'llama-4-maverick', wordCompliance: 'Good', quality: 'Good' },
  { rank: 10, model: 'ernie-5.0-preview', wordCompliance: 'Fair', quality: 'Fair' },
];

// F-Suite Deep Research rankings (requires research/search capability)
export const fsuiteDeepResearch = [
  { rank: 1, model: 'ppl-sonar-reasoning-pro-high', sourcesCited: 15, quality: 'Excellent' },
  { rank: 2, model: 'o3-search', sourcesCited: 12, quality: 'Excellent' },
  { rank: 3, model: 'grok-4-search', sourcesCited: 20, quality: 'Excellent' },
  { rank: 4, model: 'claude-opus-4-1-search', sourcesCited: 15, quality: 'Excellent' },
  { rank: 5, model: 'gemini-3-pro-grounding', sourcesCited: 10, quality: 'Very Good' },
  { rank: 6, model: 'mistral-large-3-search', sourcesCited: 12, quality: 'Very Good' },
  { rank: 7, model: 'deepseek-search', sourcesCited: 10, quality: 'Good' },
  { rank: 8, model: 'qwen3-search', sourcesCited: 11, quality: 'Good' },
  { rank: 9, model: 'llama-4-search', sourcesCited: 8, quality: 'Good' },
  { rank: 10, model: 'gpt-5.2-search', sourcesCited: 0, quality: 'Failed' },
];

// Recommendations synthesizing F-Suite presentation quality + Official accuracy
// Weighting: Client-facing = presentation higher, Internal = accuracy higher
// Minimum accuracy threshold for financial tasks: 75%
export const recommendations = {
  optimization: {
    title: 'Cost Optimization / P&L Analysis',
    needsResearch: false,
    accuracyWeight: 'high',
    presentationWeight: 'medium',
    minAccuracy: 75,
    guidance: 'Wrong numbers presented beautifully = bad outcome. Accuracy critical.',
    top: [
      { model: 'GPT-5.1', reason: '88.2% accuracy (highest) + #5 F-Suite presentation', tier: 'recommended', accuracy: 88.2, fsuiteRank: 5 },
      { model: 'Claude Opus 4.5', reason: '81.5% accuracy + #3 F-Suite - best all-rounder', tier: 'recommended', accuracy: 81.5, fsuiteRank: 3 },
      { model: 'Gemini 2.5 Pro', reason: '81.9% accuracy - hidden gem despite #15 F-Suite', tier: 'good', accuracy: 81.9, fsuiteRank: 15 },
      { model: 'Grok 4.1', reason: '#1 F-Suite + 81.5% accuracy - use for client-facing', tier: 'good', accuracy: 81.5, fsuiteRank: 1 },
    ],
    avoid: [
      { model: 'DeepSeek', reason: '10.9% accuracy - FAILS threshold despite #8 F-Suite', accuracy: 10.9, fsuiteRank: 8 },
    ],
  },
  summarization: {
    title: 'Executive Summarization',
    needsResearch: false,
    accuracyWeight: 'high',
    presentationWeight: 'high',
    minAccuracy: 75,
    guidance: 'Polished summary of wrong facts = liability. Both matter equally.',
    top: [
      { model: 'Claude Opus 4.5', reason: '#1 F-Suite + 81.5% accuracy + excellent compliance', tier: 'recommended', accuracy: 81.5, fsuiteRank: 1 },
      { model: 'GPT-5', reason: '88.2% accuracy - best for fact-critical summaries', tier: 'recommended', accuracy: 88.2, fsuiteRank: 5 },
      { model: 'Grok 4.1', reason: '#2 F-Suite + 81.5% accuracy + excellent compliance', tier: 'good', accuracy: 81.5, fsuiteRank: 2 },
      { model: 'Gemini 2.5 Pro', reason: '81.9% accuracy - prioritize for internal briefs', tier: 'good', accuracy: 81.9, fsuiteRank: 15 },
    ],
    avoid: [
      { model: 'DeepSeek', reason: '10.9% accuracy - summaries will contain errors', accuracy: 10.9, fsuiteRank: 7 },
      { model: 'Mistral Large 3', reason: 'Poor word compliance - exceeds length limits', accuracy: null, fsuiteRank: 6 },
    ],
  },
  deepResearch: {
    title: 'Deep Research & Analysis',
    needsResearch: true,
    accuracyWeight: 'critical',
    presentationWeight: 'low',
    minAccuracy: 75,
    guidance: 'Citations to hallucinated sources = useless. Accuracy is non-negotiable.',
    top: [
      { model: 'Claude Opus 4.1 Search', reason: '81.5% base accuracy + #4 research + 15 sources', tier: 'recommended', accuracy: 81.5, fsuiteRank: 4 },
      { model: 'Gemini 3 Pro Grounding', reason: 'High base accuracy + solid research capability', tier: 'recommended', accuracy: 81.9, fsuiteRank: 5 },
      { model: 'Perplexity Sonar Pro', reason: '#1 research quality - verify facts with accurate model', tier: 'good', accuracy: null, fsuiteRank: 1 },
      { model: 'Grok 4 Search', reason: '81.5% accuracy + 20 sources - most citations', tier: 'good', accuracy: 81.5, fsuiteRank: 3 },
    ],
    avoid: [
      { model: 'DeepSeek Search', reason: '10.9% base accuracy - research built on bad foundation', accuracy: 10.9, fsuiteRank: 7 },
      { model: 'GPT-5.2 Search', reason: 'Timeout failures - cannot complete research tasks', accuracy: null, fsuiteRank: 10 },
    ],
  },
};
