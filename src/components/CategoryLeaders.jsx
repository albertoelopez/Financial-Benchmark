import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { categoryLeaders } from '../data/benchmarks';

const providerColors = {
  Google: '#4285F4',
  Anthropic: '#9b59b6',
  OpenAI: '#10A37F',
};

export default function CategoryLeaders() {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p><strong>{data.category}</strong></p>
          <p>Leader: {data.leader}</p>
          <p>Elo Score: {data.elo}</p>
          <p>Provider: {data.provider}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <h2>LMArena Category Leaders (January 2026)</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={categoryLeaders} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis domain={[1100, 1600]} label={{ value: 'Elo Score', angle: -90, position: 'insideLeft' }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="elo" label={{ position: 'top', formatter: (v) => v }}>
            {categoryLeaders.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={providerColors[entry.provider]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="legend">
        {Object.entries(providerColors).map(([provider, color]) => (
          <span key={provider} className="legend-item">
            <span className="legend-color" style={{ backgroundColor: color }}></span>
            {provider}
          </span>
        ))}
      </div>
    </div>
  );
}
