import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { codingData } from '../data/benchmarks';

const colors = ['#9b59b6', '#3498db', '#e74c3c'];

function BenchmarkChart({ data, dataKey, title, yMax }) {
  return (
    <div className="coding-chart">
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 20, right: 20, left: 20, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="model" angle={-15} textAnchor="end" height={60} />
          <YAxis domain={[0, yMax]} label={{ value: 'Score (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Score']} />
          <Bar dataKey={dataKey} label={{ position: 'top', formatter: (v) => `${v.toFixed(1)}%` }}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function CodingBenchmarks() {
  return (
    <div className="chart-container">
      <h2>Coding & Reasoning Benchmarks (January 2026)</h2>
      <div className="coding-grid">
        <BenchmarkChart data={codingData} dataKey="sweBench" title="SWE-Bench Verified" yMax={100} />
        <BenchmarkChart data={codingData} dataKey="terminalBench" title="Terminal-Bench" yMax={100} />
        <BenchmarkChart data={codingData} dataKey="arcAgi2" title="ARC-AGI-2 (Abstract Reasoning)" yMax={50} />
      </div>
    </div>
  );
}
