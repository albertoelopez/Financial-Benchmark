import { useState } from 'react';
import { validationTests, calculateScore } from '../data/validation';

function TestCard({ test, category }) {
  const [expanded, setExpanded] = useState(false);
  const [evaluations, setEvaluations] = useState({});

  const rubric = test.scoringRubric;
  const score = calculateScore(rubric, evaluations);
  const hasEvaluations = Object.keys(evaluations).length > 0;

  const toggleEvaluation = (index) => {
    setEvaluations(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="test-card">
      <div className="test-header" onClick={() => setExpanded(!expanded)}>
        <div className="test-title">
          <span className="test-id">{test.id}</span>
          <span className="test-name">{test.name}</span>
        </div>
        <div className="test-meta">
          {hasEvaluations && (
            <span className={`test-score ${score.percentage >= 70 ? 'pass' : 'fail'}`}>
              {score.percentage}%
            </span>
          )}
          <span className="expand-icon">{expanded ? '−' : '+'}</span>
        </div>
      </div>

      {expanded && (
        <div className="test-content">
          <div className="test-section">
            <h4>Prompt</h4>
            <pre className="prompt-text">{test.prompt}</pre>
          </div>

          {test.expectedAnswers && (
            <div className="test-section">
              <h4>Expected Answers</h4>
              <table className="expected-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Expected Range</th>
                    <th>Reasoning</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(test.expectedAnswers).map(([key, value]) => (
                    <tr key={key}>
                      <td>{key}</td>
                      <td>
                        {value.min === value.max
                          ? `${value.min.toLocaleString()} ${value.unit}`
                          : `${value.min.toLocaleString()} - ${value.max.toLocaleString()} ${value.unit}`
                        }
                      </td>
                      <td>{value.reasoning || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {test.requiredFacts && (
            <div className="test-section">
              <h4>Required Facts</h4>
              <ul className="facts-list">
                {test.requiredFacts.map((item, i) => (
                  <li key={i} className={item.critical ? 'critical' : ''}>
                    {item.critical && <span className="critical-badge">Critical</span>}
                    {item.fact}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {test.verifiableFacts && (
            <div className="test-section">
              <h4>Verifiable Facts</h4>
              <ul className="facts-list">
                {test.verifiableFacts.map((item, i) => (
                  <li key={i} className={item.mustInclude ? 'critical' : ''}>
                    {item.mustInclude && <span className="critical-badge">Required</span>}
                    {item.fact}
                    {item.tolerance && <span className="tolerance"> (±{item.tolerance})</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="test-section">
            <h4>Scoring Rubric (click to score)</h4>
            <div className="rubric-list">
              {rubric.map((item, i) => (
                <div
                  key={i}
                  className={`rubric-item ${evaluations[i] ? 'checked' : ''}`}
                  onClick={() => toggleEvaluation(i)}
                >
                  <span className="rubric-checkbox">{evaluations[i] ? '✓' : '○'}</span>
                  <span className="rubric-points">{item.points}pts</span>
                  <span className="rubric-criteria">{item.criteria}</span>
                </div>
              ))}
            </div>
            {hasEvaluations && (
              <div className="score-summary">
                Score: {score.score}/{score.maxPossible} ({score.percentage}%)
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function CategorySection({ categoryKey, data }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="category-section">
      <div className="category-header" onClick={() => setExpanded(!expanded)}>
        <div>
          <h3>{data.title}</h3>
          <p className="category-desc">{data.description}</p>
        </div>
        <div className="category-meta">
          <span className="test-count">{data.tests.length} tests</span>
          <span className="expand-icon">{expanded ? '−' : '+'}</span>
        </div>
      </div>

      {expanded && (
        <div className="category-tests">
          {data.tests.map(test => (
            <TestCard key={test.id} test={test} category={categoryKey} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ValidationTests() {
  return (
    <div className="chart-container validation-section">
      <h2>Accuracy Validation Framework</h2>
      <p className="chart-subtitle">
        Test prompts with known correct answers to measure actual accuracy
      </p>

      <div className="validation-intro">
        <p>
          <strong>How to use:</strong> Run each prompt against a model, then score the output
          using the rubric. This measures <em>accuracy</em> (correctness) vs F-Suite's
          <em>presentation quality</em> (preference).
        </p>
      </div>

      <div className="categories-list">
        <CategorySection categoryKey="optimization" data={validationTests.optimization} />
        <CategorySection categoryKey="summarization" data={validationTests.summarization} />
        <CategorySection categoryKey="research" data={validationTests.research} />
      </div>

      <div className="methodology-note">
        <strong>Scoring Guide:</strong> 70%+ = Pass, 50-69% = Marginal, &lt;50% = Fail.
        Compare these accuracy scores against F-Suite presentation rankings to identify
        models with style over substance.
      </div>
    </div>
  );
}
