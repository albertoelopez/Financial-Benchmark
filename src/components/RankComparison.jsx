import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { comparisonData } from '../data/benchmarks';

export default function RankComparison() {
  return (
    <div className="chart-container">
      <h2>LMArena F-Suite vs Official FinanceReasoning Rankings</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="model" angle={-45} textAnchor="end" height={80} />
          <YAxis reversed label={{ value: 'Rank (lower is better)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="lmarenaRank" name="LMArena Rank" fill="#3498db" />
          <Bar dataKey="officialRank" name="Official Rank" fill="#e74c3c" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
