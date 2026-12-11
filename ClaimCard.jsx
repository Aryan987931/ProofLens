const LABEL = { supported: "Supported", contradicted: "Contradicted", unverified: "Unverified" };

export default function ClaimCard({ item }) {
  const host = (u) => new URL(u).hostname.replace("www.", "");
  return (
    <article className={`claim ${item.verdict}`}>
      <header>
        <span className="badge">{LABEL[item.verdict]}</span>
        <span className="conf">{Math.round(item.confidence * 100)}% confidence</span>
      </header>
      <h3>{item.claim}</h3>
      <p className="why">{item.explanation}</p>
      {item.sources.length > 0 && (
        <ul className="sources">
          {item.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                <strong>{host(s.url)}</strong>
                <span>{s.title}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
