import { validationResults, modelAccuracyScores, keyFindings } from '../data/validationResults';

function ModelScoreCard({ name, data }) {
  const passColor = data.passRate === 100 ? '#2e7d32' : data.passRate >= 50 ? '#f57f17' : '#c62828';

  return (
    <div className="model-score-card">
      <div className="model-name">{name}</div>
      <div className="model-metrics">
        <div className="metric">
          <span className="metric-value">{data.avgScore}</span>
          <span className="metric-label">Avg Score</span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: passColor }}>{data.passRate}%</span>
          <span className="metric-label">Pass Rate</span>
        </div>
        <div className="metric">
          <span className="metric-value">{data.tests}</span>
          <span className="metric-label">Tests</span>
        </div>
      </div>
    </div>
  );
}

function TestResultRow({ test }) {
  return (
    <div className="test-result">
      <div className="test-header">
        <span className="test-id">{test.id}</span>
        <span className="test-name">{test.name}</span>
      </div>
      <div className="test-models">
        {test.models.map((model, i) => (
          <div key={i} className={`model-result ${model.passed ? 'passed' : 'failed'}`}>
            <div className="model-info">
              <span className="model-name">{model.name}</span>
              <span className={`model-status ${model.passed ? 'pass' : 'fail'}`}>
                {model.passed ? '✓ Pass' : '✗ Fail'}
              </span>
            </div>
            <div className="model-score">Score: {model.score}/100</div>
            {model.savings && <div className="model-savings">{model.savings}</div>}
            {model.notes && <div className="model-notes">{model.notes}</div>}
          </div>
        ))}
      </div>
      {test.notes && <div className="test-notes">{test.notes}</div>}
    </div>
  );
}

export default function ValidationResults() {
  const sortedModels = Object.entries(modelAccuracyScores)
    .sort((a, b) => b[1].avgScore - a[1].avgScore);

  return (
    <div className="chart-container validation-results">
      <h2>LMArena Accuracy Validation Results</h2>
      <p className="chart-subtitle">
        Live tests run on lmarena.ai - {validationResults.testDate} - {validationResults.totalTests} tests across 3 categories
      </p>

      <div className="results-section">
        <h3>Model Accuracy Scores</h3>
        <div className="model-scores-grid">
          {sortedModels.map(([name, data]) => (
            <ModelScoreCard key={name} name={name} data={data} />
          ))}
        </div>
      </div>

      <div className="results-section">
        <h3>Key Findings</h3>
        <div className="findings-list">
          {keyFindings.map((item, i) => (
            <div key={i} className="finding-item">
              <div className="finding-title">{item.finding}</div>
              <div className="finding-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="results-section">
        <h3>Optimization Tests</h3>
        {validationResults.optimization.tests.map(test => (
          <TestResultRow key={test.id} test={test} />
        ))}
      </div>

      <div className="results-section">
        <h3>Summarization Tests</h3>
        {validationResults.summarization.tests.map(test => (
          <TestResultRow key={test.id} test={test} />
        ))}
      </div>

      <div className="results-section">
        <h3>Research Tests</h3>
        {validationResults.research.tests.map(test => (
          <TestResultRow key={test.id} test={test} />
        ))}
      </div>

      <div className="methodology-note">
        <strong>Methodology:</strong> Each prompt was run on LMArena battle mode against random model pairs.
        Responses were scored against known correct answers and required facts.
        Pass threshold: 70+ score with all critical facts correct.
      </div>
    </div>
  );
}
