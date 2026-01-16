import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { comparisonData } from '../data/benchmarks';

export default function Discrepancy() {
  return (
    <div className="chart-container">
      <h2>LMArena vs Official Benchmark Rank Discrepancy</h2>
      <p className="chart-subtitle">Red = overranked in LMArena, Blue = underranked</p>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={comparisonData}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            label={{ value: 'Rank Discrepancy (positive = overranked in LMArena)', position: 'bottom' }}
          />
          <YAxis type="category" dataKey="model" />
          <Tooltip
            formatter={(value) => [`${value > 0 ? '+' : ''}${value}`, 'Discrepancy']}
          />
          <ReferenceLine x={0} stroke="#000" />
          <Bar dataKey="discrepancy">
            {comparisonData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.discrepancy > 0 ? '#e74c3c' : '#3498db'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
