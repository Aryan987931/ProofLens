import { useEffect, useState } from "react";
import { verifyText, getReport } from "./api.js";
import GlowButton from "./components/GlowButton.jsx";
import Report from "./components/Report.jsx";

const STEPS = ["Reading the text", "Pulling out claims", "Searching trusted sources", "Comparing evidence"];

export default function App() {
  const [text, setText] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  // Open a shared report from the URL: #/report/<id>
  useEffect(() => {
    const load = async () => {
      const m = location.hash.match(/^#\/report\/([\w-]+)/);
      if (!m) return setReport(null);
      setLoading(true); setError("");
      try { setReport(await getReport(m[1])); }
      catch (e) { setError(e.message); }
      finally { setLoading(false); }
    };
    load();
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, []);

  // Cosmetic progress labels while the server works
  useEffect(() => {
    if (!loading) return setStep(0);
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 2500);
    return () => clearInterval(t);
  }, [loading]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const r = await verifyText(text.trim());
      setReport(r);
      history.replaceState(null, "", `#/report/${r.id}`);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const reset = () => { setReport(null); setText(""); history.replaceState(null, "", location.pathname); };

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <main>
        <nav className="brand"><span className="mark" />ProofLens</nav>

        {!report && (
          <section className="hero">
            <h1>See what's true before you share it.</h1>
            <p className="lede">Paste a headline, post or article. ProofLens pulls out each claim and checks it against trusted sources, with the links to prove it.</p>
            <form onSubmit={submit}>
              <textarea
                value={text} onChange={(e) => setText(e.target.value)}
                placeholder="Paste a headline, a forwarded message or a full article…"
                rows={6} maxLength={8000} disabled={loading} aria-label="Text to verify"
              />
              <div className="form-foot">
                <small>{text.length}/8000</small>
                <GlowButton type="submit" disabled={loading || text.trim().length < 10}>
                  {loading ? STEPS[step] + "…" : "Verify claims"}
                </GlowButton>
              </div>
            </form>
          </section>
        )}

        {error && <p className="error" role="alert">{error}</p>}
        {report && <Report report={report} onReset={reset} />}
      </main>
      <footer>ProofLens uses AI and can make mistakes. Open the sources and judge for yourself.</footer>
    </>
  );
}
