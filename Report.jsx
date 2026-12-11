import { useState } from "react";
import ClaimCard from "./ClaimCard.jsx";
import GlowButton from "./GlowButton.jsx";

export default function Report({ report, onReset }) {
  const [copied, setCopied] = useState(false);
  const count = (v) => report.results.filter((r) => r.verdict === v).length;
  const total = report.results.length;
  const link = `${location.origin}${location.pathname}#/report/${report.id}`;

  const share = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: "ProofLens report", url: link }); return; } catch { /* fall through to copy */ }
    }
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="report">
      <div className="summary">
        <h2>{total} claim{total > 1 ? "s" : ""} checked</h2>
        <div className="meter" aria-hidden="true">
          {["supported", "contradicted", "unverified"].map((v) => (
            <i key={v} className={v} style={{ flex: count(v) }} />
          ))}
        </div>
        <p className="legend">
          <b className="supported">{count("supported")} supported</b>
          <b className="contradicted">{count("contradicted")} contradicted</b>
          <b className="unverified">{count("unverified")} unverified</b>
        </p>
        <div className="actions">
          <GlowButton onClick={share}>{copied ? "Link copied" : "Share report"}</GlowButton>
          <GlowButton variant="ghost" onClick={onReset}>Check another</GlowButton>
        </div>
      </div>
      {report.results.map((item) => <ClaimCard key={item.claim} item={item} />)}
    </section>
  );
}
