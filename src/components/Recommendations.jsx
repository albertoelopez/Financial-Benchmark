import { recommendations } from '../data/benchmarks';

function WeightBadge({ label, weight }) {
  const colorMap = {
    critical: { bg: '#ffebee', color: '#c62828', text: 'Critical' },
    high: { bg: '#e8f5e9', color: '#2e7d32', text: 'High' },
    medium: { bg: '#fff8e1', color: '#f57f17', text: 'Medium' },
    low: { bg: '#eceff1', color: '#546e7a', text: 'Low' },
  };
  const style = colorMap[weight] || colorMap.medium;

  return (
    <span className="weight-badge" style={{ background: style.bg, color: style.color }}>
      {label}: {style.text}
    </span>
  );
}

function RecommendationCard({ category, data }) {
  return (
    <div className="recommendation-card">
      <h3>{data.title}</h3>

      <div className="card-badges">
        <span className={`research-badge ${data.needsResearch ? 'needs-research' : 'no-research'}`}>
          {data.needsResearch ? 'Requires Search' : 'No Research Needed'}
        </span>
        <span className="threshold-badge">
          Min Accuracy: {data.minAccuracy}%
        </span>
      </div>

      <div className="weight-row">
        <WeightBadge label="Accuracy" weight={data.accuracyWeight} />
        <WeightBadge label="Presentation" weight={data.presentationWeight} />
      </div>

      <p className="guidance">{data.guidance}</p>

      <div className="rec-section">
        <h4>Recommended</h4>
        <ul className="rec-list">
          {data.top.map((item, i) => (
            <li key={i} className={`rec-item ${item.tier}`}>
              <div className="model-header">
                <span className="model-name">{item.model}</span>
                <div className="model-stats">
                  {item.accuracy && (
                    <span className={`stat accuracy ${item.accuracy >= data.minAccuracy ? 'pass' : 'fail'}`}>
                      {item.accuracy}%
                    </span>
                  )}
                  <span className="stat fsuite">F#{item.fsuiteRank}</span>
                </div>
              </div>
              <span className="model-reason">{item.reason}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rec-section avoid">
        <h4>Avoid</h4>
        <ul className="rec-list">
          {data.avoid.map((item, i) => (
            <li key={i} className="rec-item avoid">
              <div className="model-header">
                <span className="model-name">{item.model}</span>
                <div className="model-stats">
                  {item.accuracy && (
                    <span className="stat accuracy fail">{item.accuracy}%</span>
                  )}
                  <span className="stat fsuite">F#{item.fsuiteRank}</span>
                </div>
              </div>
              <span className="model-reason">{item.reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Recommendations() {
  return (
    <div className="chart-container recommendations">
      <h2>Model Recommendations by Use Case</h2>
      <p className="chart-subtitle">
        Blended scoring: F-Suite presentation quality + Official benchmark accuracy
      </p>

      <div className="recommendation-grid">
        <RecommendationCard category="optimization" data={recommendations.optimization} />
        <RecommendationCard category="summarization" data={recommendations.summarization} />
        <RecommendationCard category="deepResearch" data={recommendations.deepResearch} />
      </div>

      <div className="methodology-note">
        <strong>Methodology:</strong> Models must pass 75% accuracy threshold for financial tasks.
        Weighting varies by use case: client-facing prioritizes presentation, internal analysis prioritizes accuracy.
        <span className="warning"> DeepSeek example: #8 F-Suite but 10.9% accuracy = excluded from all recommendations.</span>
      </div>
    </div>
  );
}
