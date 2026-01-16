import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { comparisonData } from '../data/benchmarks';

export default function AccuracyVsRank() {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p><strong>{data.model}</strong></p>
          <p>LMArena Rank: {data.lmarenaRank}</p>
          <p>Accuracy: {data.accuracy}%</p>
          <p>Discrepancy: {data.discrepancy > 0 ? '+' : ''}{data.discrepancy}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <h2>Official Accuracy vs LMArena Ranking</h2>
      <p className="chart-subtitle">Red = overranked in LMArena, Blue = underranked</p>
      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="lmarenaRank"
            name="LMArena Rank"
            label={{ value: 'LMArena Rank (lower = better)', position: 'bottom' }}
          />
          <YAxis
            type="number"
            dataKey="accuracy"
            name="Accuracy"
            label={{ value: 'Official Accuracy (%)', angle: -90, position: 'insideLeft' }}
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={80} stroke="gray" strokeDasharray="3 3" label="80% threshold" />
          <Scatter name="Models" data={comparisonData}>
            {comparisonData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.discrepancy > 0 ? '#e74c3c' : '#3498db'}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
