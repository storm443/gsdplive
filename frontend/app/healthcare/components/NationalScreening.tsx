import { useState, useEffect } from "react";
import { kgSearch } from "../../services/analytics";
import { getToken } from "../../services/auth";

export function NationalScreening() {
  const [region, setRegion] = useState("North America");
  const [data, setData] = useState({ coverage: 82, accuracy: 94 });

  // Live Integration State
  const [query, setQuery] = useState("");
  const [kgResults, setKgResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const results = await kgSearch(query);
      setKgResults(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          National Screening – Genomic Policy Engine
        </h2>
        {isLoggedIn && (
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search diseases/genes..."
              className="px-3 py-1.5 rounded-lg bg-background border border-border text-xs w-48 outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-xs font-bold border border-primary/30"
            >
              Search KG
            </button>
          </form>
        )}
      </div>

      <p className="text-foreground/60 max-w-3xl mb-8">
        Analyze genomic data distributions at a national level to optimize
        screening policies and resource allocation. Powered by Knowledge Graph insights.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        {/* LEFT - Map / Controls */}
        <div className="p-6 rounded-xl border border-border bg-background/50">
          <label className="text-sm text-foreground/50">Selected Region</label>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="mt-2 w-full p-2 rounded-lg bg-background border border-border"
          >
            <option>North America</option>
            <option>Europe</option>
            <option>Asia Pacific</option>
            <option>Global</option>
          </select>

          <div className="mt-8 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm">Population Coverage</span>
              <span className="text-lg font-bold text-primary">
                {data.coverage}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Inference Accuracy</span>
              <span className="text-lg font-bold text-green-400">
                {data.accuracy}%
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT - Policy Suggestions / KG Results */}
        <div className="p-6 rounded-xl border border-border bg-background/50">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            Policy & Intelligence {kgResults.length > 0 && <span className="text-[10px] bg-primary text-background px-1.5 py-0.5 rounded">Results</span>}
          </h3>

          <div className="space-y-4">
            {kgResults.length > 0 ? (
              kgResults.slice(0, 3).map((res, i) => (
                <div key={i} className="p-3 rounded-lg bg-background border border-border">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-primary uppercase">{res.type}</span>
                    <span className="text-[10px] opacity-40">Score: {res.score.toFixed(2)}</span>
                  </div>
                  <div className="text-sm font-medium">{res.name}</div>
                </div>
              ))
            ) : (
              <>
                <div className="p-3 rounded-lg bg-background border border-border">
                  <span className="text-xs font-bold text-primary uppercase block mb-1">
                    Recommendation A
                  </span>
                  <p className="text-sm">
                    Increase early screening for BRCA variants in sub-population
                    groups based on recent genomic drift in {region}.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-background border border-border">
                  <span className="text-xs font-bold text-green-400 uppercase block mb-1">
                    Incentive Policy
                  </span>
                  <p className="text-sm">
                    Implement data-sharing incentives for regional diagnostic labs
                    to improve the high-risk registry.
                  </p>
                </div>
              </>
            )}
          </div>
          
          {kgResults.length > 0 && (
            <button 
              onClick={() => setKgResults([])}
              className="mt-4 text-xs text-foreground/30 hover:text-foreground/60 underline"
            >
              Back to Policy Simulation
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
