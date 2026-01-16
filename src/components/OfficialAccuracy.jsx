import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { officialData } from '../data/benchmarks';

export default function OfficialAccuracy() {
  const getColor = (accuracy) => {
    if (accuracy >= 80) return '#2ecc71';
    if (accuracy >= 60) return '#f39c12';
    return '#e74c3c';
  };

  return (
    <div className="chart-container">
      <h2>FinanceReasoning Benchmark - Official Accuracy Scores</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={officialData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="model" angle={-45} textAnchor="end" height={80} />
          <YAxis
            label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }}
            domain={[0, 100]}
          />
          <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Accuracy']} />
          <ReferenceLine y={80} stroke="gray" strokeDasharray="3 3" label="80% threshold" />
          <Bar dataKey="accuracy" label={{ position: 'top', formatter: (v) => `${v.toFixed(1)}%` }}>
            {officialData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.accuracy)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
