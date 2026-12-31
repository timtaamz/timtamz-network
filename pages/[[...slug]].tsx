import Head from "next/head";
import { useState, useEffect } from "react";
import { lessons, terms, security, funds } from "../lessons";
import { Directory, nets, toggle } from "../network";
import { Lab, labs } from "../labs";
const nav = {
  "": "Home",
  learn: "Learn",
  networks: "Networks",
  play: "Testnet Playground",
  faucets: "Faucets",
  safety: "Safety Lab",
  glossary: "Glossary",
  notebook: "My Notebook",
};
const titles = {
  ...nav,
  passport: "Base Sepolia Passport",
  ...Object.fromEntries(
    lessons.map(([name], i) => ["chapter-" + (i + 1), name]),
  ),
  ...Object.fromEntries(nets.map((n) => [n.id, n.name])),
};
export function getStaticPaths() {
  return {
    paths: Object.keys(titles).map((x) => ({ params: { slug: x ? [x] : [] } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  return { props: { page: params.slug?.[0] || "" } };
}
const levels = ["Beginner", "Explorer", "Builder"],
  tips = [
    "Keep recovery words offline and private.",
    "Read the full domain before trusting a link.",
    "Check the spender and cap on every approval.",
    "Use a separate wallet for experiments.",
  ];
const initial = {
  version: 1,
  level: 0,
  scores: Array(10).fill(-1),
  goals: "",
  notes: "",
  evidence: "",
  stars: [],
  steps: [],
  safe: [],
  passed: false,
};
const evidence =
  /^(?:0x[a-fA-F0-9]{64}|https:\/\/sepolia\.basescan\.org\/tx\/0x[a-fA-F0-9]{64})$/;
function valid(s) {
  return (
    s &&
    Object.keys(initial).length === Object.keys(s).length &&
    s.version === 1 &&
    [0, 1, 2].includes(s.level) &&
    typeof s.passed === "boolean" &&
    ["goals", "notes", "evidence"].every(
      (k) => typeof s[k] === "string" && s[k].length <= 6000,
    ) &&
    (!s.evidence || evidence.test(s.evidence)) &&
    Array.isArray(s.scores) &&
    s.scores.length === 10 &&
    s.scores.every((v) => [-1, 0, 1].includes(v)) &&
    ["stars", "steps", "safe"].every(
      (k, i) =>
        Array.isArray(s[k]) &&
        new Set(s[k]).size === s[k].length &&
        s[k].every((v) => Number.isInteger(v) && v >= 0 && v < [2, 6, 4][i]),
    )
  );
}
function download(name, data, type) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const chapter = (i) => "/chapter-" + (i + 1) + "/";
const searchItems = [
  ...Object.entries(titles).map(([k, v]) => [
    String(v),
    k ? "/" + k + "/" : "/",
    k.startsWith("chapter") ? lessons[Number(k.slice(8)) - 1].join(" ") : k,
  ]),
  ...terms.map(([t, d]) => [t, "/glossary/#" + encodeURIComponent(t), d]),
  ...labs.map((x, i) => [x, "/play/?lab=" + i, "practice"]),
];
export default function Guide({ page }) {
  let [s, S] = useState(initial),
    [msg, M] = useState(""),
    [q, Q] = useState(""),
    [lab, L] = useState(0),
    [reset, R] = useState(0),
    [open, O] = useState(false),
    [tip, T] = useState(0),
    [term, G] = useState(""),
    [answer, A] = useState(-1),
    [ref, E] = useState(""),
    [hint, H] = useState("");
  useEffect(() => {
    T(new Date().getDay() % tips.length);
    let j = Number(new URLSearchParams(location.search).get("lab"));
    if (labs[j]) L(j);
    try {
      let raw = localStorage.getItem("tim-guide");
      if (raw) {
        let data = JSON.parse(raw);
        if (!valid(data)) throw Error();
        S(data);
        E(data.evidence);
      }
    } catch {
      M("Local data unavailable or invalid. Export a backup before leaving.");
    }
  }, []);
  function save(p) {
    let next = { ...s, ...p };
    S(next);
    try {
      localStorage.setItem("tim-guide", JSON.stringify(next));
      M("");
    } catch {
      M("Storage unavailable. Export before leaving.");
    }
  }
  let idx = Number(page.split("-")[1]) - 1,
    l = lessons[idx],
    network = nets.findIndex((n) => String(n.id) === page),
    title = titles[page],
    done = s.scores.filter((v) => v === 1).length,
    count = s.steps.length + Number(s.passed),
    next = s.scores.indexOf(-1);
  let progress = (
    <>
      <strong>{done} / 10 chapters mastered</strong>
      <progress value={done} max="10" />
    </>
  );
  let cards = (ids) => (
    <div className="gridder">
      {ids.map((i) => (
        <a className="card" key={i} href={chapter(i)}>
          <small>
            CHAPTER {String(i + 1).padStart(2, "0")}{" "}
            {s.scores[i] === 1 ? "✓" : s.scores[i] === 0 ? "· RETRY" : ""}
          </small>
          <h3>{lessons[i][0]}</h3>
          {lessons[i][1]}
        </a>
      ))}
    </div>
  );
  let journal = (
    <section>
      <h2>Field notes</h2>Only on this browser. Never enter secrets, private
      keys or recovery words.
      <label>
        Personal notes
        <textarea
          rows={5}
          maxLength={6000}
          value={s.notes}
          onChange={(e) => save({ notes: e.target.value })}
        />
      </label>
      <label>
        Public Base Sepolia transaction hash or explorer link (optional)
        <input value={ref} onChange={(e) => E(e.target.value.trim())} />
      </label>
      <button
        onClick={() => {
          if (ref && !evidence.test(ref))
            return H(
              "Use 0x and 64 hex digits or a sepolia.basescan.org/tx/ link.",
            );
          save({ evidence: ref });
          H("Reference updated. Format checked only.");
        }}
      >
        Save reference
      </button>
      <p role="status">{hint}</p>
    </section>
  );
  let checks = (key, items) =>
    items.map((x, i) => (
      <label key={x}>
        <input
          type="checkbox"
          checked={s[key].includes(i)}
          onChange={() => save({ [key]: toggle(s[key], i) })}
        />{" "}
        {x}
      </label>
    ));
  let results = searchItems.filter((a) =>
    a.join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <Head>
        <title>{page ? title + " · " : ""}Timtamz • Network Guide</title>
        <meta
          name="description"
          content={
            l
              ? l[1]
              : title +
                " — Explore blockchain safely with Timtamz Network Guide."
          }
        />
        <meta
          property="og:title"
          content={title + " · Timtamz Network Guide"}
        />
        <meta
          property="og:image"
          content={(process.env.NEXT_PUBLIC_SITE_URL || "") + "/cover.png"}
        />
        {[16, 32, 180].map((x) => (
          <link
            key={x}
            rel={x === 180 ? "apple-touch-icon" : "icon"}
            sizes={x + "x" + x}
            href={"/" + x + ".png"}
          />
        ))}
      </Head>
      <header>
        <div className="bar">
          <a className="brand" href="/">
            <img src="/tim.webp" alt="" width="46" />
            Timtamz <span>Network Guide</span>
          </a>
          <div className="search">
            <input
              type="search"
              placeholder="Search the notebook…"
              aria-label="Global search"
              value={q}
              onKeyDown={(e) => {
                if (e.key === "Escape") Q("");
              }}
              onChange={(e) => Q(e.target.value)}
            />
            {q.trim() && (
              <section>
                {results.length
                  ? results.map(([x, u]) => (
                      <a key={u} href={u} onClick={() => Q("")}>
                        {x}
                      </a>
                    ))
                  : "No matches yet."}
              </section>
            )}
          </div>
          <button
            className="menu"
            aria-expanded={open}
            onClick={() => O(!open)}
          >
            Menu
          </button>
        </div>
        <nav className={open ? "show" : ""}>
          {Object.entries(nav).map(([k, v]) => (
            <a
              key={k}
              aria-current={
                k === page ||
                (k === "learn" && l) ||
                (k === "networks" && (network >= 0 || page === "passport"))
                  ? "page"
                  : undefined
              }
              href={k ? "/" + k + "/" : "/"}
            >
              {v}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <div className="crumb">
          <div>
            <a href="/">Home</a>
            {l && (
              <>
                {" "}
                / <a href="/learn/">Learn</a>
              </>
            )}
            {(network >= 0 || page === "passport") && (
              <>
                {" "}
                / <a href="/networks/">Networks</a>
              </>
            )}
            {page && " / " + title}
          </div>
          <a href="/notebook/">{done} of 10 complete</a>
        </div>
        {msg && <p role="alert">{msg}</p>}
        {!page ? (
          <>
            <div className="hero">
              <div>
                <small>✦ &nbsp; Timtamz Network Guide</small>
                <h1>
                  Explore new networks.
                  <br />
                  <em>One page at a time.</em>
                </h1>
                <p>
                  Your friendly notebook for learning blockchain, exploring
                  testnets, and building confidence in Web3.
                </p>
                <div className="row">
                  <a className="primary" href="/learn/">
                    Start Learning →
                  </a>
                  <a className="btn" href="/networks/">
                    Explore Networks
                  </a>
                </div>
              </div>
              <button
                className="art"
                aria-label="Ask Timtamz for a tip"
                onClick={() => T((tip + 1) % 4)}
              >
                <svg viewBox="0 0 400 340" aria-hidden="true">
                  <path
                    fill="#bddff6"
                    d="M58 263Q-14 90 168 45T358 224Q374 329 151 317Z"
                  />
                  <path
                    stroke="#295678"
                    strokeWidth="3"
                    strokeDasharray="7 7"
                    fill="none"
                    d="M8 203Q66 297 91 133T361 112"
                  />
                  <path
                    stroke="#213449"
                    strokeWidth="3"
                    fill="#ffda6e"
                    d="M55 58l8 23 24 7-23 8-9 24-7-23-24-9 23-7zM344 202l6 17 17 6-17 6-6 17-6-17-17-6 17-6z"
                  />
                  <path
                    fill="white"
                    stroke="#213449"
                    strokeWidth="3"
                    d="M302 59l78-32-31 67-9-26-38-9 78-32-40 41"
                  />
                </svg>
                <img src="/tim.webp" alt="Timtamz in a striped blue shirt" />
                <b>Tap for a tip ↗</b>
              </button>
            </div>
            <div className="gridder">
              <section>
                <h2>Choose your starting level</h2>
                <div className="row">
                  {levels.map((x, i) => (
                    <button
                      key={x}
                      aria-pressed={s.level === i}
                      onClick={() => save({ level: i })}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </section>
              <section className="sticky">
                <h2>Safety tip of the day</h2>
                <span aria-live="polite">{tips[tip]}</span>
              </section>
              <section>
                <h2>Continue Learning</h2>
                {progress}
                <a
                  href={chapter(
                    next >= 0 ? next : Math.max(0, s.scores.indexOf(0)),
                  )}
                >
                  Open your next page →
                </a>
              </section>
            </div>
            <h2>Recommended lessons</h2>
            {cards(
              [
                [0, 1, 2],
                [3, 7, 8],
                [4, 6, 9],
              ][s.level],
            )}
            <h2>Explore verified networks</h2>
            <Directory s={s} save={save} />
          </>
        ) : (
          <h1>{title}</h1>
        )}
        {page === "learn" && (
          <>
            {progress}
            {cards(lessons.map((_, i) => i))}
          </>
        )}
        {l && (
          <article>
            <h2>{l[1]}</h2>
            <p>{l[2]}</p>
            <div className="flow">
              {l[4].split("|").map((t) => (
                <b key={t}>{t}</b>
              ))}
            </div>
            <p>{l[3]}</p>
            <section className="sticky">
              <h3>Common mistake</h3>
              {l[5]}
              <p>
                <a href={"/play/?lab=" + l[12]}>Practice · {labs[l[12]]} →</a>
              </p>
            </section>
            <section>
              <h2>Knowledge check</h2>
              {l[6]}
              <div className="row">
                {[0, 1].map((i) => (
                  <button
                    key={i}
                    onClick={() => {
                      A(i);
                      let scores = s.scores.slice();
                      scores[idx] = Number(idx % 2 === i);
                      save({ scores });
                    }}
                  >
                    {l[7 + i]}
                  </button>
                ))}
              </div>
              <p role="status">
                {answer >= 0 &&
                  (answer === idx % 2 ? "Correct! " : "Try again. ") + l[9]}
              </p>
            </section>
            <h3>Takeaway</h3>
            {l[10]}
            <p className="row">
              <a href={l[11]}>Official reading</a>
              <a
                href={
                  "/glossary/#" +
                  encodeURIComponent(
                    [
                      "Consensus",
                      "Wallet",
                      "Gas",
                      "Chain ID",
                      "ABI",
                      "NFT",
                      "Bridge",
                      "Testnet",
                      "Signature",
                      "Transaction",
                    ][idx],
                  )
                }
              >
                Key term →{" "}
                {
                  [
                    "Consensus",
                    "Wallet",
                    "Gas",
                    "Chain ID",
                    "ABI",
                    "NFT",
                    "Bridge",
                    "Testnet",
                    "Signature",
                    "Transaction",
                  ][idx]
                }
              </a>
              <a href={idx < 9 ? chapter(idx + 1) : "/notebook/"}>
                Next page →
              </a>
            </p>
          </article>
        )}
        {(page === "networks" || network >= 0) && (
          <>
            <a href="/passport/">Testnet Passport →</a>
            <Directory detail={network} s={s} save={save} />
          </>
        )}
        {page === "play" && (
          <>
            <p>
              Practice without connecting a wallet. Nothing is signed or sent.
            </p>
            <div className="row">
              {labs.map((x, i) => (
                <button key={x} aria-pressed={lab === i} onClick={() => L(i)}>
                  {x}
                </button>
              ))}
            </div>
            <Lab key={lab + "-" + reset} i={lab} />
            <button onClick={() => R(reset + 1)}>Reset exercise</button>
          </>
        )}
        {page === "passport" && (
          <article>
            {count === 7 ? "★ Study badge earned" : count + " of 7 tasks"}
            <progress value={count} max="7" />
            Learning only. No airdrop eligibility.
            <p className="row">
              <a href="/84532/">Network record</a>
              <a href="/faucets/">Faucet guide</a>
              <a href="/play/?lab=2">Practice receipt</a>
            </p>
            {checks("steps", [
              "Read how Base Sepolia rehearses app activity.",
              "Identify an EVM wallet with test networks enabled. No connection needed.",
              "Match ID 84532 and https://sepolia.base.org with the network record.",
              "Locate Alchemy in the faucet guide. Skip claiming.",
              "Trace a test request from sender to execution and a fee in test ETH.",
              "Open the practice receipt, inspect status and record an observation.",
            ])}
            {journal}
            <h3>Which ID belongs to this testnet?</h3>
            {[8453, 84532].map((id) => (
              <button
                key={id}
                onClick={() => {
                  A(id);
                  save({ passed: id === 84532 });
                }}
              >
                {id}
              </button>
            ))}
            <p>
              {s.passed
                ? "Correct. 84532 selects the practice ledger."
                : answer === 8453
                  ? "8453 selects production. Check the record again."
                  : ""}
            </p>
          </article>
        )}
        {page === "faucets" && (
          <article>
            <h2>Base Sepolia · Test ETH</h2>
            <p>
              Testing only. Treat these tokens as practice supplies, never as
              investments. No automated claims.
            </p>
            <section>
              <strong>Verified information · 1 January 2027</strong>
              <p>
                <a href="https://www.alchemy.com/faucets/base-sepolia">
                  Alchemy faucet
                </a>{" "}
                · 0.1 test ETH per eligible address every 24 hours. No Alchemy
                login required. <a href={funds}>Base documentation</a> reports a
                minimum of 0.001 mainnet ETH, sufficient history and a low test
                balance. Provider checks can change. Skip the claim if
                ineligible.
              </p>
              Claim availability · Unable to verify. Documentation reviewed, no
              claim attempted.
            </section>
            Verified information means published rules. Not recently checked
            means an aging review. Unable to verify means insufficient evidence.
            Discontinued requires an official retirement notice.
          </article>
        )}
        {page === "safety" && (
          <article>
            <h2>Before a mint</h2>
            {checks("safe", [
              "Use an isolated wallet with offline recovery storage.",
              "Find the domain independently in official documentation. Compare every character.",
              "Match chain, contract, quantity, price and fee with the announcement.",
              "Reject unexplained signatures, unexpected spenders and urgent gift offers.",
            ])}
            <p>
              Completing this list cannot prove safety. A fictional “Login”
              prompt saying “Permit Shop to spend all BOOK” may grant spending
              power without an immediate transfer.
            </p>
            <div className="row">
              <a href="/play/?lab=4">Compare approvals</a>
              <a href="/play/?lab=6">Spot phishing</a>
              <a href="/chapter-6/">Mint research</a>
            </div>
            <h2>If something looks wrong</h2>Stop interacting. Save public
            hashes and timestamps. On a trusted device check your account
            history. For an unwanted approval, follow verified wallet
            instructions to revoke it. Disconnecting is insufficient. If keys
            leaked, assume all derived accounts are compromised. Seek official
            help securing remaining assets in a fresh wallet with new recovery
            words. Beware recovery agents and automated sweepers. Never share
            secrets.
            <p>
              <a href={security}>Ethereum security guidance</a>
            </p>
          </article>
        )}
        {page === "glossary" && (
          <>
            <input
              aria-label="Filter terms"
              placeholder="Find a term"
              value={term}
              onChange={(e) => G(e.target.value)}
            />
            <div className="gridder">
              {terms
                .filter((a) =>
                  a.join(" ").toLowerCase().includes(term.toLowerCase()),
                )
                .map(([t, d]) => (
                  <section id={t} key={t}>
                    <h2>{t}</h2>
                    {d.split("|")[0]}
                    <p>
                      See{" "}
                      <a
                        onClick={() => G("")}
                        href={"#" + encodeURIComponent(d.split("|")[1])}
                      >
                        {d.split("|")[1]}
                      </a>
                    </p>
                  </section>
                ))}
            </div>
            {!terms.some((a) =>
              a.join(" ").toLowerCase().includes(term.toLowerCase()),
            ) && "No matches."}
          </>
        )}
        {page === "notebook" && (
          <>
            {progress}
            <div className="gridder">
              <section>
                <h2>Latest quiz results</h2>
                {lessons.map(([t], i) => (
                  <div key={t}>
                    <a href={chapter(i)}>{t}</a> ·{" "}
                    {["Unread", "0/1", "1/1 ✓"][s.scores[i] + 1]}
                  </div>
                ))}
              </section>
              <section>
                <h2>Bookmarks</h2>
                {s.stars.length
                  ? s.stars.map((i) => (
                      <p key={i}>
                        <a href={"/" + nets[i].id + "/"}>{nets[i].name}</a>
                      </p>
                    ))
                  : "No saved networks."}
                <p>
                  <a href="/passport/">Base Sepolia passport · {count}/7</a>
                </p>
                <label>
                  Study goals
                  <textarea
                    maxLength={6000}
                    value={s.goals}
                    onChange={(e) => save({ goals: e.target.value })}
                  />
                </label>
              </section>
              {journal}
            </div>
            <section>
              <h2>Take your notebook with you</h2>Local progress does not sync.
              JSON includes private notes and public references. Import replaces
              current progress. The share card contains totals only.
              <div className="row">
                <button
                  onClick={() =>
                    download(
                      "notebook.json",
                      JSON.stringify(s),
                      "application/json",
                    )
                  }
                >
                  Export JSON
                </button>
                <button
                  onClick={() =>
                    download(
                      "progress.svg",
                      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400"><rect width="100%" height="100%" fill="#fff5cf"/><g font-family="sans-serif" fill="#203751"><text x="60" y="100" font-size="32">Timtamz • Network Guide</text><text x="60" y="210" font-size="54">' +
                        done +
                        ' / 10 chapters mastered</text><text x="60" y="310" font-size="32">' +
                        count +
                        " / 7 passport tasks</text></g></svg>",
                      "image/svg+xml",
                    )
                  }
                >
                  Download share card
                </button>
              </div>
              <label>
                Import JSON
                <input
                  type="file"
                  accept=".json"
                  onChange={async (e) => {
                    let f = e.target.files?.[0];
                    if (!f) return;
                    try {
                      if (f.size > 150000) throw Error();
                      let d = JSON.parse(await f.text());
                      if (!valid(d)) throw Error();
                      save(d);
                      E(d.evidence);
                      H("Progress restored.");
                    } catch {
                      H("Invalid backup. Nothing changed.");
                    }
                  }}
                />
              </label>
            </section>
          </>
        )}
        <footer className="row">
          <a href="https://timtamz.vercel.app/">Timtamz ↗</a>
          <a href="https://timtamz-mint.vercel.app/">Mint Notes ↗</a>
          <a href="https://timtaamz-devtools.vercel.app/">DevTools ↗</a>
        </footer>
      </main>
    </>
  );
}
