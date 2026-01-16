import './App.css'
import RankComparison from './components/RankComparison'
import AccuracyVsRank from './components/AccuracyVsRank'
import Discrepancy from './components/Discrepancy'
import OfficialAccuracy from './components/OfficialAccuracy'
import CodingBenchmarks from './components/CodingBenchmarks'
import CategoryLeaders from './components/CategoryLeaders'
import Recommendations from './components/Recommendations'
import ValidationTests from './components/ValidationTests'
import ValidationResults from './components/ValidationResults'

function App() {
  return (
    <div className="dashboard">
      <header>
        <h1>LLM Benchmark Comparison</h1>
        <p className="subtitle">January 2026 - LMArena F-Suite vs Official Benchmarks</p>
        <p className="key-finding">
          <strong>Key Finding:</strong> LMArena measures presentation quality, not accuracy.
          DeepSeek ranks #8 in F-Suite but has only 10.92% official accuracy.
        </p>
      </header>

      <main>
        <section>
          <Recommendations />
        </section>

        <section>
          <RankComparison />
        </section>

        <section className="grid-2">
          <AccuracyVsRank />
          <Discrepancy />
        </section>

        <section>
          <OfficialAccuracy />
        </section>

        <section>
          <CodingBenchmarks />
        </section>

        <section>
          <CategoryLeaders />
        </section>

        <section>
          <ValidationResults />
        </section>

        <section>
          <ValidationTests />
        </section>
      </main>

      <footer>
        <p>Data from LMArena Battle tests and official FinanceReasoning, SWE-Bench benchmarks</p>
      </footer>
    </div>
  )
}

export default App
